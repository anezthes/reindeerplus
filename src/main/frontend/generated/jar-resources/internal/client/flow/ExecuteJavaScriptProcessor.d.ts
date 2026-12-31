import type { Registry } from '../Registry';
import type { StateNode } from './StateNode';
/**
 * Processes the result of `Page.executeJs` on the client. `Page` is a
 * flow-server class, outside this port, so the reference stays a code span.
 */
export declare class ExecuteJavaScriptProcessor {
    #private;
    /**
     * Creates a new instance connected to the given registry.
     *
     * @param registry - the global registry
     */
    constructor(registry: Registry);
    /**
     * Executes invocations received from the server.
     *
     * @param invocations - a JSON containing invocation data
     */
    execute(invocations: unknown[][]): void;
    protected isBound(node: StateNode): boolean;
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
    protected invoke(parameterNamesAndCode: string[], parameters: unknown[], nodeParameters: Map<unknown, StateNode>): void;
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
    protected invokeFromBundle(functionId: string, parameters: unknown[], sentArgumentCount: number | undefined, nodeParameters: Map<unknown, StateNode>): void;
}
