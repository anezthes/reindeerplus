/*
 * Copyright 2000-2026 Vaadin Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not
 * use this file except in compliance with the License. You may obtain a copy of
 * the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */
import { NodeProperties } from '../../flow/internal/nodefeature/NodeProperties';
import { NodeFeatures } from '../../flow/internal/nodefeature/NodeFeatures';
import { assert } from '../../assert';
import { needsRebind } from './binding/SimpleElementBindingStrategy';
import { decodeStateNode, decodeWithTypeInfo } from './util/ClientJsonCodec';
import { describeMissingFunction, findDeclaredFunction, findDeclaredFunctionWithExecutionContext, getNameOf } from './util/DeclaredJavaScript';
import { attachExistingElement, disposeInitializer, populateModelProperties, registerInitializer, registerUpdatableModelProperties } from '../ExecuteJavaScriptElementUtils';
import { Reactive } from './reactive/Reactive';
import { UIState } from '../UILifecycle';
import { Console } from '../Console';
import { JsonConstants } from '../../flow/shared/JsonConstants';
/**
 * Reports the given message through the error channel of an invocation, which
 * is its last parameter when it was subscribed to, so that the pending result
 * of the call is completed rather than left hanging on the server.
 */
function reportThroughChannel(parameters, message) {
    const lastParameter = parameters[parameters.length - 1];
    if (typeof lastParameter === 'function') {
        lastParameter(message);
    }
}
/**
 * Processes the result of `Page.executeJs` on the client. `Page` is a
 * flow-server class, outside this port, so the reference stays a code span.
 */
