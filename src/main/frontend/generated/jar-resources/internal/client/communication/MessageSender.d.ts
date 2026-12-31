import type { Registry } from '../Registry';
import type { PushConnectionFactory } from './PushConnectionFactory';
import { VaadinRequest, type VaadinRequestFailure, type VaadinRequestOutcome } from './VaadinRequest';
type Payload = Record<string, unknown>;
/** The state of a resynchronization request; mirrors MessageSender.ResynchronizationState. */
export declare const ResynchronizationState: {
    readonly NOT_ACTIVE: "NOT_ACTIVE";
    readonly SEND_TO_SERVER: "SEND_TO_SERVER";
    readonly WAITING_FOR_RESPONSE: "WAITING_FOR_RESPONSE";
};
export type ResynchronizationState = (typeof ResynchronizationState)[keyof typeof ResynchronizationState];
/**
 * MessageSender is responsible for sending messages to the server.
 *
 * Internally uses {@link XhrConnection} and/or {@link PushConnection} for
 * delivering messages, depending on the application configuration.
 */
export declare class MessageSender {
    #private;
    /**
     * Creates a new instance connected to the given registry.
     *
     * @param registry - the global registry
     */
    constructor(registry: Registry, pushConnectionFactory?: PushConnectionFactory | null);
    /**
     * Re-sends the queued messages to the server as a reconnection attempt.
     *
     * @param attempt - the number of the reconnection attempt, starting from 1
     */
    resendQueuedMessages(attempt: number): void;
    sendUnloadBeacon(): void;
    /**
     * Sends any pending invocations to the server if there is no request in
     * progress and the application is running.
     */
    sendInvocationsToServer(): void;
    /**
     * Sends an asynchronous or synchronous UIDL request to the server using the
     * given URI.
     *
     * Java overloads `send` for this: the two-argument overload is `protected` and
     * the one-argument one, ported as `send`, is `public`. TypeScript cannot give
     * two overloads different visibility, so the protected one keeps this name.
     *
     * @param reqInvocations - Data containing RPC invocations and all related
     *          information.
     * @param extraJson - Parameters that are added to the payload
     */
    protected sendRequest(reqInvocations: unknown[], extraJson: Payload | null): void;
    /**
     * Sends an asynchronous or synchronous UIDL request to the server using the
     * given URI. Adds message to message queue and postpones sending if queue not
     * empty.
     *
     * @param payload - The contents of the request to send
     */
    send(payload: Payload): void;
    /**
     * Sets the status for the push connection.
     *
     * @param enabled - `true` to enable the push connection; `false` to disable
     *          the push connection.
     * @param reEnableIfNeeded - whether a disable that finds the configuration
     *          still enabling push may re-enable it; `false` on the recursive call
     */
    setPushEnabled(enabled: boolean, reEnableIfNeeded?: boolean): void;
    /**
     * Returns a human readable string representation of the method used to
     * communicate with the server.
     *
     * @returns A string representation of the current transport type
     */
    getCommunicationMethodName(): string;
    /**
     * Resynchronize the client side, i.e. reload all component hierarchy and state
     * from the server
     */
    resynchronize(): void;
    /**
     * Used internally to update what id the server expects.
     *
     * @param nextExpectedId - the new client id to set
     * @param force - true if the id must be updated, false otherwise
     */
    setClientToServerMessageId(nextExpectedId: number, force: boolean): void;
    /**
     * Modifies the resynchronize state to indicate that resynchronization is
     * desired
     *
     * @returns true if the resynchronize request still needs to be sent; false
     *          otherwise
     */
    requestResynchronize(): boolean;
    clearResynchronizationState(): void;
    getResynchronizationState(): ResynchronizationState;
    hasQueuedMessages(): boolean;
    /**
     * Announces a request for the invocations being queued, unless one is
     * already announced for them. Called when the first invocation is queued.
     */
    openRequest(): void;
    /**
     * Gets the request tracking the delivery of a payload.
     *
     * @param payload - a payload this sender has sent
     * @returns the request, or `undefined` if the payload was not sent by this sender
     */
    getRequest(payload: Payload): VaadinRequest | undefined;
    /**
     * Checks whether the client no longer waits for a reply to a sent payload.
     * That is the case once the server has confirmed it, or once the client has
     * dropped it, for example for a resynchronization. A reply to such a payload
     * arrives when an earlier copy of it was delayed in the network.
     *
     * @param payload - a payload sent over XHR
     * @returns true if the payload is no longer pending; false otherwise
     */
    isStale(payload: Payload): boolean;
    /**
     * Checks whether the active request is still waiting for a reply to the given
     * payload. That can be the case for a stale payload too: a message pushed
     * before the reply can confirm it, and a resynchronization can drop it while
     * it is in flight.
     *
     * @param payload - a payload sent over XHR
     * @returns true if a request is active, the payload was transmitted last, and
     *          no reply to it has arrived since; false otherwise
     */
    isAwaitingReply(payload: Payload): boolean;
    /**
     * Records that a reply to a payload sent over XHR has arrived. The active
     * request then no longer waits for a reply, even while the reply is still
     * being applied.
     *
     * @param payload - the payload the reply answers
     */
    replyArrived(payload: Payload): void;
    /**
     * Finds the request that a reply received over push answers, among the
     * payloads still waiting for confirmation.
     *
     * @param nextClientId - the client-to-server id the reply says the server
     *          expects next, or `undefined` if it carries none, in which case the
     *          oldest unconfirmed payload is taken
     * @returns the request, or `undefined` if no unconfirmed payload matches
     */
    findRequest(nextClientId: number | undefined): VaadinRequest | undefined;
    /**
     * Reports that an attempt to deliver a payload failed.
     *
     * @param payload - the payload whose attempt failed
     * @param failure - why the attempt failed
     */
    failAttempt(payload: Payload, failure: VaadinRequestFailure): void;
    /**
     * Reports that the attempt to deliver the message last sent over push
     * failed, if one is waiting for confirmation.
     *
     * @param failure - why the attempt failed
     */
    failPushAttempt(failure: VaadinRequestFailure): void;
    /**
     * Settles the delivery of a payload.
     *
     * @param payload - the payload whose delivery settled
     * @param outcome - how it settled
     */
    settleRequest(payload: Payload, outcome: VaadinRequestOutcome): void;
    /**
     * Gives up on the payloads sent but not yet confirmed: their requests end as
     * discarded. The payloads themselves stay queued, so the client may still
     * send them again, but that is no longer reported.
     */
    discardSentRequests(): void;
}
/**
 * Sends the `payload` to the `url` as a beacon, surviving page unload.
 *
 * @param url - the url to send the payload to
 * @param payload - the payload to send
 */
export declare function sendBeacon(url: string, payload: string): void;
export {};
