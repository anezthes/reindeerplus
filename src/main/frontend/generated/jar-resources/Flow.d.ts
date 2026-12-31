export interface FlowConfig {
    imports?: () => Promise<any>;
    /**
     * Whether Flow records the position of history entries, so that it can
     * return the browser to the entry of the active view while a back/forward
     * navigation away from it is postponed. Defaults to true. The React Router
     * integration turns it off, as React Router returns the browser itself.
     */
    trackHistory?: boolean;
}
interface AppConfig {
    productionMode: boolean;
    appId: string;
    uidl: any;
}
interface AppInitResponse {
    appConfig: AppConfig;
    pushScript?: string;
}
interface Router {
    render: (ctx: NavigationParameters, shouldUpdateHistory: boolean) => Promise<void>;
}
interface HTMLRouterContainer extends HTMLElement {
    onBeforeEnter?: (ctx: NavigationParameters, cmd: PreventAndRedirectCommands, router: Router) => void | Promise<any>;
    onBeforeLeave?: (ctx: NavigationParameters, cmd: PreventCommands, router: Router) => void | Promise<any>;
    serverConnected?: (cancel: boolean, url?: NavigationParameters) => void;
    serverPaused?: () => void;
}
interface FlowRoute {
    action: (params: NavigationParameters) => Promise<HTMLRouterContainer>;
    path: string;
}
export interface NavigationParameters {
    pathname: string;
    search?: string;
}
export interface PreventCommands {
    prevent: () => any;
    continue?: () => any;
}
export interface PreventAndRedirectCommands extends PreventCommands {
    redirect: (route: string) => any;
}
/**
 * Client API for flow UI operations.
 *
 * Creates the server-side UI lazily on the first server route and exposes it
 * to the client router as a vaadin-router style route (`action`,
 * `onBeforeEnter`, `onBeforeLeave`), which `Flow.tsx` adapts to React Router.
 */
export declare class Flow {
    config: FlowConfig;
    response?: AppInitResponse;
    pathname: string;
    container: HTMLRouterContainer;
    private isActive;
    private settleRoundTrip?;
    private baseRegex;
    private appShellTitle;
    private readonly loadedUrl;
    private navigationAnswered;
    private navigation;
    private traversal?;
    private ownTraversal?;
    private lateTraversalTo?;
    private static popstateHandler?;
    constructor(config?: FlowConfig);
    /**
     * Return a `route` object for vaadin-router in an one-element array.
     *
     * The `FlowRoute` object `path` property handles any route,
     * and the `action` returns the flow container without updating the content,
     * delaying the actual Flow server call to the `onBeforeEnter` phase.
     *
     * This is a specific API for its use with `vaadin-router`.
     */
    get serverSideRoutes(): [FlowRoute];
    loadingStarted(): void;
    loadingFinished(): void;
    private get action();
    private flowLeave;
    private flowNavigate;
    private completeNavigation;
    private onPopstate;
    private stepsBack;
    private traverseTo;
    private traverse;
    private getFlowRoutePath;
    private getPageUrl;
    private getFlowRouteQuery;
    private flowInit;
    private loadScript;
    private findNonce;
    private injectAppIdScript;
    private flowInitClient;
    private flowInitUi;
    private addConnectionIndicator;
    private offlineStubAction;
    private isFlowClientLoaded;
    private loadPage;
    private getUiClient;
    private isUiTerminated;
}
export {};
