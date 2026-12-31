import { n as e } from "./chunk-DiqZc92J.js";
import { $ as t, I as n, L as r, Q as i, Z as a, ct as o, i as s, it as c, n as l, s as u, t as d, tt as ee } from "./icons-BHa5y0eM.js";
import { f as te, h as f } from "./consts-BsP-JCic.js";
import { i as p, r as m } from "./copilot-runtime-overrides-4LYVbQOv.js";
import { a as h, d as g, l as _, n as ne, o as v, s as re, t as y } from "./section-panel-ui-state-BSeY5iK0.js";
import { a as b, i as x, n as S, r as ie } from "./copilot-ui-state-DYy5QWda.js";
import { t as ae } from "./directive-CZ105jp5.js";
import { a as oe, h as se, m as C, o as w } from "./copilot-error-handler-Ch4HvbLf.js";
import { n as T, t as E } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as D, r as O } from "./copilot-notification-DfOo3lkk.js";
import { a as k, i as A } from "./copilot-shortcuts-CT9zYGHX.js";
import { n as j, t as M } from "./base-panel-ClGCPRPN.js";
import { i as N, r as P } from "./copilot-experimental-features-CSs4_FlV.js";
import { n as F, r as I, t as L } from "./lit-renderer-CDtIy7Od.js";
//#region frontend/copilot/shared/optimistic-editing-tracking.ts
function R(e, t) {
	u("use-optimistic-editing", {
		action: e,
		saveMode: T.getOptimisticSaveMode(),
		autoSaveDuration: T.getOptimisticAutoSaveDuration(),
		statusButtons: T.getOptimisticStatusButtons(),
		...t
	});
}
var z = e((() => {
	E(), s();
})), B, V, H = e((() => {
	I(), F(), B = class extends L {
		addRenderer() {
			this.element.renderer = (e, t) => {
				this.renderRenderer(e, t);
			};
		}
		runRenderer() {
			this.element.requestContentUpdate();
		}
		removeRenderer() {
			this.element.renderer = null;
		}
	}, V = ae(B);
})), U = e((() => {
	H();
})), W, G = e((() => {
	if (b(), W = window.Vaadin.copilot.tree, !W) throw Error("Tried to access copilot tree before it was initialized.");
})), K, q, ce = e((() => {
	K = [
		{
			dismissId: "connection-lost",
			title: "Connection lost",
			description: "Shown when Copilot loses its frontend connection."
		},
		{
			dismissId: "copilot-ide-plugin-missing",
			title: "IDE plugin recommendation",
			description: "Shown when additional IDE integration features are available but the IDE plugin is not active."
		},
		{
			dismissId: "devmode",
			title: "Development mode reminder",
			description: "Shown when the app is running in development mode."
		},
		{
			dismissId: "java-modification-no-hotswap",
			title: "Java hotswap recommendation",
			description: "Shown when Java source changes are made without hotswap support."
		},
		{
			dismissId: "react_route_component_is_class",
			title: "React class component limitation",
			description: "Shown when a route uses a class component and Copilot functionality is reduced."
		},
		{
			dismissId: "variable-renamed",
			title: "Variable renamed",
			description: "Shown when Copilot renames a generated Java variable."
		},
		{
			dismissId: "view-deleted-restart-required",
			title: "Route view deleted",
			description: "Shown when a deleted route requires a restart to fully apply."
		}
	], q = K.slice().sort((e, t) => e.title.localeCompare(t.title));
}));
//#endregion
//#region frontend/copilot/copilot-devtools/copilot-settings-panel.ts
function J() {
	return Y.filter(({ tab: e }) => e !== "optimistic-update" || P.enabled());
}
var Y, X, Z, Q, $;
//#endregion
e((() => {
	re(), z(), ee(), l(), t(), C(), U(), A(), G(), ce(), E(), N(), ie(), j(), n(), f(), w(), D(), p(), b(), y(), v(), Y = [
		{
			tab: "general",
			label: "General"
		},
		{
			tab: "shortcuts",
			label: "Shortcuts"
		},
		{
			tab: "ai",
			label: "AI"
		},
		{
			tab: "notifications",
			label: "Notifications"
		},
		{
			tab: "optimistic-update",
			label: "Optimistic Update"
		}
	], Q = class extends M {
		constructor(...e) {
			super(...e), this.selectedTab = "general", this.activationShortcutEnabled = T.isActivationShortcut(), this.aiUsage = T.isAIUsageAllowed(), this.sendErrorReportsAllowed = T.isSendErrorReportsAllowed(), this.hideCopilotRequestOngoing = !1, this.hideCopilotDialogVisible = !1, this.sizeItems = [{
				label: "Default",
				value: "default"
			}, {
				label: "Compact",
				value: "compact"
			}], this.themeItems = [
				{
					label: "System",
					value: "system"
				},
				{
					label: "Light",
					value: "light"
				},
				{
					label: "Dark",
					value: "dark"
				}
			], this.toolbarExpandModeItems = [
				{
					label: "Proximity",
					value: "proximity",
					description: "The toolbar expands and becomes fully visible as the mouse pointer approaches it."
				},
				{
					label: "Click",
					value: "click",
					description: "The toolbar expands and becomes fully visible when Play mode is clicked."
				},
				{
					label: "Hover",
					value: "hover",
					description: "The toolbar expands and becomes fully visible when the mouse hovers over it."
				},
				{
					label: "Always expanded",
					value: "always",
					description: "The toolbar remains fully visible at all times and never collapses or becomes translucent."
				},
				{
					label: "Disabled",
					value: "never",
					description: "Only Play mode is visible. Changing Copilot mode is not available, and keyboard shortcuts are disabled."
				}
			], this.badgePositionItems = [{
				label: "Smart",
				value: "smart",
				description: "Automatically finds the best position by avoiding overlaps with nearby elements."
			}, {
				label: "Static",
				value: "static",
				description: "Keeps the badge in a predefined position regardless of surrounding elements."
			}], this.optimisticStatusButtonsItems = [{
				label: "Show all",
				value: "show"
			}, {
				label: "Hide all",
				value: "hide"
			}], this.optimisticSaveModeItems = [{
				label: "Auto",
				value: "auto"
			}, {
				label: "Manual",
				value: "manual"
			}], this.optimisticAutoSaveDurationItems = [
				{
					label: "3 seconds",
					value: "3"
				},
				{
					label: "5 seconds",
					value: "5"
				},
				{
					label: "10 seconds",
					value: "10"
				},
				{
					label: "15 seconds",
					value: "15"
				},
				{
					label: "30 seconds",
					value: "30"
				},
				{
					label: "1 minute",
					value: "60"
				}
			], this.aiUsageItems = [
				{
					label: "Ask each time",
					value: "ask"
				},
				{
					label: "Allow",
					value: "yes"
				},
				{
					label: "Deny",
					value: "no"
				}
			], this.aiProviderItems = [{
				label: "Any region",
				value: "ANY"
			}, {
				label: "EU only",
				value: "EU_ONLY"
			}], this.toggleActivationShortcut = () => {
				this.trackPanelEvent("use-settings", {
					source: "activationShortcut",
					selected: !this.activationShortcutEnabled,
					previous: this.activationShortcutEnabled
				}), this.activationShortcutEnabled = !this.activationShortcutEnabled, T.setActivationShortcut(this.activationShortcutEnabled);
			}, this.toggleSendErrorReports = () => {
				this.trackPanelEvent("use-settings", {
					source: "sendErrorReports",
					selected: !this.sendErrorReportsAllowed,
					previous: this.sendErrorReportsAllowed
				}), this.sendErrorReportsAllowed = !this.sendErrorReportsAllowed, T.setSendErrorReportsAllowed(this.sendErrorReportsAllowed);
			}, this.resetWalkthroughs = () => {
				this.trackPanelEvent("use-settings", {
					source: "resetWalkthroughs",
					clearedCount: T.getSeenWalkthroughIds().length
				}), x.emit("walkthroughs-reset", {}), m.clearPendingWalkthrough(), T.setSeenWalkthroughIds([]), O({
					type: i.INFORMATION,
					message: "Walkthrough history reset. Walkthroughs can now appear again."
				});
			};
		}
		connectedCallback() {
			super.connectedCallback(), this.classList.add("flex", "flex-col", "h-full"), Z = this, X &&= (this.selectTab(X), void 0);
		}
		disconnectedCallback() {
			super.disconnectedCallback(), Z === this && (Z = void 0);
		}
		selectTab(e) {
			this.selectedTab = e;
		}
		updated(e) {
			super.updated(e);
		}
		renderKbd(e) {
			return se(e.replace(/<kbd([^>]*)class="([^"]*)"/, "<kbd$1class=\"$2 font-sans ms-auto\"").replace(/<kbd(?![^>]*class=)/, "<kbd class=\"font-sans ms-auto\""));
		}
		render() {
			let e = J(), t = e.some(({ tab: e }) => e === this.selectedTab) ? this.selectedTab : "general";
			return o`
      <vaadin-tabs .selected=${e.findIndex(({ tab: e }) => e === t)}>
        ${e.map(({ tab: e, label: t }) => o`<vaadin-tab @click=${() => this.selectedTab = e}>${t}</vaadin-tab>`)}
      </vaadin-tabs>
      ${t === "general" ? this.renderGeneralTab() : c}
      ${t === "shortcuts" ? this.renderShortcutsTab() : c}
      ${t === "ai" ? this.renderAiTab() : c}
      ${t === "notifications" ? this.renderNotificationTab() : c}
      ${t === "optimistic-update" ? this.renderOptimisticUpdateTab() : c}
    `;
		}
		renderGeneralTab() {
			let e = T.getSelectedSize(), t = T.getSelectedTheme(), n = T.getToolbarExpandMode(), r = T.getBadgePositionMode();
			return o`
      <div class="border-dashed flex flex-col flex-grow divide-y pb-4 pt-0.5 px-4" part="general-tab-container">
        <div class="flex gap-2 items-start justify-between py-2">
          <label class="py-1.5" id="size">Size</label>
          <vaadin-select
            accessible-name-ref="size"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .items="${this.sizeItems}"
            .value="${e}"
            @change="${(t) => {
				let n = t.target.value;
				this.trackPanelEvent("use-settings", {
					source: "size",
					selected: n,
					previous: e
				}), T.setSelectedSize(n);
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 items-start justify-between py-2">
          <label class="py-1.5" id="theme">Theme</label>
          <vaadin-select
            accessible-name-ref="theme"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .items="${this.themeItems}"
            .value="${t}"
            @change="${(e) => {
				let n = e.target.value;
				this.trackPanelEvent("use-settings", {
					source: "theme",
					selected: n,
					previous: t
				}), T.setSelectedTheme(n);
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 items-start justify-between py-2">
          <div class="flex flex-col py-1.5">
            <label id="toolbar-button-expand-mode">Toolbar behavior</label>
            <span class="text-secondary text-xs">How it appears & expands</span>
          </div>
          <vaadin-select
            accessible-name-ref="toolbar-expand-mode"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .value="${n}"
            ${V(() => o`
                <vaadin-list-box class="max-w-xs">
                  ${this.toolbarExpandModeItems.map((e) => o`
                      <vaadin-item class="items-start" label="${e.label}" value="${e.value}">
                        <span class="flex flex-col gap-0.5">
                          <span>${e.label}</span>
                          <span class="text-secondary text-xs">${e.description}</span>
                        </span>
                      </vaadin-item>
                    `)}
                </vaadin-list-box>
              `)}
            @change="${(e) => {
				let t = e.target.value;
				this.trackPanelEvent("use-settings", {
					source: "toolbarExpandMode",
					selected: t,
					previous: T.getToolbarExpandMode()
				}), T.setToolbarExpandMode(t);
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 items-start justify-between py-2">
          <div class="flex flex-col py-1.5">
            <label id="toolbar-button-expand-mode">Badge positioning</label>
            <span class="text-secondary text-xs">How it is placed</span>
          </div>
          <vaadin-select
            accessible-name-ref="badge-position-mode"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .value="${r}"
            ${V(() => o`
                <vaadin-list-box class="max-w-xs">
                  ${this.badgePositionItems.map((e) => o`
                      <vaadin-item class="items-start" label="${e.label}" value="${e.value}">
                        <span class="flex flex-col gap-0.5">
                          <span>${e.label}</span>
                          <span class="text-secondary text-xs">${e.description}</span>
                        </span>
                      </vaadin-item>
                    `)}
                </vaadin-list-box>
              `)}
            @change="${(e) => {
				let t = e.target.value;
				this.trackPanelEvent("use-settings", {
					source: "badgePosition",
					selected: t,
					previous: T.getBadgePositionMode()
				}), T.setBadgePositionMode(t);
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 justify-between mb-4 py-3.5">
          <div class="flex flex-col">
            <label id="error-reports-label">Send error reports</label>
            <span id="error-reports-desc" class="text-secondary text-xs">Helps us improve the user experience</span>
          </div>
          <button
            aria-checked="${this.sendErrorReportsAllowed}"
            aria-labelledby="error-reports-label"
            aria-describedby="error-reports-desc"
            class="my-px"
            role="switch"
            type="button"
            @click=${() => this.toggleSendErrorReports()}>
            <span></span>
          </button>
        </div>
        <div class="flex gap-2 items-center justify-between py-2">
          <div class="flex flex-col">
            <span>Walkthroughs</span>
            <span class="text-secondary text-xs">Show completed and dismissed walkthroughs again</span>
          </div>
          <vaadin-button
            data-test-id="reset-walkthroughs-btn"
            theme="small"
            ?disabled=${T.getSeenWalkthroughIds().length === 0 && !m.getPendingWalkthrough()}
            @click=${this.resetWalkthroughs}>
            Reset walkthroughs
          </vaadin-button>
        </div>
        <vaadin-button
          data-test-id="hide-copilot-btn"
          @click="${this.handleHideCopilotButtonClick}"
          class="justify-start mt-auto self-start">
          <vaadin-icon slot="prefix" .svg="${d.close}"></vaadin-icon>
          Hide Copilot until server restart
        </vaadin-button>
      </div>

      <vaadin-confirm-dialog
        id="hideCopilotDialog"
        header="Temporarily Hide Copilot"
        .confirmText=${this.hideCopilotRequestOngoing ? "Hiding…" : "Continue"}
        cancel-text="Cancel"
        cancel-button-visible
        confirm-theme="primary"
        .confirmDisabled=${this.hideCopilotRequestOngoing}
        .cancelDisabled=${this.hideCopilotRequestOngoing}
        .noCloseOnEsc=${this.hideCopilotRequestOngoing}
        .opened="${this.hideCopilotDialogVisible}"
        .noCloseOnOutsideClick=${this.hideCopilotRequestOngoing}
        @cancel=${() => {
				this.hideCopilotDialogVisible = !1;
			}}
        @confirm=${this.onDisableConfirm}>
        This will hide the Copilot until the server restarts. The page will reload to apply the change. Do you want to
        continue?
        ${this.hideCopilotRequestOngoing ? o`
              <div style="display:flex; align-items:center; gap:var(--lumo-space-s); margin-top:var(--lumo-space-m);">
                <vaadin-progress-indicator indeterminate></vaadin-progress-indicator>
                <span>Hiding…</span>
              </div>
            ` : null}
      </vaadin-confirm-dialog>
    `;
		}
		renderShortcutsTab() {
			let e = W.hasFlowComponents();
			return o`<div class="flex flex-col gap-4 pb-2 pt-4 px-4 ">
      <div class="flex justify-between">
        <div class="flex flex-col">
          <label id="enable-shortcuts-label">Enable keyboard shortcut</label>
          <span id="enable-shortcuts-desc" class="text-secondary text-xs"
            >Switch anytime to Play mode with ${this.renderKbd(k.toggleCopilot)}</span
          >
        </div>
        <button
          aria-checked="${this.activationShortcutEnabled}"
          aria-labelledby="enable-shortcuts-label"
          aria-describedby="enable-shortcuts-desc"
          class="my-px"
          role="switch"
          type="button"
          @click=${() => this.toggleActivationShortcut()}>
          <span></span>
        </button>
      </div>
      <div class="flex flex-col gap-1">
        <h3 class="font-semibold my-0 text-sm">Global</h3>
        <ul class="border-dashed divide-y flex flex-col list-none m-0 p-0">
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.vaadin}"></vaadin-icon>
            <span>Switch Play Mode / Last Mode</span>
            ${this.renderKbd(k.toggleCopilot)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.undo}"></vaadin-icon>
            <span>Undo</span>
            ${this.renderKbd(k.undo)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.redo}"></vaadin-icon>
            <span>Redo</span>
            ${this.renderKbd(k.redo)}
          </li>
        </ul>
      </div>
      <div class="flex flex-col gap-1">
        <h3 class="font-semibold my-0 text-sm">Component Selection</h3>
        <ul class="border-dashed divide-y flex flex-col list-none m-0 p-0">
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.libraryAddCheck}"></vaadin-icon>
            <span>Multi selection</span>
            ${this.renderKbd(k.multiSelection)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.subdirectoryArrowRight}"></vaadin-icon>
            <span>Deep select</span>
            ${this.renderKbd(k.pierceModifier)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.sparkles}"></vaadin-icon>
            <span>Open AI prompt</span>
            ${this.renderKbd(k.openAiPopover)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.code}"></vaadin-icon>
            <span>Go to source</span>
            ${this.renderKbd(k.goToSource)}
          </li>
          ${e ? o`<li class="flex gap-2 py-2">
                <vaadin-icon .svg="${d.code}"></vaadin-icon>
                <span>Go to attach source</span>
                ${this.renderKbd(k.goToAttachSource)}
              </li>` : c}
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.contentCopy}"></vaadin-icon>
            <span>Copy</span>
            ${this.renderKbd(k.copy)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.contentPaste}"></vaadin-icon>
            <span>Paste</span>
            ${this.renderKbd(k.paste)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.fileCopy}"></vaadin-icon>
            <span>Duplicate</span>
            ${this.renderKbd(k.duplicate)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.turnLeft}"></vaadin-icon>
            <span>Select parent</span>
            ${this.renderKbd(k.selectParent)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.north}"></vaadin-icon>
            <span>Select previous sibling</span>
            ${this.renderKbd(k.selectPreviousSibling)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.south}"></vaadin-icon>
            <span>Select first child / next sibling</span>
            ${this.renderKbd(k.selectNextSibling)}
          </li>
          <li class="flex gap-2 py-2">
            <vaadin-icon .svg="${d.delete}"></vaadin-icon>
            <span>Delete</span>
            ${this.renderKbd(k.delete)}
          </li>
        </ul>
      </div>
    </div>`;
		}
		renderAiTab() {
			let e = S.userInfo?.copilotProjectCannotLeaveLocalhost ?? !1, t = e ? "no" : this.aiUsage, n = S.userInfo?.copilotProjectCannotLeaveEU ? "EU_ONLY" : "ANY";
			return o`<div class="border-dashed flex flex-col divide-y px-4 py-0.5">
      <div class="flex gap-2 items-start justify-between py-2">
        <div class="flex flex-col py-1.5">
          <label id="ai-usage">AI usage</label>
          <span class="text-secondary text-xs">All AI features are clearly labelled </span>
          ${e ? o`<span class="text-secondary text-xs"
                >Restricted for your account. Ask your Vaadin account manager to change it.</span
              >` : c}
        </div>
        <vaadin-select
          accessible-name-ref="ai-usage"
          class="flex-shrink-0"
          theme="auto-width no-border"
          .items="${this.aiUsageItems}"
          .value="${t}"
          ?disabled="${e}"
          @value-changed="${(n) => {
				e || (n.detail.value !== t && this.trackPanelEvent("use-settings", {
					source: "aiUsage",
					selected: n.detail.value,
					previous: t
				}), this.aiUsage = n.detail.value, T.setAIUsageAllowed(n.detail.value));
			}}"></vaadin-select>
      </div>
      <div class="flex gap-2 items-start justify-between py-2">
        <div class="flex flex-col py-1.5">
          <label id="ai-provider">AI provider</label>
          <span class="text-secondary text-xs">Restricted at account level, contact Vaadin to modify it.</span>
        </div>
        <vaadin-select
          accessible-name-ref="ai-provider"
          class="flex-shrink-0"
          theme="auto-width no-border"
          .items="${this.aiProviderItems}"
          .value="${n}"
          disabled></vaadin-select>
      </div>
    </div>`;
		}
		renderOptimisticUpdateTab() {
			let e = T.getOptimisticAutoSaveDuration(), t = T.getOptimisticSaveMode();
			return o`
      <div class="border-dashed flex flex-col divide-y px-4 py-0.5">
        <div class="flex gap-2 items-start justify-between py-2" data-test-id="optimistic-save-mode-setting">
          <div class="flex flex-col py-1.5">
            <label id="optimistic-save-mode">Save mode</label>
            <span class="text-secondary text-xs">Save changes automatically or with a Submit button</span>
          </div>
          <vaadin-select
            accessible-name-ref="optimistic-save-mode"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .items="${this.optimisticSaveModeItems}"
            .value="${t}"
            @change="${(e) => {
				let t = e.target.value;
				this.trackPanelEvent("use-settings", {
					source: "optimisticSaveMode",
					selected: t,
					previous: T.getOptimisticSaveMode()
				});
				let n = T.getOptimisticSaveMode();
				T.setOptimisticSaveMode(t), R("change-setting", {
					setting: "saveMode",
					selected: t,
					previous: n
				});
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 items-start justify-between py-2" data-test-id="optimistic-auto-save-duration-setting">
          <div class="flex flex-col py-1.5">
            <label id="optimistic-auto-save-duration">Auto-save delay</label>
            <span class="text-secondary text-xs">Time before optimistic changes are saved</span>
          </div>
          <vaadin-select
            accessible-name-ref="optimistic-auto-save-duration"
            class="flex-shrink-0"
            theme="auto-width no-border"
            ?disabled=${t === "manual"}
            .items="${this.optimisticAutoSaveDurationItems}"
            .value="${String(e)}"
            @change="${(e) => {
				let t = Number(e.target.value);
				this.trackPanelEvent("use-settings", {
					source: "optimisticAutoSaveDuration",
					selected: t,
					previous: T.getOptimisticAutoSaveDuration()
				});
				let n = T.getOptimisticAutoSaveDuration();
				T.setOptimisticAutoSaveDuration(t), R("change-setting", {
					setting: "autoSaveDuration",
					selected: t,
					previous: n
				});
			}}"></vaadin-select>
        </div>
        <div class="flex gap-2 items-start justify-between py-2" data-test-id="optimistic-status-buttons-setting">
          <div class="flex flex-col py-1.5">
            <label id="optimistic-status-buttons">Status bar buttons</label>
            <span class="text-secondary text-xs">Discard, pending changes, source changes and settings buttons</span>
          </div>
          <vaadin-select
            accessible-name-ref="optimistic-status-buttons"
            class="flex-shrink-0"
            theme="auto-width no-border"
            .items="${this.optimisticStatusButtonsItems}"
            .value="${T.getOptimisticStatusButtons()}"
            @change="${(e) => {
				let t = e.target.value;
				this.trackPanelEvent("use-settings", {
					source: "optimisticStatusButtons",
					selected: t,
					previous: T.getOptimisticStatusButtons()
				});
				let n = T.getOptimisticStatusButtons();
				T.setOptimisticStatusButtons(t), R("change-setting", {
					setting: "statusButtons",
					selected: t,
					previous: n
				});
			}}"></vaadin-select>
        </div>
      </div>
    `;
		}
		renderNotificationTab() {
			return o`
      <div class="border-dashed flex flex-col divide-y px-4 py-0.5">
        ${q.map((e) => {
				let t = !T.isNotificationDismissed(e.dismissId);
				return o`
            <div
              class="flex gap-2 items-start justify-between py-3.5"
              data-test-id="notification-setting-${e.dismissId}">
              <div class="flex flex-col">
                <label id="notification-setting-${e.dismissId}-label">${e.title}</label>
                ${e.description ? o`<span class="text-secondary text-xs" id="notification-setting-${e.dismissId}-desc"
                      >${e.description}</span
                    >` : c}
              </div>
              <copilot-toggle-button
                accessible-name-ref="notification-setting-${e.dismissId}-label"
                accessible-desc-ref="${e.description ? `notification-setting-${e.dismissId}-desc` : ""}"
                ?checked=${t}
                @on-change=${() => this.toggleNotificationSetting(e.dismissId, t)}>
              </copilot-toggle-button>
            </div>
          `;
			})}
      </div>
    `;
		}
		toggleNotificationSetting(e, t) {
			if (!t) {
				T.removeDismissedNotification(e);
				return;
			}
			T.addDismissedNotification(e);
		}
		handleHideCopilotButtonClick() {
			this.hideCopilotDialogVisible = !0;
		}
		onDisableConfirm() {
			this.hideCopilotRequestOngoing = !0, r(`${te}hide-copilot`, {}, (e) => {
				oe(e.data, {}) || (this.hideCopilotRequestOngoing = !1, window.location.reload());
			});
		}
	}, h([_()], Q.prototype, "selectedTab", void 0), h([_()], Q.prototype, "activationShortcutEnabled", void 0), h([_()], Q.prototype, "aiUsage", void 0), h([_()], Q.prototype, "sendErrorReportsAllowed", void 0), h([_()], Q.prototype, "hideCopilotRequestOngoing", void 0), h([_()], Q.prototype, "hideCopilotDialogVisible", void 0), Q = h([g("copilot-settings-panel")], Q), $ = {
		header: "Settings",
		tag: a.SETTINGS
	}, window.Vaadin.copilot.plugins.push({ init(e) {
		e.addPanel($), x.on("open-panel-requested-with-arguments", (e) => {
			let { name: t, parameters: n } = e.detail;
			if (t !== a.SETTINGS) return;
			let r = J().find(({ tab: e }) => e === n?.tab)?.tab;
			r && (Z ? Z.selectTab(r) : X = r), ne.openPanel(a.SETTINGS);
		});
	} });
}))();
export { Q as CopilotSettingsPanel, $ as panelConfig };
