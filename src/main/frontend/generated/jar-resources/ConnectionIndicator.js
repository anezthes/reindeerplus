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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
import { html, css, LitElement } from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ConnectionState } from './ConnectionState';
const FUNCTIONAL_STYLE_ID = 'css-loading-indicator-functional';
const DEFAULT_STYLE_ID = 'css-loading-indicator';
/**
 * Component showing loading and connection indicator. When added to DOM,
 * listens for changes on `window.Vaadin.connectionState` ConnectionStateStore.
 */
let ConnectionIndicator = (() => {
    let _classSuper = LitElement;
    let _instanceExtraInitializers = [];
    let _firstDelay_decorators;
    let _firstDelay_initializers = [];
    let _firstDelay_extraInitializers = [];
    let _secondDelay_decorators;
    let _secondDelay_initializers = [];
    let _secondDelay_extraInitializers = [];
    let _thirdDelay_decorators;
    let _thirdDelay_initializers = [];
    let _thirdDelay_extraInitializers = [];
    let _expandedDuration_decorators;
    let _expandedDuration_initializers = [];
    let _expandedDuration_extraInitializers = [];
    let _onlineText_decorators;
    let _onlineText_initializers = [];
    let _onlineText_extraInitializers = [];
    let _offlineText_decorators;
    let _offlineText_initializers = [];
    let _offlineText_extraInitializers = [];
    let _reconnectingText_decorators;
    let _reconnectingText_initializers = [];
    let _reconnectingText_extraInitializers = [];
    let _offline_decorators;
    let _offline_initializers = [];
    let _offline_extraInitializers = [];
    let _reconnecting_decorators;
    let _reconnecting_initializers = [];
    let _reconnecting_extraInitializers = [];
    let _expanded_decorators;
    let _expanded_initializers = [];
    let _expanded_extraInitializers = [];
    let _loading_decorators;
    let _loading_initializers = [];
    let _loading_extraInitializers = [];
    let _private_loadingBarState_decorators;
    let _private_loadingBarState_initializers = [];
    let _private_loadingBarState_extraInitializers = [];
    let _private_loadingBarState_descriptor;
    let _set_applyDefaultTheme_decorators;
    return class ConnectionIndicator extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _firstDelay_decorators = [property({ type: Number })];
            _secondDelay_decorators = [property({ type: Number })];
            _thirdDelay_decorators = [property({ type: Number })];
            _expandedDuration_decorators = [property({ type: Number })];
            _onlineText_decorators = [property({ type: String })];
            _offlineText_decorators = [property({ type: String })];
            _reconnectingText_decorators = [property({ type: String })];
            _offline_decorators = [property({ type: Boolean, reflect: true })];
            _reconnecting_decorators = [property({ type: Boolean, reflect: true })];
            _expanded_decorators = [property({ type: Boolean, reflect: true })];
            _loading_decorators = [property({ type: Boolean, reflect: true })];
            _private_loadingBarState_decorators = [state()];
            _set_applyDefaultTheme_decorators = [property({ type: Boolean, reflect: true })];
            __esDecorate(this, null, _firstDelay_decorators, { kind: "accessor", name: "firstDelay", static: false, private: false, access: { has: obj => "firstDelay" in obj, get: obj => obj.firstDelay, set: (obj, value) => { obj.firstDelay = value; } }, metadata: _metadata }, _firstDelay_initializers, _firstDelay_extraInitializers);
            __esDecorate(this, null, _secondDelay_decorators, { kind: "accessor", name: "secondDelay", static: false, private: false, access: { has: obj => "secondDelay" in obj, get: obj => obj.secondDelay, set: (obj, value) => { obj.secondDelay = value; } }, metadata: _metadata }, _secondDelay_initializers, _secondDelay_extraInitializers);
            __esDecorate(this, null, _thirdDelay_decorators, { kind: "accessor", name: "thirdDelay", static: false, private: false, access: { has: obj => "thirdDelay" in obj, get: obj => obj.thirdDelay, set: (obj, value) => { obj.thirdDelay = value; } }, metadata: _metadata }, _thirdDelay_initializers, _thirdDelay_extraInitializers);
            __esDecorate(this, null, _expandedDuration_decorators, { kind: "accessor", name: "expandedDuration", static: false, private: false, access: { has: obj => "expandedDuration" in obj, get: obj => obj.expandedDuration, set: (obj, value) => { obj.expandedDuration = value; } }, metadata: _metadata }, _expandedDuration_initializers, _expandedDuration_extraInitializers);
            __esDecorate(this, null, _onlineText_decorators, { kind: "accessor", name: "onlineText", static: false, private: false, access: { has: obj => "onlineText" in obj, get: obj => obj.onlineText, set: (obj, value) => { obj.onlineText = value; } }, metadata: _metadata }, _onlineText_initializers, _onlineText_extraInitializers);
            __esDecorate(this, null, _offlineText_decorators, { kind: "accessor", name: "offlineText", static: false, private: false, access: { has: obj => "offlineText" in obj, get: obj => obj.offlineText, set: (obj, value) => { obj.offlineText = value; } }, metadata: _metadata }, _offlineText_initializers, _offlineText_extraInitializers);
            __esDecorate(this, null, _reconnectingText_decorators, { kind: "accessor", name: "reconnectingText", static: false, private: false, access: { has: obj => "reconnectingText" in obj, get: obj => obj.reconnectingText, set: (obj, value) => { obj.reconnectingText = value; } }, metadata: _metadata }, _reconnectingText_initializers, _reconnectingText_extraInitializers);
            __esDecorate(this, null, _offline_decorators, { kind: "accessor", name: "offline", static: false, private: false, access: { has: obj => "offline" in obj, get: obj => obj.offline, set: (obj, value) => { obj.offline = value; } }, metadata: _metadata }, _offline_initializers, _offline_extraInitializers);
            __esDecorate(this, null, _reconnecting_decorators, { kind: "accessor", name: "reconnecting", static: false, private: false, access: { has: obj => "reconnecting" in obj, get: obj => obj.reconnecting, set: (obj, value) => { obj.reconnecting = value; } }, metadata: _metadata }, _reconnecting_initializers, _reconnecting_extraInitializers);
            __esDecorate(this, null, _expanded_decorators, { kind: "accessor", name: "expanded", static: false, private: false, access: { has: obj => "expanded" in obj, get: obj => obj.expanded, set: (obj, value) => { obj.expanded = value; } }, metadata: _metadata }, _expanded_initializers, _expanded_extraInitializers);
            __esDecorate(this, null, _loading_decorators, { kind: "accessor", name: "loading", static: false, private: false, access: { has: obj => "loading" in obj, get: obj => obj.loading, set: (obj, value) => { obj.loading = value; } }, metadata: _metadata }, _loading_initializers, _loading_extraInitializers);
            __esDecorate(this, _private_loadingBarState_descriptor = { get: __setFunctionName(function () { return this.#loadingBarState_accessor_storage; }, "#loadingBarState", "get"), set: __setFunctionName(function (value) { this.#loadingBarState_accessor_storage = value; }, "#loadingBarState", "set") }, _private_loadingBarState_decorators, { kind: "accessor", name: "#loadingBarState", static: false, private: true, access: { has: obj => #loadingBarState in obj, get: obj => obj.#loadingBarState, set: (obj, value) => { obj.#loadingBarState = value; } }, metadata: _metadata }, _private_loadingBarState_initializers, _private_loadingBarState_extraInitializers);
            __esDecorate(this, null, _set_applyDefaultTheme_decorators, { kind: "setter", name: "applyDefaultTheme", static: false, private: false, access: { has: obj => "applyDefaultTheme" in obj, set: (obj, value) => { obj.applyDefaultTheme = value; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static get instance() {
            return ConnectionIndicator.create();
        }
        /**
         * Initialize global connection indicator instance at
         * window.Vaadin.connectionIndicator and add instance to the document body.
         */
        static create() {
            const $wnd = window;
            if (!$wnd.Vaadin?.connectionIndicator) {
                $wnd.Vaadin ??= {};
                $wnd.Vaadin.connectionIndicator = document.createElement('vaadin-connection-indicator');
                document.body.appendChild($wnd.Vaadin.connectionIndicator);
            }
            return $wnd.Vaadin?.connectionIndicator;
        }
        #firstDelay_accessor_storage = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _firstDelay_initializers, 450));
        /**
         * The delay before showing the loading indicator, in ms.
         */
        get firstDelay() { return this.#firstDelay_accessor_storage; }
        set firstDelay(value) { this.#firstDelay_accessor_storage = value; }
        #secondDelay_accessor_storage = (__runInitializers(this, _firstDelay_extraInitializers), __runInitializers(this, _secondDelay_initializers, 1500));
        /**
         * The delay before the loading indicator goes into "second" state, in ms.
         */
        get secondDelay() { return this.#secondDelay_accessor_storage; }
        set secondDelay(value) { this.#secondDelay_accessor_storage = value; }
        #thirdDelay_accessor_storage = (__runInitializers(this, _secondDelay_extraInitializers), __runInitializers(this, _thirdDelay_initializers, 5000));
        /**
         * The delay before the loading indicator goes into "third" state, in ms.
         */
        get thirdDelay() { return this.#thirdDelay_accessor_storage; }
        set thirdDelay(value) { this.#thirdDelay_accessor_storage = value; }
        #expandedDuration_accessor_storage = (__runInitializers(this, _thirdDelay_extraInitializers), __runInitializers(this, _expandedDuration_initializers, 2000));
        /**
         * The duration for which the connection state change message is visible,
         * in ms.
         */
        get expandedDuration() { return this.#expandedDuration_accessor_storage; }
        set expandedDuration(value) { this.#expandedDuration_accessor_storage = value; }
        #onlineText_accessor_storage = (__runInitializers(this, _expandedDuration_extraInitializers), __runInitializers(this, _onlineText_initializers, 'Online'));
        /**
         * The message shown when the connection goes to connected state.
         */
        get onlineText() { return this.#onlineText_accessor_storage; }
        set onlineText(value) { this.#onlineText_accessor_storage = value; }
        #offlineText_accessor_storage = (__runInitializers(this, _onlineText_extraInitializers), __runInitializers(this, _offlineText_initializers, 'Connection lost'));
        /**
         * The message shown when the connection goes to lost state.
         */
        get offlineText() { return this.#offlineText_accessor_storage; }
        set offlineText(value) { this.#offlineText_accessor_storage = value; }
        #reconnectingText_accessor_storage = (__runInitializers(this, _offlineText_extraInitializers), __runInitializers(this, _reconnectingText_initializers, 'Connection lost, trying to reconnect...'));
        /**
         * The message shown when the connection goes to reconnecting state.
         */
        get reconnectingText() { return this.#reconnectingText_accessor_storage; }
        set reconnectingText(value) { this.#reconnectingText_accessor_storage = value; }
        #offline_accessor_storage = (__runInitializers(this, _reconnectingText_extraInitializers), __runInitializers(this, _offline_initializers, false));
        get offline() { return this.#offline_accessor_storage; }
        set offline(value) { this.#offline_accessor_storage = value; }
        #reconnecting_accessor_storage = (__runInitializers(this, _offline_extraInitializers), __runInitializers(this, _reconnecting_initializers, false));
        get reconnecting() { return this.#reconnecting_accessor_storage; }
        set reconnecting(value) { this.#reconnecting_accessor_storage = value; }
        #expanded_accessor_storage = (__runInitializers(this, _reconnecting_extraInitializers), __runInitializers(this, _expanded_initializers, false));
        get expanded() { return this.#expanded_accessor_storage; }
        set expanded(value) { this.#expanded_accessor_storage = value; }
        #loading_accessor_storage = (__runInitializers(this, _expanded_extraInitializers), __runInitializers(this, _loading_initializers, false));
        get loading() { return this.#loading_accessor_storage; }
        set loading(value) { this.#loading_accessor_storage = value; }
        #loadingBarState_accessor_storage = (__runInitializers(this, _loading_extraInitializers), __runInitializers(this, _private_loadingBarState_initializers, "" /* LoadingBarState.IDLE */));
        get #loadingBarState() { return _private_loadingBarState_descriptor.get.call(this); }
        set #loadingBarState(value) { return _private_loadingBarState_descriptor.set.call(this, value); }
        #isPopover_accessor_storage = (__runInitializers(this, _private_loadingBarState_extraInitializers), false);
        get #isPopover() { return this.#isPopover_accessor_storage; }
        set #isPopover(value) { this.#isPopover_accessor_storage = value; }
        #applyDefaultThemeState = true;
        #firstTimeout = 0;
        #secondTimeout = 0;
        #thirdTimeout = 0;
        #expandedTimeout = 0;
        #connectionStateStore;
        connectionStateListener;
        #lastMessageState = ConnectionState.CONNECTED;
        constructor() {
            super();
            this.connectionStateListener = () => {
                this.expanded = this.#updateConnectionState();
                this.#expandedTimeout = this.#timeoutFor(this.#expandedTimeout, this.expanded, () => {
                    this.expanded = false;
                }, this.expandedDuration);
            };
        }
        render() {
            return html `
      <div class="v-loading-indicator ${this.#loadingBarState}" style=${this.#getLoadingBarStyle()}></div>

      <div
        class="v-status-message ${classMap({
                active: this.reconnecting
            })}"
      >
        <span class="text"> ${this.#renderMessage()} </span>
      </div>
    `;
        }
        connectedCallback() {
            super.connectedCallback();
            this.#initPopover();
            const $wnd = window;
            if ($wnd.Vaadin?.connectionState) {
                this.#connectionStateStore = $wnd.Vaadin.connectionState;
                this.#connectionStateStore.addStateChangeListener(this.connectionStateListener);
                this.#updateConnectionState();
            }
            this.#updateTheme();
        }
        disconnectedCallback() {
            super.disconnectedCallback();
            if (this.#connectionStateStore) {
                this.#connectionStateStore.removeStateChangeListener(this.connectionStateListener);
            }
            this.#updateTheme();
            this.#isPopover = false;
        }
        updated(props) {
            if (['loading', 'offline', 'reconnecting', 'expanded'].some((p) => props.has(p))) {
                this.#updatePopoverState();
            }
        }
        get applyDefaultTheme() {
            return this.#applyDefaultThemeState;
        }
        set applyDefaultTheme(applyDefaultTheme) {
            if (applyDefaultTheme !== this.#applyDefaultThemeState) {
                this.#applyDefaultThemeState = applyDefaultTheme;
                this.#updateTheme();
            }
        }
        createRenderRoot() {
            return this;
        }
        #initPopover() {
            // Allow showing the indicator as popover
            this.setAttribute('popover', 'manual');
        }
        /**
         * Update state flags.
         *
         * @returns true if the connection message changes, and therefore a new
         * message should be shown
         */
        #updateConnectionState() {
            const connectionState = this.#connectionStateStore?.state;
            this.offline = connectionState === ConnectionState.CONNECTION_LOST;
            this.reconnecting = connectionState === ConnectionState.RECONNECTING;
            this.#updateLoading(connectionState === ConnectionState.LOADING);
            if (this.loading) {
                // Entering loading state, do not show message
                return false;
            }
            if (connectionState !== this.#lastMessageState) {
                this.#lastMessageState = connectionState;
                // Message changes, show new message
                return true;
            }
            // Message did not change
            return false;
        }
        #updateLoading(loading) {
            this.loading = loading;
            this.#loadingBarState = "" /* LoadingBarState.IDLE */;
            this.#firstTimeout = this.#timeoutFor(this.#firstTimeout, loading, () => {
                this.#loadingBarState = "first" /* LoadingBarState.FIRST */;
            }, this.firstDelay);
            this.#secondTimeout = this.#timeoutFor(this.#secondTimeout, loading, () => {
                this.#loadingBarState = "second" /* LoadingBarState.SECOND */;
            }, this.secondDelay);
            this.#thirdTimeout = this.#timeoutFor(this.#thirdTimeout, loading, () => {
                this.#loadingBarState = "third" /* LoadingBarState.THIRD */;
            }, this.thirdDelay);
        }
        #updatePopoverState() {
            const showPopover = this.loading || this.offline || this.reconnecting || this.expanded;
            // Always close the popover first on state changes. This way, on every state change,
            // showPopover is called again, resulting in the connection indicator being shown on
            // top of other popovers that might have been added, for example after a reconnect.
            if (this.#isPopover) {
                this.hidePopover();
            }
            if (showPopover) {
                this.showPopover();
            }
            this.#isPopover = showPopover;
        }
        #renderMessage() {
            if (this.reconnecting) {
                return this.reconnectingText;
            }
            if (this.offline) {
                return this.offlineText;
            }
            return this.onlineText;
        }
        #updateStyle(id, shouldApply, styleTemplate) {
            if (shouldApply) {
                if (!document.getElementById(id)) {
                    const style = document.createElement('style');
                    style.id = id;
                    style.textContent = styleTemplate.apply(this).cssText;
                    document.head.appendChild(style);
                }
            }
            else {
                const style = document.getElementById(id);
                if (style) {
                    document.head.removeChild(style);
                }
            }
        }
        #updateTheme() {
            // Functional style applies positioning and makes the indicator
            // invisible by default with disabled theme, as documented. The
            // style is always present, regardless of applyDefaultTheme.
            this.#updateStyle(FUNCTIONAL_STYLE_ID, this.isConnected, this.#getFunctionalStyle);
            // Theme styles are removed when applyDefaultTheme is set to false.
            this.#updateStyle(DEFAULT_STYLE_ID, this.#applyDefaultThemeState && this.isConnected, this.#getDefaultStyle);
        }
        #getFunctionalStyle() {
            return css `
      /* Override user agent styles for popover */
      vaadin-connection-indicator[popover] {
        display: contents;
        width: auto;
        height: auto;
        inset: 0;
        bottom: auto;
        margin: 0;
        padding: 0;
        background: none;
        border: none;
      }

      .v-loading-indicator,
      .v-status-message {
        pointer-events: none;
      }

      /*
       Make sure the connection indicator content is hidden, as expected to when
       "applyDefaultTheme" is set to false. Typically, either theme or user
       styles override these and show the indicator.
       */
      .v-loading-indicator,
      .v-status-message {
        pointer-events: none;
        opacity: 0;
      }
    `;
        }
        #getDefaultStyle() {
            return css `
      @keyframes v-progress-start {
        0% {
          width: 0%;
        }
        100% {
          width: 50%;
        }
      }
      @keyframes v-progress-delay {
        0% {
          width: 50%;
        }
        100% {
          width: 90%;
        }
      }
      @keyframes v-progress-wait {
        0% {
          width: 90%;
          height: 4px;
        }
        3% {
          width: 91%;
          height: 7px;
        }
        100% {
          width: 96%;
          height: 7px;
        }
      }
      @keyframes v-progress-wait-pulse {
        0% {
          opacity: 1;
        }
        50% {
          opacity: 0.1;
        }
        100% {
          opacity: 1;
        }
      }
      .v-loading-indicator,
      .v-status-message {
        box-sizing: border-box;
        position: fixed;
        left: 0;
        right: 0;
        top: 0;
        background-color: var(--lumo-primary-color, var(--aura-accent-color, blue));
        transition: none;
      }
      .v-loading-indicator {
        right: auto;
        width: 50%;
        height: 4px;
        opacity: 1;
        animation: v-progress-start 1000ms 200ms both;
      }
      .v-loading-indicator[style*='none'] {
        display: block !important;
        width: 100%;
        opacity: 0;
        animation: none;
        transition:
          opacity 500ms 300ms,
          width 300ms;
      }
      .v-loading-indicator.second {
        width: 90%;
        animation: v-progress-delay 3.8s forwards;
      }
      .v-loading-indicator.third {
        width: 96%;
        animation:
          v-progress-wait 5s forwards,
          v-progress-wait-pulse 1s 4s infinite backwards;
      }

      vaadin-connection-indicator[offline] .v-loading-indicator,
      vaadin-connection-indicator[reconnecting] .v-loading-indicator {
        display: none;
      }

      .v-status-message {
        opacity: 0;
        max-height: var(--status-height-collapsed, 8px);
        overflow: hidden;
        background-color: var(--status-bg-color-online, var(--lumo-primary-color, var(--aura-accent-color, blue)));
        color: var(
          --status-text-color-online,
          var(--lumo-primary-contrast-color, var(--aura-accent-contrast-color, #fff))
        );
        font-size: 0.75rem;
        font-weight: 600;
        line-height: 1;
        transition: all 0.5s;
        padding: 0 0.5em;
      }

      vaadin-connection-indicator[offline] .v-status-message,
      vaadin-connection-indicator[reconnecting] .v-status-message {
        opacity: 1;
        pointer-events: auto;
        background-color: var(--status-bg-color-offline, var(--lumo-shade, #333));
        color: var(
          --status-text-color-offline,
          var(--lumo-primary-contrast-color, var(--aura-accent-contrast-color, #fff))
        );
        background-image: repeating-linear-gradient(
          45deg,
          rgba(255, 255, 255, 0),
          rgba(255, 255, 255, 0) 10px,
          rgba(255, 255, 255, 0.1) 10px,
          rgba(255, 255, 255, 0.1) 20px
        );
      }

      vaadin-connection-indicator[reconnecting] .v-status-message {
        animation: show-reconnecting-status 2s;
      }

      vaadin-connection-indicator[offline] .v-status-message:hover,
      vaadin-connection-indicator[reconnecting] .v-status-message:hover,
      vaadin-connection-indicator[expanded] .v-status-message {
        max-height: var(--status-height, 1.75rem);
      }

      vaadin-connection-indicator[expanded] .v-status-message {
        opacity: 1;
        pointer-events: auto;
      }

      .v-status-message span {
        display: flex;
        align-items: center;
        justify-content: center;
        height: var(--status-height, 1.75rem);
      }

      vaadin-connection-indicator[reconnecting] .v-status-message span::before {
        content: '';
        width: 1em;
        height: 1em;
        border-top: 2px solid var(--status-spinner-color, var(--lumo-primary-color, var(--aura-accent-color, blue)));
        border-left: 2px solid var(--status-spinner-color, var(--lumo-primary-color, var(--aura-accent-color, blue)));
        border-right: 2px solid transparent;
        border-bottom: 2px solid transparent;
        border-radius: 50%;
        box-sizing: border-box;
        animation: v-spin 0.4s linear infinite;
        margin: 0 0.5em;
      }

      @keyframes v-spin {
        100% {
          transform: rotate(360deg);
        }
      }
    `;
        }
        #getLoadingBarStyle() {
            switch (this.#loadingBarState) {
                case "" /* LoadingBarState.IDLE */:
                    return 'display: none';
                case "first" /* LoadingBarState.FIRST */:
                case "second" /* LoadingBarState.SECOND */:
                case "third" /* LoadingBarState.THIRD */:
                    return 'display: block';
                default:
                    return '';
            }
        }
        #timeoutFor(timeoutId, enabled, handler, delay) {
            if (timeoutId !== 0) {
                window.clearTimeout(timeoutId);
            }
            return enabled ? window.setTimeout(handler, delay) : 0;
        }
    };
})();
export { ConnectionIndicator };
if (customElements.get('vaadin-connection-indicator') === undefined) {
    customElements.define('vaadin-connection-indicator', ConnectionIndicator);
}
/**
 * The global connection indicator object. Its appearance and behavior can be
 * configured via properties:
 *
 * connectionIndicator.firstDelay = 0;
 * connectionIndicator.onlineText = 'The application is online';
 *
 * To avoid altering the appearance while the indicator is active, apply the
 * configuration in your application 'frontend/index.ts' file.
 */
export const connectionIndicator = ConnectionIndicator.instance;
//# sourceMappingURL=ConnectionIndicator.js.map