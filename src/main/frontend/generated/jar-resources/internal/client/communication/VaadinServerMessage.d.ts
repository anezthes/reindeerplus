import { TypedEventTarget } from '../TypedEventTarget';
import type { VaadinRequest } from './VaadinRequest';
/**
 * How the client handled a {@link VaadinServerMessage}.
 *
 * - `applied`: the client handled the message.
 * - `discarded`: the client dropped the message without handling it: it could
 *   not be parsed, it repeated a message already handled, it was dropped while
 *   waiting for an earlier message, or the application had stopped. A reply to
 *   a request the client no longer waits for is also discarded, such as a late
 *   reply to a copy of a request the server has already confirmed.
 * - `failed`: handling the message threw an error, so it may be applied only
 *   in part.
 */
export type VaadinServerMessageOutcome = 'applied' | 'discarded' | 'failed';
/**
 * The events a {@link VaadinServerMessage} dispatches, by type.
 *
 * - `parsed`: the message was parsed and identified;
 *   {@link VaadinServerMessage.request} tells which request it replies to.
 * - `start`: the client starts handling the message, in order and when no
 *   other work holds handling back, before it loads the dependencies the
 *   message brings. A message that forces a page reload while a resync request
 *   is pending starts right away instead, just before the reload.
 * - `end`: {@link VaadinServerMessage.outcome} says how the message was
 *   handled. Dispatched exactly once, as the last event, unless the client
 *   never gets to handle the message. That happens to a message waiting for an
 *   eager dependency that never loads, and to one waiting for an earlier
 *   message that never arrives once nothing forces it through: the timeout
 *   that does is cancelled when other work stops holding handling back, and
 *   only a later message from the server starts it again.
 */
export interface VaadinServerMessageEventMap {
    parsed: Event;
    start: Event;
    end: Event;
}
/**
 * One message from the server, tracked from the moment its raw data arrives
 * until the client has handled it. It covers both replies to a
 * {@link VaadinRequest} and messages the server pushes on its own.
 *
 * The client announces each message as the detail of a `vaadin-server-message`
 * event on `window.Vaadin.Flow.clients[appId].events`, before parsing it, and
 * then dispatches the events of {@link VaadinServerMessageEventMap} on it.
 *
 * The properties are read-only. Events dispatched on a message from outside
 * the client reach its listeners but change nothing in the message or the
 * client. To keep data of your own for a message, store it in a `WeakMap` keyed
 * by the message, so that it is released with the message.
 *
 * Listeners run synchronously inside the client's own work: keep them cheap
 * and do not call back into the client from them.
 */
export declare class VaadinServerMessage extends TypedEventTarget<VaadinServerMessageEventMap> {
    constructor();
    /**
     * The request this message replies to, set before `parsed`. `undefined` if
     * the server sent the message on its own, or if it repeats a reply to a
     * request the client no longer knows. Also `undefined` for a reply the client
     * discards without parsing it, such as a late reply to a request the client
     * no longer waits for.
     */
    get request(): VaadinRequest | undefined;
    /** How the message was handled, set before `end`; `undefined` until then. */
    get outcome(): VaadinServerMessageOutcome | undefined;
}
/**
 * Records the request the message replies to and dispatches `parsed`.
 *
 * @param message - the parsed message
 * @param request - the request the message replies to, or `undefined` if none
 */
export declare function dispatchParsed(message: VaadinServerMessage, request: VaadinRequest | undefined): void;
/**
 * Dispatches `start` as the client starts handling the message.
 *
 * @param message - the message being handled
 */
export declare function dispatchStart(message: VaadinServerMessage): void;
/**
 * Settles the message with the given outcome and dispatches `end`.
 *
 * @param message - the message to end
 * @param outcome - how the message was handled
 */
export declare function dispatchMessageEnd(message: VaadinServerMessage, outcome: VaadinServerMessageOutcome): void;
