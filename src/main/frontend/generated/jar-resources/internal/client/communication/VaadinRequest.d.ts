import { TypedEventTarget } from '../TypedEventTarget';
/** Why an attempt to deliver a {@link VaadinRequest} failed. */
export interface VaadinRequestFailure {
    /**
     * - `network`: the attempt did not reach the server, or the connection was
     *   lost before a reply arrived.
     * - `timeout`: no reply arrived in time, so the client sends the request
     *   again.
     * - `http`: the server replied with an HTTP status other than 200, given in
     *   {@link VaadinRequestFailure.status}.
     * - `invalid-response`: the reply could not be parsed.
     */
    readonly reason: 'network' | 'timeout' | 'http' | 'invalid-response';
    /** The HTTP status of the reply, if there was one. */
    readonly status?: number;
}
/**
 * How the delivery of a {@link VaadinRequest} settled.
 *
 * - `acknowledged`: the server replied to the request.
 * - `rejected`: the server refused the request or failed to process it: it
 *   replied with 401, or with a message saying that the session has expired or
 *   that the request could not be processed. The request did not take effect,
 *   or only partly.
 * - `discarded`: the client dropped the request without a confirming reply.
 *   The server may or may not have executed it.
 */
export type VaadinRequestOutcome = 'acknowledged' | 'rejected' | 'discarded';
/**
 * The events a {@link VaadinRequest} dispatches, by type.
 *
 * - `sent`: an attempt goes out; {@link VaadinRequest.attempt} counts it.
 * - `error`: the attempt failed; {@link VaadinRequest.failure} says why.
 * - `response`: a reply to the attempt arrived and was identified. The time
 *   from `sent` includes parsing the reply.
 * - `end`: the delivery is settled; {@link VaadinRequest.outcome} says how.
 *   Dispatched exactly once, as the last event.
 */
export interface VaadinRequestEventMap {
    sent: Event;
    error: Event;
    response: Event;
    end: Event;
}
/**
 * One request from the client to the server, tracked from the moment the first
 * invocation for it is queued until its delivery is settled. Delivery only: how
 * the client then processes the reply is tracked by {@link VaadinServerMessage}.
 *
 * The client announces each request as the detail of a `vaadin-request` event
 * on `window.Vaadin.Flow.clients[appId].events`, and then dispatches the
 * events of {@link VaadinRequestEventMap} on it. The request is the same object
 * across every attempt to deliver it, whether it is sent again after a
 * reconnection or because no reply arrived in time.
 *
 * The properties are read-only. Events dispatched on a request from outside
 * the client reach its listeners but change nothing in the request or the
 * client. To keep data of your own for a request, store it in a `WeakMap` keyed
 * by the request, so that it is released with the request.
 *
 * Listeners run synchronously inside the client's own work, including while it
 * queues invocations: keep them cheap and do not call back into the client from
 * them.
 *
 * Heartbeats are not covered.
 */
export declare class VaadinRequest extends TypedEventTarget<VaadinRequestEventMap> {
    constructor();
    /** The number of attempts sent so far: 0 while queued, incremented before each `sent`. */
    get attempt(): number;
    /** Why the latest failed attempt failed, set before `error`; `undefined` if none failed. */
    get failure(): VaadinRequestFailure | undefined;
    /** How the delivery settled, set before `end`; `undefined` until then. */
    get outcome(): VaadinRequestOutcome | undefined;
}
/**
 * Counts a new attempt of the request and dispatches `sent`.
 *
 * @param request - the request being sent
 */
export declare function dispatchSent(request: VaadinRequest): void;
/**
 * Records why the latest attempt of the request failed and dispatches `error`.
 *
 * @param request - the request whose attempt failed
 * @param failure - why the attempt failed
 */
export declare function dispatchError(request: VaadinRequest, failure: VaadinRequestFailure): void;
/**
 * Dispatches `response` for a reply to the request and then ends it with the
 * given outcome.
 *
 * @param request - the request that was replied to
 * @param outcome - how the reply settles the request
 */
export declare function dispatchResponse(request: VaadinRequest, outcome: 'acknowledged' | 'rejected'): void;
/**
 * Settles the request with the given outcome and dispatches `end`.
 *
 * @param request - the request to end
 * @param outcome - how the request settled
 */
export declare function dispatchRequestEnd(request: VaadinRequest, outcome: VaadinRequestOutcome): void;
