import type { Registry } from '../Registry';
/** Tracks active server UIDL requests; mirrors RequestResponseTracker.java. */
export declare class RequestResponseTracker {
    #private;
    /**
     * Creates a new instance connected to the given registry.
     *
     * @param registry - the global registry
     */
    constructor(registry: Registry);
    /** Marks that a new request has started. */
    startRequest(): void;
    /**
     * Checks is there is an active UIDL request.
     *
     * @returns true if there is an active request, false otherwise
     */
    hasActiveRequest(): boolean;
    /**
     * Marks that the current request has ended, sending any pending invocations.
     */
    endRequest(): void;
}
