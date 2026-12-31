import { n as e } from "./chunk-DiqZc92J.js";
import { $ as t, Q as n, Z as r, _ as i, ct as a, i as o, it as s, n as c, s as l, t as u, tt as d, x as f } from "./icons-BHa5y0eM.js";
import { a as p, d as m, i as h, l as g, n as _, o as v, r as y, s as b, t as x } from "./section-panel-ui-state-BSeY5iK0.js";
import { a as S, i as C, n as w, r as T } from "./copilot-ui-state-DYy5QWda.js";
import { f as E, p as D } from "./copilot-error-handler-Ch4HvbLf.js";
import { n as O, t as k } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as A, r as j } from "./copilot-notification-DfOo3lkk.js";
import { n as M, t as N } from "./early-project-state-D-4_8bD-.js";
import { a as P, i as F, s as I, t as L } from "./copilot-development-setup-user-guide-utils-TyM1zxwf.js";
import { i as R, n as z } from "./copilot-experimental-features-CSs4_FlV.js";
import { a as B, i as V, n as H, o as U, t as W } from "./copilot-release-note-utils-BRpRbBsy.js";
//#region frontend/copilot/copilot-devtools/copilot-devtools.ts
var G, K, q, J, Y, X;
//#endregion
e((() => {
	b(), d(), h(), T(), E(), c(), I(), t(), x(), o(), M(), k(), A(), f(), R(), S(), U(), H(), v(), G = "bg-[linear-gradient(to_right,var(--amber-3),var(--amber-5),var(--amber-3),var(--amber-6))] dark:bg-[linear-gradient(to_right,var(--amber-5),var(--amber-7),var(--amber-5),var(--amber-8))]", K = "bg-[linear-gradient(to_right,var(--blue-3),var(--blue-5),var(--blue-3),var(--blue-6))] dark:bg-[linear-gradient(to_right,var(--blue-4),var(--blue-6),var(--blue-4),var(--blue-7))]", q = "bg-[linear-gradient(to_right,var(--ruby-3),var(--ruby-5),var(--ruby-3),var(--ruby-6))] dark:bg-[linear-gradient(to_right,var(--ruby-4),var(--ruby-6),var(--ruby-4),var(--ruby-7))]", J = "bg-[linear-gradient(to_right,var(--teal-3),var(--teal-5),var(--teal-3),var(--teal-6))] dark:bg-[linear-gradient(to_right,var(--teal-4),var(--teal-6),var(--teal-4),var(--teal-7))]", Y = "bg-[linear-gradient(to_right,var(--violet-3),var(--violet-5),var(--violet-3),var(--violet-6))] dark:bg-[linear-gradient(to_right,var(--violet-4),var(--violet-6),var(--violet-4),var(--violet-7))]", X = class extends y {
		constructor(...e) {
			super(...e), this._helpExpanded = !1;
		}
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), this.classList.add("flex", "flex-col");
		}
		render() {
			return a`
      <header class="flex items-center pe-2 ps-4 py-2">
        <h2 class="font-bold gap-1 me-auto my-0 text-xs uppercase">Vaadin Copilot</h2>
        <vaadin-button
          aria-label="Close"
          theme="icon tertiary"
          @click=${() => {
				this.closePopover();
			}}>
          <vaadin-icon .svg="${u.close}"></vaadin-icon>
          <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
        </vaadin-button>
      </header>
      <div class="flex flex-col gap-4 pb-4 px-4">
        ${this.renderCopilotServerWarning()} ${this.renderUserButton()} ${this.renderDevelopmentWorkflow()}
        ${this.renderWelcomeToVersion()}
        <div class="bg-gray-3 dark:bg-gray-6 flex flex-col rounded-md">
          <vaadin-button
            @click="${this.handleAppInfoClick}"
            class="border-0 h-auto justify-start py-2"
            theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.info}"></vaadin-icon>
            App Info
          </vaadin-button>
          <vaadin-button @click="${this.handleAppLogClick}" class="border-0 h-auto justify-start py-2" theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.terminal}"></vaadin-icon>
            App Log
          </vaadin-button>
          <vaadin-button
            @click="${this.handleFeaturesClick}"
            class="border-0 h-auto justify-start py-2"
            theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.listAlt}"></vaadin-icon>
            Feature Flags
          </vaadin-button>
          ${N.springSecurityEnabled ? a`
                <vaadin-button
                  @click="${this.handleImpersonateAppUserClick}"
                  class="border-0 h-auto justify-start py-2"
                  theme="tertiary">
                  <vaadin-icon slot="prefix" .svg="${u.accountCircle}"></vaadin-icon>
                  Impersonate App User
                </vaadin-button>
              ` : s}
          ${this.renderAllComponentsButton()}
        </div>
        <div class="bg-gray-3 dark:bg-gray-6 flex flex-col rounded-md">
          <vaadin-button
            @click="${this.handleFeedbackClick}"
            class="border-0 h-auto justify-start py-2"
            theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.feedback}"></vaadin-icon>
            Feedback
          </vaadin-button>
          <vaadin-button
            @click="${this.toggleHelpAndSupport}"
            class="border-0 h-auto justify-start py-2"
            theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.help}"></vaadin-icon>
            Help & Support
            <vaadin-icon
              slot="suffix"
              .svg="${this._helpExpanded ? u.keyboardArrowUp : u.keyboardArrowDown}"></vaadin-icon>
          </vaadin-button>
          ${this._helpExpanded ? this.renderHelpLinks() : s}
          <vaadin-button
            @click="${this.handleSettingsClick}"
            class="border-0 h-auto justify-start py-2"
            theme="tertiary">
            <vaadin-icon slot="prefix" .svg="${u.settings}"></vaadin-icon>
            Settings
          </vaadin-button>
        </div>
      </div>
    `;
		}
		renderUserButton() {
			let e = w.userInfo?.validLicense, t = e ? G : Y, n = e ? "text-amber-12 dark:text-amber-11" : "text-violet-12 dark:text-violet-11", r = this.getUserName() !== "Log in";
			return a`
      <vaadin-button
        id="user-button"
        @click=${this.handleUserLoginClick}
        class="animate-gradient ${t} border-0 h-auto justify-start py-2 text-start ${r ? "gap-3 px-3" : "items-start"}">
        ${r ? this.renderUserImage() : a`<vaadin-icon
              class="text-violet-12 dark:text-violet-11"
              slot="prefix"
              .svg="${u.login}"></vaadin-icon>`}
        <span class="flex flex-col">
          <span>${this.getUserName()}</span>
          <span class="font-normal ${n} text-xs">${this.getLicenseType()}</span>
        </span>
      </vaadin-button>
    `;
		}
		renderCopilotServerWarning() {
			return w.userInfo?.copilotServerReached === !1 ? a`
      <vaadin-button
        @click=${this.showCopilotServerTroubleshooting}
        class="animate-gradient ${q} border-0 h-auto items-start justify-start py-2 text-start"
        data-test-id="copilot-server-unreachable">
        <vaadin-tooltip slot="tooltip" text="Click here for troubleshooting"></vaadin-tooltip>
        <vaadin-icon class="text-ruby-12 dark:text-ruby-11" slot="prefix" .svg="${u.warning}"></vaadin-icon>
        <span class="flex flex-col">
          <span>Copilot server is unreachable</span>
          <span class="font-normal text-ruby-12 dark:text-ruby-11 text-xs">Check your proxy or firewall settings.</span>
        </span>
      </vaadin-button>
    ` : s;
		}
		showCopilotServerTroubleshooting() {
			j({
				type: n.WARNING,
				message: "Copilot server is unreachable",
				details: i(a`
        <p class="m-0">Copilot could not connect to the Copilot server.</p>
        <p class="mb-0 mt-2">To troubleshoot:</p>
        <ol class="mb-0 mt-1 ps-4">
          <li>Verify that this machine can reach the Copilot server and complete its TLS handshake:</li>
          <li class="list-none mt-1">
            <code
              class="bg-gray-3 dark:bg-gray-6 box-border inline-block pe-8 ps-3 py-1.75 relative rounded-md text-xs w-full"
              ><copilot-copy></copilot-copy>curl -Iv https://copilot.vaadin.com</code
            >
          </li>
          <li>Check that your firewall or network policy allows access to <code>copilot.vaadin.com</code>.</li>
          <li>If you use a proxy, verify its settings and that it trusts the server's SSL certificate.</li>
        </ol>
      `),
				delay: 3e4
			});
		}
		renderWelcomeToVersion() {
			let e = W();
			return e === null ? s : a`
      <div class="flex relative">
        <vaadin-button
          id="release-note-btn"
          data-test-id="release-note-btn"
          class="${V() ? `animate-gradient ${K}` : ""} border-0 h-auto items-start justify-start px-3 py-2 text-start w-full"
          @click="${(t) => {
				window.open(e.url, "_blank");
			}}">
          <vaadin-icon class="text-blue-11" slot="prefix" .svg="${u.info}"></vaadin-icon>
          <span class="flex flex-col">
            <span>Welcome to Vaadin ${e.vaadinVersion}</span>
            <span class="font-normal text-blue-11 text-xs">See what's new</span>
          </span>
        </vaadin-button>
        <vaadin-button
          class="absolute end-0 top-0"
          aria-label="Dismiss release notes"
          id="dismiss-release-note-item"
          theme="icon tertiary"
          @click="${(e) => {
				e.stopPropagation(), O.setMostRecentReleaseNoteDismissed(!0);
			}}"
          ><vaadin-icon .svg="${u.close}"></vaadin-icon>
          <vaadin-tooltip slot="tooltip" text="Dismiss"></vaadin-tooltip>
        </vaadin-button>
      </div>
    `;
		}
		renderUserImage() {
			return w.userInfo?.portraitUrl ? a`<img
        alt="${this.getUserName()}"
        class="rounded-full size-8 object-cover"
        slot="prefix"
        src="https://vaadin.com${w.userInfo.portraitUrl}" />` : s;
		}
		renderDevelopmentWorkflow() {
			let e = F(), t = P(), n = this.getDevelopmentWorkflowConfig(e, t), r = n?.bgClass ?? "", i = n?.colorClass ?? "", o = this.resolveIcon(n), s = n?.rotateIcon ? `rotate-180 ${i}` : i, c = this.resolveTitle(n), l = n?.displayMessage ?? "";
			return a`
      <vaadin-button
        data-test-id="development-workflow-btn"
        @click="${this.handleDevelopmentWorkflowClick}"
        class="animation-delay-4000 animate-gradient ${r} border-0 h-auto items-start justify-start py-2 text-start">
        <vaadin-icon class="${s}" slot="prefix" .svg="${o}"></vaadin-icon>
        <span class="flex flex-col">
          <span>${c}</span>
          <span class="font-normal text-xs ${i}">${l}</span>
        </span>
      </vaadin-button>
    `;
		}
		renderAllComponentsButton() {
			return w.userInfo?.copilotExperimentalFeatureFlag && O.isExperimentalFeatureEnabled(z) ? a`
        <vaadin-button
          ?disabled=${this.isAllComponentsOpening() || B.error}
          @click="${this.handleAllComponentsClick}"
          class="border-0 h-auto justify-start py-2"
          theme="tertiary">
          <vaadin-icon
            class="${this.getAllComponentsIconClass()}"
            slot="prefix"
            .svg="${this.getAllComponentsIcon()}"></vaadin-icon>
          ${this.getAllComponentsLabel()}
          <vaadin-icon slot="suffix" .svg="${u.experiment}"></vaadin-icon>
          ${B.allComponentsViewExists && !B.error ? s : a`<vaadin-tooltip slot="tooltip" text="${this.getAllComponentsTooltip()}"></vaadin-tooltip>`}
        </vaadin-button>
      ` : s;
		}
		getDevelopmentWorkflowConfig(e, t) {
			let n = {
				bgClass: J,
				colorClass: "text-teal-11"
			};
			if (e === "warning" && t === "warning") return {
				...n,
				icon: u.wbIncandescent,
				rotateIcon: !0,
				title: "IDE plugin & Hotswap recommended",
				combinedTitle: !0,
				displayMessage: "Enable both for optimal development workflow"
			};
			if (e === "warning") return {
				...n,
				icon: u.wbIncandescent,
				rotateIcon: !0,
				title: "Hotswap recommended",
				displayMessage: "Applies changes without restarting"
			};
			if (t === "warning") return {
				...n,
				icon: u.code,
				getIcon: !0,
				title: "IDE plugin recommended",
				getTitle: !0,
				displayMessage: "Simplifies Hotswap setup & config"
			};
			if (e === "error") return {
				bgClass: q,
				colorClass: "text-ruby-11",
				icon: u.error,
				title: "Hotswap partially enabled",
				displayMessage: "View details"
			};
		}
		resolveIcon(e) {
			return e ? e.getIcon ? this.getIdeIcon() : e.icon : u.bolt;
		}
		resolveTitle(e) {
			return e ? e.combinedTitle ? this.getCombinedTitle() : e.getTitle ? this.getIdePluginName() : e.title : "Development Workflow";
		}
		getUserName() {
			return [w.userInfo?.firstName, w.userInfo?.lastName].filter(Boolean).join(" ") || "Log in";
		}
		getLicenseType() {
			return w.userInfo?.validLicense ? "" : "Unlock all Copilot features, including AI";
		}
		getIdeIcon() {
			switch (w.idePluginState?.ide) {
				case "intellij": return u.intelliJ;
				case "vscode": return u.vsCode;
				case "eclipse": return u.eclipse;
				default: return u.code;
			}
		}
		getIdePluginName() {
			switch (w.idePluginState?.ide) {
				case "intellij": return "Vaadin plugin for IntelliJ";
				case "vscode": return "Vaadin extension for VS Code";
				case "eclipse": return "Vaadin plugin for Eclipse";
				default: return "IDE plugin";
			}
		}
		getCombinedTitle() {
			switch (w.idePluginState?.ide) {
				case "intellij": return "IntelliJ plugin & Hotswap recommended";
				case "vscode": return "VS Code extension & Hotswap recommended";
				case "eclipse": return "Eclipse plugin & Hotswap recommended";
				default: return "IDE plugin & Hotswap recommended";
			}
		}
		closePopover() {
			let e = this.closest("vaadin-popover");
			e && (e.opened = !1);
		}
		handleUserLoginClick() {
			if (w.userInfo?.validLicense) {
				window.open("https://vaadin.com/myaccount", "_blank", "noopener");
				return;
			}
			D(), this.closePopover();
		}
		handleDevelopmentWorkflowClick() {
			l("use-development-setup"), _.openPanel(L), this.closePopover();
		}
		handleAppInfoClick() {
			_.openPanel(r.INFO), this.closePopover();
		}
		handleAppLogClick() {
			_.openPanel(r.LOG), this.closePopover();
		}
		handleAllComponentsClick() {
			C.emit("open-all-components", {});
		}
		isAllComponentsOpening() {
			return [
				"creating",
				"waiting-for-route",
				"navigating"
			].includes(B.status);
		}
		getAllComponentsIconClass() {
			return B.error ? "text-ruby-11" : this.isAllComponentsOpening() ? "animate-spin" : "";
		}
		getAllComponentsIcon() {
			return B.error ? u.error : this.isAllComponentsOpening() ? u.progressActivity : u.terminal;
		}
		getAllComponentsTooltip() {
			if (B.error) return B.errorMessage;
			switch (B.status) {
				case "creating": return "Creating the component gallery…";
				case "waiting-for-route": return "Waiting for the generated gallery route…";
				case "navigating": return "Opening the component gallery…";
				case "restart-required": return "The gallery was created. Restart the server before opening it.";
				case "timed-out": return "The gallery route is not available yet. Restart the server and try again.";
				default: return "Generate and open a gallery of all components in this application.";
			}
		}
		getAllComponentsLabel() {
			if (B.allComponentsViewExists) return "Open Component Gallery";
			switch (B.status) {
				case "creating": return "Creating Component Gallery…";
				case "waiting-for-route": return "Waiting for Component Gallery…";
				case "navigating": return "Opening Component Gallery…";
				case "restart-required": return "Restart to Open Component Gallery";
				case "timed-out": return "Component Gallery Unavailable";
				default: return "Create Component Gallery";
			}
		}
		handleFeaturesClick() {
			_.openPanel(r.FEATURES), this.closePopover();
		}
		handleImpersonateAppUserClick() {
			_.openPanel(r.IMPERSONATOR), this.closePopover();
		}
		handleSettingsClick() {
			_.openPanel(r.SETTINGS), this.closePopover();
		}
		handleFeedbackClick() {
			_.openPanel(r.FEEDBACK), this.closePopover();
		}
		toggleHelpAndSupport() {
			this._helpExpanded = !this._helpExpanded;
		}
		renderHelpLinks() {
			return a`
      <div class="flex flex-col ps-4">
        ${[
				{
					label: "Forum",
					icon: "forum",
					url: "https://vaadin.com/forum"
				},
				{
					label: "Docs",
					icon: "article",
					url: "https://vaadin.com/docs/latest/tools/copilot"
				},
				{
					label: "GitHub Issues",
					icon: "github",
					url: "https://github.com/vaadin/copilot/issues"
				}
			].map(({ label: e, icon: t, url: n }) => a`
            <vaadin-button
              @click="${() => window.open(n, "_blank", "noopener")}"
              class="border-0 h-auto justify-start py-2"
              theme="tertiary">
              <vaadin-icon slot="prefix" .svg="${u[t]}"></vaadin-icon>
              ${e}
            </vaadin-button>
          `)}
      </div>
    `;
		}
	}, p([g()], X.prototype, "_helpExpanded", void 0), X = p([m("copilot-devtools")], X);
}))();
