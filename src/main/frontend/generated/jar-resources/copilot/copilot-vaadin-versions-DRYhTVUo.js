import { n as e } from "./chunk-DiqZc92J.js";
import { $ as t, Ct as n, I as r, L as i, Q as a, ct as o, i as s, it as c, n as l, s as u, t as d, tt as f, vt as p } from "./icons-BHa5y0eM.js";
import { f as m, h } from "./consts-BsP-JCic.js";
import { a as g, d as _, i as v, l as y, o as b, r as x, s as S } from "./section-panel-ui-state-BSeY5iK0.js";
import { n as C, r as w } from "./copilot-ui-state-DYy5QWda.js";
import { n as T, t as E } from "./copilot-message-box-39XyAGls.js";
import { a as D, c as O, i as k, l as A, o as j, u as M } from "./copilot-error-handler-Ch4HvbLf.js";
import { n as N, t as P } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as F, r as I } from "./copilot-notification-DfOo3lkk.js";
import { n as L, t as R } from "./base-panel-ClGCPRPN.js";
//#region frontend/copilot/plugins/copilot-vaadin-versions/vaadin-version-request.ts
function z() {
	C.setVaadinVersionState({ loading: !0 }), i(`${m}get-new-vaadin-versions`, { includePreReleases: N.getNewVersionPreReleasesVisible() }, (e) => {
		let t = e.data;
		if (t.error) {
			C.setVaadinVersionState({
				loading: !1,
				errorMessage: t.error.message,
				hasError: !0,
				versions: []
			});
			return;
		}
		if (!t.newVersions) return;
		let n = JSON.parse(t.newVersions);
		C.setVaadinVersionState({
			versions: n,
			loading: !1,
			hasError: !1
		});
	});
}
var B = e((() => {
	r(), h(), P(), w(), p(), n(() => N.getNewVersionPreReleasesVisible(), () => {
		z();
	}, { fireImmediately: !0 });
})), V, H, U;
//#endregion
e((() => {
	S(), t(), f(), L(), w(), v(), l(), P(), r(), h(), F(), E(), B(), j(), O(), s(), b(), V = class extends R {
		constructor(...e) {
			super(...e), this.renderIcon = (e) => e.name === "Flow" ? d.flow : e.name === "Hilla" ? d.hilla : e.name === "Web Components" || e.name === "Flow Components" ? d.uiComponents : e.name === "TestBench" ? d.checklist : e.name.indexOf("MPR") === -1 ? e.name.indexOf("AppSec") === -1 ? e.name.indexOf("Collaboration") === -1 ? e.name === "Copilot" || e.name === "CoPilot" ? d.copilot : e.name.indexOf("Kubernetes") === -1 ? e.name.indexOf("Observability") === -1 ? e.name.indexOf("SSO") === -1 ? e.name.indexOf("Modernization") === -1 ? d.code : d.rocketLaunch : d.login : d.visibility : d.kubernetes : d.group : d.verifiedUser : d.playCircle;
		}
		render() {
			return o`
      <ul class="list-none m-0 pb-2.5 px-2">
        ${this.renderContent()}
      </ul>
    `;
		}
		renderContent() {
			return C.newVaadinVersionState === void 0 || C.newVaadinVersionState.loading ? T("loading", "Versions are loading...") : C.newVaadinVersionState.hasError ? T("error", C.newVaadinVersionState.errorMessage ?? "Unable to display new versions") : !C.newVaadinVersionState.versions || C.newVaadinVersionState.versions.length === 0 ? T("success", "Vaadin version is up to date") : o`
      ${C.newVaadinVersionState.versions.map((e, t) => this.renderNewVersionItem(e, t === 0))}
    `;
		}
		renderNewVersionItem(e, t) {
			return o`
      <li>
        <vaadin-details ?opened="${t}">
          <vaadin-details-summary class="relative" slot="summary">
            <div class="flex gap-2 items-center">
              ${e.version}
              ${t ? o`<span
                    class="bg-blue-3 dark:bg-blue-7 font-normal inline-flex px-1.5 py-px rounded-full text-xs text-blue-11 dark:text-blue-12"
                    >Latest</span
                  >` : c}
              <vaadin-button
                aria-label="Update"
                class="absolute end-0 top-0"
                theme="icon tertiary"
                ?disabled="${this.updateClickedVersion !== void 0}"
                @click="${(t) => {
				t.stopPropagation(), this.sendUpdateRequest(e.version, e.preRelease);
			}}">
                <vaadin-icon
                  class="${this.updateClickedVersion === e.version ? "animate-spin" : ""}"
                  .svg="${this.updateClickedVersion === e.version ? d.progressActivity : d.upgrade}"></vaadin-icon>
                <vaadin-tooltip slot="tooltip" text="Update"></vaadin-tooltip>
              </vaadin-button>
            </div>
          </vaadin-details-summary>
          <ul class="border-dashed divide-y list-none m-0 pe-2 ps-8">
            ${e.changelogs.map((e) => o`
                <li class="flex gap-2 py-2">
                  <vaadin-icon .svg="${this.renderIcon(e)}"></vaadin-icon>
                  ${e.name}
                  <a href="${e.url}" target="_blank">${e.version}</a>
                </li>
              `)}
          </ul>
        </vaadin-details>
      </li>
    `;
		}
		sendUpdateRequest(e, t) {
			u("use-vaadin-versions", {
				source: "updateVersion",
				preRelease: t
			}), this.updateClickedVersion = e;
			let n = {
				newVersion: e,
				preRelease: t
			};
			i(`${m}update-vaadin-version`, n, (e) => {
				this.updateClickedVersion = void 0;
				let t = !D(e.data, n);
				if (t) {
					let e = "Please restart the server";
					M() && (e = "Server will be restarted by the IDE plugin", A()), I({
						message: "Version updated",
						type: a.INFORMATION,
						details: e
					});
				}
				return t;
			}).catch((e) => {
				k("Error updating version", e);
			});
		}
	}, g([y()], V.prototype, "updateClickedVersion", void 0), V = g([_("copilot-vaadin-versions")], V), H = class extends x {
		createRenderRoot() {
			return this;
		}
		render() {
			let e = N.getNewVersionPreReleasesVisible();
			return o`<vaadin-button
      aria-pressed="${e}"
      theme="tertiary"
      @click="${(e) => {
				e.stopPropagation(), u("use-vaadin-versions", { source: "togglePrereleases" }), N.setNewVersionPreReleasesVisible(!N.getNewVersionPreReleasesVisible());
			}}">
      <vaadin-icon slot="prefix" .svg="${e ? d.visibility : d.visibilityOff}"></vaadin-icon>
      Prereleases
    </vaadin-button>`;
		}
	}, H = g([_("copilot-vaadin-versions-actions")], H), U = {
		header: "Vaadin Versions",
		tag: "copilot-vaadin-versions",
		actionsTag: "copilot-vaadin-versions-actions"
	}, window.Vaadin.copilot.plugins.push({ init(e) {
		e.addPanel(U);
	} });
}))();
export { V as CopilotVaadinVersions, H as CopilotVersionCheckerActions, U as versionCheckerPanel };