export class ExecuteJavaScriptProcessor {
    #registry;
    /**
     * Creates a new instance connected to the given registry.
     *
     * @param registry - the global registry
     */
    constructor(registry) {
        this.#registry = registry;
    }
    /**
     * Executes invocations received from the server.
     *
     * @param invocations - a JSON containing invocation data
     */
    execute(invocations) {
        for (const invocation of invocations) {
            this.#handleInvocation(invocation);
        }
    }
    #handleInvocation(invocation) {
        const tree = this.#registry.getStateTree();
        // Last item names what to run in the constant pool, the rest are parameters.
        const parameterCount = invocation.length - 1;
        const parameterNamesAndCode = [];
        const parameters = [];
        const nodeParameters = new Map();
        for (let i = 0; i < parameterCount; i++) {
            const parameterJson = invocation[i];
            // The real StateTree's ServerConnector has sendReturnChannelMessage (used
            // by the @v-return branch); StateTree's narrower type omits it.
            const parameter = decodeWithTypeInfo(tree, parameterJson);
            parameters.push(parameter);
            parameterNamesAndCode.push(`$${i}`);
            const stateNode = decodeStateNode(tree, parameterJson);
            if (stateNode !== null) {
                if (this.#isVirtualChildAwaitingInitialization(stateNode) || !this.isBound(stateNode)) {
                    // Defer until the node's DOM is set, then retry the whole invocation.
                    stateNode.addDomNodeSetListener(() => {
                        Reactive.addPostFlushListener(() => this.#handleInvocation(invocation));
                        return true;
                    });
                    return;
                }
                nodeParameters.set(parameter, stateNode);
            }
        }
        // What to run is a constant of the message, the same way for an
        // expression and for a call of declared JavaScript, so an expression the
        // server runs again costs a reference rather than its own text.
        const whatToRun = this.#registry
            .getConstantPool()
            .get(invocation[invocation.length - 1]);
        if (whatToRun === null) {
            Console.error(`No constant for the invocation ${JSON.stringify(invocation)}. Reload the page to pick up the current state.`);
            return;
        }
        if (typeof whatToRun === 'object') {
            // A call of declared JavaScript: the bundle has the function, the
            // server sent only which one to run. The node parameters are for the
            // execution context, whose `getNode` maps an element back to its state
            // node, and which a declared function gets only when the bundle
            // registers it as one that does.
            this.invokeFromBundle(whatToRun[JsonConstants.UIDL_KEY_JS_FUNCTION], parameters, whatToRun[JsonConstants.UIDL_KEY_JS_ARGUMENT_COUNT], nodeParameters);
            return;
        }
        parameterNamesAndCode.push(whatToRun);
        this.invoke(parameterNamesAndCode, parameters, nodeParameters);
    }
    // A virtual child injected by id / as a sub-template is awaiting initialization
    // until its DOM node is created.
    #isVirtualChildAwaitingInitialization(node) {
        if (node.getDomNode() !== null || node.getTree().getNode(node.getId()) === null) {
            return false;
        }
        const elementData = node.getMap(NodeFeatures.ELEMENT_DATA);
        if (elementData.hasPropertyValue(NodeProperties.PAYLOAD)) {
            const value = elementData.getProperty(NodeProperties.PAYLOAD).getValue();
            if (value !== null && typeof value === 'object') {
                const type = value[NodeProperties.TYPE];
                return type === NodeProperties.INJECT_BY_ID || type === NodeProperties.TEMPLATE_IN_TEMPLATE;
            }
        }
        return false;
    }
    // A node is bound once it has a DOM node that does not need rebinding, and so
    // is each of its ancestors.
    isBound(node) {
        const isNodeBound = node.getDomNode() !== null && !needsRebind(node);
        const parent = node.getParent();
        if (!isNodeBound || parent === null) {
            return isNodeBound;
        }
        return this.isBound(parent);
    }
    /**
     * Executes the actual invocation.
     *
     * Protected instead of private for testing purposes, as in Java.
     *
     * @param parameterNamesAndCode - an array consisting of parameter names
     *          followed by the JavaScript expression to execute
     * @param parameters - an array of parameter values
     * @param nodeParameters - the node parameters
     */
    invoke(parameterNamesAndCode, parameters, nodeParameters) {
        invokeJavaScript(parameterNamesAndCode, parameters, this.#createExecutionContext(nodeParameters), this.#registry.getApplicationConfiguration().isProductionMode());
    }
    // The object an expression runs against, which a declared function that
    // gets the execution context is passed as its first argument instead.
    #createExecutionContext(nodeParameters) {
        const getNode = (element) => {
            const node = nodeParameters.get(element);
            if (node === undefined) {
                throw new ReferenceError('There is no a StateNode for the given argument.');
            }
            return node;
        };
        return getContextExecutionObject(this.#registry.getApplicationConfiguration().getApplicationId(), this.#registry, {
            getNode,
            attachExistingElement,
            populateModelProperties,
            registerUpdatableModelProperties,
            stopApplication: () => {
                const lifecycle = this.#registry.getUILifecycle();
                if (!lifecycle.isTerminated()) {
                    lifecycle.setState(UIState.TERMINATED);
                }
            },
            registerInitializer,
            disposeInitializer
        });
    }
    /**
     * Executes a call made through a JavaScript definition: looks the function up
     * in the registry that the generated bundle populates and applies it to the
     * element, with the arguments of the call, preceded by the execution context
     * for a function that the bundle registers as one that gets it. Nothing is compiled from a string,
     * which is what makes this path work under a content security policy that
     * does not allow `unsafe-eval`.
     *
     * An error that the function throws is logged with its stack trace and sent
     * through the error channel when the call is subscribed to. A rejection of
     * the promise it returns is sent through the error channel when the call is
     * subscribed to, and logged with its stack trace when it is not.
     *
     * Protected instead of private for testing purposes, as `invoke` is.
     *
     * @param functionId - the identifier of the function to run
     * @param parameters - the decoded parameters: the arguments of the call, the
     *          element to apply the function to, and the return value channels
     *          when the call is subscribed to
     * @param sentArgumentCount - how many arguments the call carries, sent for a
     *          function that collects them into a rest parameter and does not
     *          report them in its length
     * @param nodeParameters - the state nodes of the parameters that are
     *          elements, for the execution context of a function that gets it
     */
    invokeFromBundle(functionId, parameters, sentArgumentCount, nodeParameters) {
        const name = getNameOf(functionId);
        const withExecutionContext = findDeclaredFunctionWithExecutionContext(functionId);
        const fn = withExecutionContext ?? findDeclaredFunction(functionId);
        if (fn === undefined) {
            const message = describeMissingFunction(functionId);
            Console.error(message);
            // The server appends the two channels after everything else, or neither
            // of them, so the error channel is the last parameter. Report through it
            // when there is one, or the pending result of the call is never
            // completed on the server.
            reportThroughChannel(parameters, message);
            return;
        }
        // The function takes the arguments of the call, so what follows them is
        // the element to apply it to, and then the two return value channels when
        // the call is subscribed to. Nothing else may be in there, so a count that
        // does not add up means the invocation was not built for this function,
        // and reading the element out of it by index would bind an argument as
        // `this`. Say so instead of running the call.
        // A function that gets the execution context takes it as its first
        // parameter, which counts towards its length but is not sent. A rest
        // parameter does not count, so a sent count is used as it is.
        const argumentCount = sentArgumentCount ?? (withExecutionContext === undefined ? fn.length : fn.length - 1);
        const afterTheArguments = parameters.length - argumentCount;
        if (afterTheArguments !== 1 && afterTheArguments !== 3) {
            const message = `Expected ${argumentCount} arguments and the element for ${name} but the invocation carries ${parameters.length} parameters. Reload the page to pick up the current signature.`;
            Console.error(message);
            reportThroughChannel(parameters, message);
            return;
        }
        const returns = afterTheArguments === 3;
        const onSuccess = returns ? parameters[argumentCount + 1] : undefined;
        const onError = returns ? parameters[argumentCount + 2] : undefined;
        // The element the definition was obtained from is the parameter after the
        // arguments, and it is what the function runs against.
        const thisArg = parameters[argumentCount];
        const reportError = (exception) => {
            Console.reportStacktrace(exception);
            Console.error(`Exception is thrown while running ${name}. Stacktrace will be dumped separately.`);
            onError?.(`${exception}`);
        };
        try {
            const args = parameters.slice(0, argumentCount);
            const result = fn.apply(thisArg, withExecutionContext === undefined ? args : [this.#createExecutionContext(nodeParameters), ...args]);
            // The bundle generates the function as async, so an error in it rejects
            // the returned promise instead of throwing. A subscribed call hands the
            // rejection to the server, which may expect it, as executeJs(String)
            // does. Otherwise nothing would report it, so it is logged.
            Promise.resolve(result).then(onSuccess, onError === undefined ? reportError : (error) => onError(`${error}`));
        }
        catch (exception) {
            reportError(exception);
        }
    }
}
/**
 * Builds the object the executed JavaScript runs against (its `this`). The
 * application id has its trailing per-UI suffix (`-<number>`) stripped so the
 * script sees the stable app id.
 */
function getContextExecutionObject(appId, registry, callbacks) {
    const object = {};
    object.getNode = callbacks.getNode;
    object.$appId = appId.replace(/-\d+$/, '');
    object.registry = registry;
    object.attachExistingElement = (parent, previousSibling, tagName, id) => callbacks.attachExistingElement(callbacks.getNode(parent), previousSibling, tagName, id);
    object.populateModelProperties = (element, properties) => callbacks.populateModelProperties(callbacks.getNode(element), properties);
    object.registerUpdatableModelProperties = (element, properties) => callbacks.registerUpdatableModelProperties(callbacks.getNode(element), properties);
    object.stopApplication = callbacks.stopApplication;
    object.registerInitializer = callbacks.registerInitializer;
    object.disposeInitializer = callbacks.disposeInitializer;
    return object;
}
/**
 * Manifests and runs a server-sent JavaScript invocation: builds a function from
 * the parameter names followed by the expression, then applies it with the given
 * context as `this` and the parameter values as arguments. Exceptions are caught
 * and reported (the failing code is logged outside production mode). Mirrors
 * ExecuteJavaScriptProcessor.invoke (the context object is assembled by
 * getContextExecutionObject).
 */
function invokeJavaScript(parameterNamesAndCode, parameters, context, productionMode) {
    assert(parameterNamesAndCode.length === parameters.length + 1, 'Expected one more entry in parameterNamesAndCode than there are parameters');
    try {
        // The last entry is the expression; the rest are parameter names.
        // eslint-disable-next-line @typescript-eslint/no-implied-eval -- the string executeJs, remove with it
        const fn = new Function(...parameterNamesAndCode);
        fn.apply(context, parameters);
    }
    catch (exception) {
        // Reported through the ported Console, which rethrows asynchronously and so
        // is not subject to the production-mode log suppression - keeping the stack
        // that a logged message alone would lose.
        Console.reportStacktrace(exception);
        Console.error('Exception is thrown during JavaScript execution. Stacktrace will be dumped separately.');
        if (!productionMode) {
            Console.error(exception);
            // Java brackets the snippets then strips the brackets, netting the join.
            Console.error(`The error has occurred in the JS code: '${parameterNamesAndCode.join(', ')}'`);
        }
    }
}
//# sourceMappingURL=ExecuteJavaScriptProcessor.js.map