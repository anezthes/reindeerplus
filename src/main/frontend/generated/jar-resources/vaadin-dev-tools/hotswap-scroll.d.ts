export type ScrollSnapshot = Record<string, {
    scrollTop: number;
    scrollLeft: number;
}>;
/**
 * Captures scroll positions of the window and all scrolled elements.
 * Elements are keyed by CSS selector path so they can be found after DOM rebuild.
 */
export declare function captureScrollPositions(): ScrollSnapshot;
/**
 * Captures scroll positions, sends a ui-refresh event to all Flow clients,
 * and restores scroll positions once the clients are idle.
 * Used by both the Push-based (vaadin-refresh-ui event) and WebSocket-based
 * hot-swap paths.
 */
export declare function refreshWithScrollPreservation(fullRefresh: boolean): void;
/**
 * Registers a window event listener for 'vaadin-refresh-ui' that triggers
 * a scroll-preserving UI refresh. Guards against double-registration.
 */
export declare function registerRefreshUIHandler(): void;
/**
 * Restores scroll positions after a hot-swap UI refresh or a full page reload.
 * Waits until the Flow clients are idle so that the positions are not applied
 * to a DOM that is still being replaced, and then keeps re-applying each
 * position until it sticks, as the view can keep growing for several frames
 * after the UIDL has been processed. Positions that never become reachable are
 * given up on after a timeout.
 *
 * The positions are dropped once the browser is on another page than the one
 * they were captured on, as when the view forwards elsewhere, since they do
 * not describe that page.
 *
 * @param snapshot
 *          the captured positions to restore
 * @param onSettled
 *          called once every position has been restored or dropped, or the
 *          timeout has been reached
 * @param capturedOn
 *          the page the positions were captured on, as identified by pageOf
 */
export declare function restoreScrollPositions(snapshot: ScrollSnapshot, onSettled?: () => void, capturedOn?: string): void;
/**
 * Captures scroll positions for the page load that follows a full page reload.
 * Also takes scroll restoration over from the browser: the browser restores
 * the position of a reloaded page on its own, but gives up when the content is
 * rendered after the load event, as a Flow view is. Leaving it enabled means
 * the two mechanisms race, and that the restore here only ever runs in the
 * cases where the browser has already given up.
 */
export declare function saveScrollPositionsForReload(): void;
/**
 * Restores the scroll positions stored by {@link saveScrollPositionsForReload}
 * before the page was reloaded, if any, and then hands scroll restoration back
 * as it was before the reload, so that a value the application set itself is
 * kept.
 *
 * @param triggeredByReload
 *          whether this page load is the one the reload produced. The
 *          positions describe the page that was reloaded and are discarded
 *          for any other load, such as one the developer navigated to while a
 *          restore was still running. They are also discarded when the
 *          reload itself ended up on another page, or when the snapshot is
 *          too old to have been written for this load.
 */
export declare function restoreScrollPositionsAfterReload(triggeredByReload: boolean): void;
