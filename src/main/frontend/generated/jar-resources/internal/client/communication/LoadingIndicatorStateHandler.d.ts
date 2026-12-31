import type { Registry } from '../Registry';
/**
 * Manages the state of loading indicator based on active RPC requests, event
 * types, and lifecycle events. This class ensures appropriate visual feedback
 * (e.g., loading bar) is shown or hidden according to the current network
 * conditions and request status. It is responsible for muting the loading
 * indication when RPC requests are triggered by high-frequency UI events
 * (mousemove and such) to avoid excessive visual noise in these cases.
 */
export declare class LoadingIndicatorStateHandler {
    #private;
    /**
     * Creates a new instance connected to the given registry.
     *
     * @param registry - the global registry
     */
    constructor(registry: Registry);
    /** Shows loading when a non-silent request starts. */
    startLoading(): void;
    /** Hides loading when no requests remain active (debounced). */
    stopLoading(): void;
    /**
     * Restores the loading indication after a reconnect, which replaced it with
     * the reconnecting state. Re-announces an ongoing loading indication unless
     * a request started during the reconnect already announced it, moving the
     * state from reconnecting to loading in one transition, or adding to the
     * loading started by another party (Flow router, Hilla requests) during the
     * reconnect, then stops it if no request remains active. Otherwise shows
     * connected, also leaving a connection lost set by another party, unless
     * another party is loading.
     */
    restoreLoading(): void;
    /**
     * Processes an RPC message to determine if a loading indicator should be displayed.
     *
     * @param rpcType - the type of RPC request being processed
     * @param eventType - for event RPC requests, the name of the event, otherwise
     *          `null`
     */
    processMessage(rpcType: string | null, eventType: string | null): void;
}
