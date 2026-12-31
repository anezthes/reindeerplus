import { i as e, n as t, t as n } from "./chunk-DiqZc92J.js";
import { $ as r, C as i, Ct as a, E as o, I as s, L as c, M as l, Q as u, R as d, _ as f, a as p, ct as m, g as h, i as g, it as _, j as v, n as y, nt as b, pt as x, q as ee, r as te, s as S, t as C, tt as w, vt as ne, x as T, xt as re, y as ie } from "./icons-BHa5y0eM.js";
import { f as ae, h as oe, t as se } from "./consts-BsP-JCic.js";
import { l as ce, n as le } from "./dom-utils-BuRFQilz.js";
import { i as ue, n as de, r as fe, t as pe } from "./copilot-runtime-overrides-4LYVbQOv.js";
import { a as E, c as me, d as he, i as ge, l as D, n as O, o as _e, r as ve, s as ye, t as be, u as xe } from "./section-panel-ui-state-BSeY5iK0.js";
import { a as Se, i as k, n as A, r as j, t as Ce } from "./copilot-ui-state-DYy5QWda.js";
import { a as we, g as Te, h as Ee, i as De, l as Oe, m as ke, n as Ae, o as je, r as Me, s as Ne } from "./copilot-unsaved-operation-coordinator-CT37sRyA.js";
import { a as Pe, c as Fe, i as Ie, l as Le, n as Re, o as ze, r as Be, s as Ve, t as He, u as Ue } from "./copilot-userinfo-iMWqlJah.js";
import { t as We } from "./directive-CZ105jp5.js";
import { a as Ge, c as Ke, d as qe, f as Je, h as Ye, m as Xe, o as Ze, p as Qe } from "./copilot-error-handler-Ch4HvbLf.js";
import { n as M, t as $e } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as et, r as tt, t as nt } from "./copilot-notification-DfOo3lkk.js";
import { n as rt, t as N } from "./early-project-state-D-4_8bD-.js";
import { i as it, o as at, s as ot } from "./copilot-development-setup-user-guide-utils-TyM1zxwf.js";
import { n as st, t as ct } from "./track-active-mode-event-D1nnwIaO.js";
import { a as lt, i as ut, n as dt, o as ft, r as pt } from "./copilot-release-note-utils-BRpRbBsy.js";
import { n as mt, r as ht, t as gt } from "./lit-renderer-CDtIy7Od.js";
import { n as _t, r as vt, t as yt } from "./copy-to-clipboard--Mh9IxLa.js";
//#region node_modules/@vaadin/component-base/src/async.js
function bt() {
	wt = !1;
	let e = Ct.length;
	for (let t = 0; t < e; t++) {
		let e = Ct[t];
		if (e) try {
			e();
		} catch (e) {
			setTimeout(() => {
				throw e;
			});
		}
	}
	Ct.splice(0, e), St += e;
}
var xt, St, Ct, wt, Tt, Et = t((() => {
	xt = 0, St = 0, Ct = [], wt = !1, Tt = {
		run(e) {
			wt || (wt = !0, queueMicrotask(() => bt())), Ct.push(e);
			let t = xt;
			return xt += 1, t;
		},
		cancel(e) {
			let t = e - St;
			if (t >= 0) {
				if (!Ct[t]) throw Error(`invalid async handle: ${e}`);
				Ct[t] = null;
			}
		}
	};
})), Dt, Ot, kt = t((() => {
	Dt = /* @__PURE__ */ new Set(), Ot = class e {
		static debounce(t, n, r) {
			return t instanceof e ? t._cancelAsync() : t = new e(), t.setConfig(n, r), t;
		}
		constructor() {
			this._asyncModule = null, this._callback = null, this._timer = null;
		}
		setConfig(e, t) {
			this._asyncModule = e, this._callback = t, this._timer = this._asyncModule.run(() => {
				this._timer = null, Dt.delete(this), this._callback();
			});
		}
		cancel() {
			this.isActive() && (this._cancelAsync(), Dt.delete(this));
		}
		_cancelAsync() {
			this.isActive() && (this._asyncModule.cancel(this._timer), this._timer = null);
		}
		flush() {
			this.isActive() && (this.cancel(), this._callback());
		}
		isActive() {
			return this._timer != null;
		}
	};
})), At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt = t((() => {
	ht(), Et(), kt(), mt(), At = Symbol("contentUpdateDebouncer"), jt = class extends gt {
		get rendererProperty() {
			throw Error("The `rendererProperty` getter must be implemented.");
		}
		addRenderer() {
			this.element[this.rendererProperty] = (e, t) => {
				this.renderRenderer(e, t);
			};
		}
		runRenderer() {
			this.element[At] = Ot.debounce(this.element[At], Tt, () => {
				this.element.requestContentUpdate();
			});
		}
		removeRenderer() {
			this.element[this.rendererProperty] = null, delete this.element[At];
		}
	}, Mt = class extends jt {
		get rendererProperty() {
			return "renderer";
		}
	}, Nt = class extends jt {
		get rendererProperty() {
			return "headerRenderer";
		}
	}, Pt = class extends jt {
		get rendererProperty() {
			return "footerRenderer";
		}
	}, Ft = We(Mt), It = We(Nt), Lt = We(Pt);
})), zt = t((() => {
	Rt();
})), Bt, Vt = t((() => {
	ge(), ye(), be(), w(), _t(), zt(), y(), Xe(), j(), ce(), oe(), ne(), Me(), _e(), Bt = class extends ve {
		constructor(...e) {
			super(...e), this.panelHeaderUpdated = 0, this.openPanels = [], this.windowResizeListener = async () => {
				await Promise.all(this.getOpenPanelContainerDialogs().map(async (e) => {
					let t = e.dataset.panelTag;
					if (!t) return;
					await e.querySelector(t)?.requestLayoutUpdate();
					let n = O.getPanelByTag(t);
					if (!n?.position) return;
					let r = e.getBoundingClientRect(), i = this.getViewportAdjustedPosition({
						...n.position,
						width: n.position.width ?? r.width,
						height: n.position.height ?? r.height
					});
					e.setAttribute("top", `${i.top}`), e.setAttribute("left", `${i.left}`), e.setAttribute("width", `${i.width}`), e.setAttribute("height", `${i.height}`), O.updatePanel(n.tag, { position: i }, !1);
				}));
			};
		}
		connectedCallback() {
			super.connectedCallback(), window.addEventListener("resize", this.windowResizeListener), this.reaction(() => A.operationInProgress, () => {
				Array.from(this.querySelectorAll("vaadin-dialog[panel-container]")).forEach((e) => {
					let t = e.hasAttribute("showWhileDragging");
					requestAnimationFrame(() => {
						e.toggleAttribute("hiding-while-drag-and-drop", A.operationInProgress === Ce.DragAndDrop && !t && !this.hasDropTarget(e));
					});
				});
			}), this.reaction(() => O.getAttentionRequiredPanelConfiguration(), () => {
				let e = O.getAttentionRequiredPanelConfiguration(), t = this.getDialogByPanelTag(e?.tag);
				t && t.toggleAttribute(se, !0);
			}), this.observeDisposer = re(O.getCustomPanelHeaderMap(), () => {
				this.panelHeaderUpdated += 1;
			}), this.reaction(() => [O.panels, O.getOpenPanelTags().size], () => {
				this.openPanels = O.panels.filter((e) => O.isOpenedPanel(e.tag));
			}, { fireImmediately: !0 }), this.reaction(() => O.panelStackingOrder, () => {
				this.requestPromotion();
			}, { fireImmediately: !0 });
		}
		disconnectedCallback() {
			super.disconnectedCallback(), window.removeEventListener("resize", this.windowResizeListener), this.promotionFrame !== void 0 && (cancelAnimationFrame(this.promotionFrame), this.promotionFrame = void 0), this.observeDisposer && this.observeDisposer();
		}
		createRenderRoot() {
			return this;
		}
		render() {
			return m`
      ${vt(this.openPanels, (e) => e.tag, (e) => m`<vaadin-dialog
            draggable
            modeless
            id="${e.tag}-dialog"
            waits-positioning
            ?individual="${e.individual}"
            .opened="${O.isOpenedPanel(e.tag)}"
            panel-container
            resizable
            @mousedown="${(t) => {
				O.moveStackingOrderToTop(e.tag);
			}}"
            @touchstart="${(t) => {
				O.moveStackingOrderToTop(e.tag);
			}}"
            data-panel-tag="${e.tag}"
            ?showWhileDragging="${e.showWhileDragging}"
            theme="no-padding"
            left="${e.position?.left}"
            top="${e.position?.top}"
            height=${e.position?.height}
            width=${e.position?.width}
            @resize="${(t) => {
				let { top: n, left: r, width: i, height: a } = t.detail, o = t.currentTarget, s = Number.parseFloat(i), c = Number.parseFloat(a), l = this.getViewportAdjustedPosition({
					top: Number.parseFloat(n),
					left: Number.parseFloat(r),
					width: Number.isFinite(s) ? s : o.getBoundingClientRect().width,
					height: Number.isFinite(c) ? c : o.getBoundingClientRect().height
				});
				o.setAttribute("top", `${l.top}`), o.setAttribute("left", `${l.left}`), o.setAttribute("width", `${l.width}`), o.setAttribute("height", `${l.height}`), O.updatePanel(e.tag, { position: l });
			}}"
            @dragged="${(t) => {
				let n = O.getPanelByTag(e.tag);
				if (!n) return;
				let r = t.currentTarget, i = (r._overlayElement?.$?.overlay).getBoundingClientRect(), a, o;
				if (i ? (a = i.width, o = i.height) : (a = n.position?.width, o = n.position?.height), !a || !o) return;
				let s = {
					top: Number.parseFloat(t.detail.top),
					left: Number.parseFloat(t.detail.left)
				}, c = this.getViewportAdjustedPosition({
					width: i.width,
					height: i.height,
					...n.position,
					...s
				});
				r.setAttribute("top", `${c.top}`), r.setAttribute("left", `${c.left}`), O.updatePanel(n.tag, { position: c });
			}}"
            @mouseenter="${(e) => {
				let t = e.target;
				t.hasAttribute("attention-required") && O.clearAttention(), t.toggleAttribute(se, !1);
			}}"
            @opened-changed="${(t) => this.handleOpenedChanged(e, t)}"
            ${It(() => m`
                <h2 class="font-bold me-auto my-0 text-xs truncate uppercase draggable" id="${e.tag}-title">
                  ${O.getPanelHeader(e)}
                  ${e.experimental ? m`<vaadin-icon .svg="${C.experiment}"></vaadin-icon>
                        <vaadin-tooltip slot="tooltip" text="Experimental feature"></vaadin-tooltip>` : _}
                </h2>
                ${e.actionsTag ? Ye(`<${e.actionsTag}></${e.actionsTag}>`) : _}
                ${e.helpUrl ? m`<vaadin-button
                      aria-label="More info about ${e.header}"
                      @click="${() => window.open(e.helpUrl, "_blank")}"
                      @mousedown="${(e) => e.stopPropagation()}"
                      theme="icon tertiary">
                      <vaadin-icon .svg="${C.help}"></vaadin-icon>
                      <vaadin-tooltip slot="tooltip" text="More info about ${e.header}"></vaadin-tooltip>
                    </vaadin-button>` : _}
                <vaadin-button
                  aria-label="Close"
                  @click="${() => {
				this.requestPanelClose(e.tag);
			}}"
                  @mousedown="${(e) => e.stopPropagation()}"
                  theme="icon tertiary">
                  <vaadin-icon .svg="${C.close}"></vaadin-icon>
                  <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
                </vaadin-button>
              `, [this.panelHeaderUpdated])}
            ${Ft(() => m`<div class="h-full w-full">${Ye(`<${e.tag}></${e.tag}>`)}</div>`, [])}
            ${e.footerActionsTag ? Lt(() => m`
                    ${Ye(`<${e.footerActionsTag}></${e.footerActionsTag}>`)}
                  `, []) : _}></vaadin-dialog>`)}
    `;
		}
		handleOpenedChanged(e, t) {
			let n = t.detail.value, r = t.currentTarget;
			n && (O.panelStackingOrder.includes(e.tag) || O.moveStackingOrderToTop(e.tag), (r.querySelector(e.tag)?.requestLayoutUpdate() ?? Promise.resolve()).finally(() => {
				setTimeout(() => {
					r.removeAttribute("waits-positioning");
				}, 50);
			}), this.requestPromotion());
			let i = this.getToolbar();
			if (!i) return;
			let a = i.getButtonId(e), o = i.querySelector(`vaadin-button#${a}`);
			o && (n ? o.classList.add("selected") : o.classList.remove("selected"));
		}
		requestPanelClose(e) {
			let t = this.getDialogByPanelTag(e), n = () => O.closePanel(e);
			t && we(t, n) || n();
		}
		hasDropTarget(e) {
			let t = e.children;
			for (let e of t) {
				let t = le(e.shadowRoot ?? e, "copilot-image-upload");
				if (t && getComputedStyle(t).display !== "none") return !0;
			}
			return !1;
		}
		getOpenPanelContainerDialogs() {
			let e = Array.from(this.querySelectorAll("vaadin-dialog[panel-container][opened]")), t = O.panelStackingOrder;
			return e.sort((e, n) => {
				let r = e.dataset.panelTag, i = n.dataset.panelTag;
				return r === null ? i === null ? 0 : 1 : i === null ? -1 : t.indexOf(r) - t.indexOf(i);
			}), e;
		}
		requestPromotion() {
			this.promotionFrame === void 0 && (this.promotionFrame = requestAnimationFrame(() => {
				this.promotionFrame = void 0;
				let e = document.activeElement;
				for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
				this.promoteOpenPanels(), e instanceof HTMLElement && e.isConnected && e.focus({ preventScroll: !0 });
			}));
		}
		promoteOpenPanels() {
			this.getOpenPanelContainerDialogs().forEach((e) => {
				let t = e._overlayElement;
				!t?.isConnected || !t.matches(":popover-open") || (t.bringToFront(), t.hidePopover(), t.showPopover());
			});
			let e = document.querySelector("copilot-main");
			e && this.promoteOpenModalDialogs(e);
		}
		promoteOpenModalDialogs(e) {
			e.querySelectorAll("vaadin-dialog[opened]").forEach((e) => {
				let t = e._overlayElement;
				e.modeless || !t?.isConnected || !t.matches(":popover-open") || (t.bringToFront(), t.hidePopover(), t.showPopover());
			}), e.querySelectorAll("*").forEach((e) => {
				e.shadowRoot && this.promoteOpenModalDialogs(e.shadowRoot);
			});
		}
		getDialogByPanelTag(e) {
			return e ? this.querySelector(`vaadin-dialog#${e}-dialog`) : null;
		}
		getToolbar() {
			let e = document.querySelector("copilot-main");
			return e ? e.shadowRoot.querySelector("copilot-toolbar") : null;
		}
		getViewportAdjustedPosition(e) {
			let t = this.getViewportPaddingPx(), n = Number.isFinite(e.width) ? e.width : 0, r = Number.isFinite(e.height) ? e.height : 0, i = Number.isFinite(e.top) ? e.top : 0, a = Number.isFinite(e.left) ? e.left : 0, o = a + n, s = i + r, c = 0, l = 0;
			return a < 0 ? c = -a : o > window.innerWidth - t && (c = window.innerWidth - t - o), i < 0 ? l = -i : s > window.innerHeight - t && (l = window.innerHeight - t - s), a += c, i += l, {
				top: i,
				left: a,
				width: n,
				height: r
			};
		}
		getViewportPaddingPx() {
			let e = Number.parseFloat(getComputedStyle(this).fontSize);
			return Number.isFinite(e) ? e : 16;
		}
	}, E([D()], Bt.prototype, "panelHeaderUpdated", void 0), E([D()], Bt.prototype, "openPanels", void 0), Bt = E([he("copilot-panel-manager")], Bt);
})), Ht, Ut = t((() => {
	if (Ht = window.Vaadin.copilot.customComponentHandler, !Ht) throw Error("Tried to access custom component handler before it was initialized.");
}));
//#endregion
//#region frontend/copilot/copilot-undo-redo-handler.ts
function Wt(e) {
	A.setOperationWaitsHmrUpdate(e, 3e4);
}
function Gt(e) {
	if (e.detail.files) return e.detail.files;
	let t = Ht.getActiveDrillDownContext();
	if (t) {
		let e = Ht.getCustomComponentInfo(t);
		if (e) return Array(e.customComponentFilePath);
	}
	return d();
}
var Kt = t((() => {
	Se(), ee(), l(), g(), j(), Ut(), s(), et(), r(), k.on("undoRedo", (e) => {
		if (e.defaultPrevented) return;
		let t = {
			files: Gt(e),
			uiId: v()
		}, n = e.detail.undo ? "copilot-plugin-undo" : "copilot-plugin-redo", r = e.detail.undo ? "undo" : "redo";
		S(r), Wt(Ce.RedoUndo), c(n, t, (e) => {
			if (!e.data.performed) {
				if (e.data.error && e.data.error.message) {
					tt({
						type: u.ERROR,
						message: e.data.error.message
					}), k.emit("vite-after-update", {});
					return;
				}
				tt({
					type: u.INFORMATION,
					message: `Nothing to ${r}`
				}), k.emit("vite-after-update", {});
			}
		});
	});
}));
//#endregion
//#region frontend/copilot/copilot-notifications-container.ts
function qt(e) {
	return e.dontShowAgainMessage ? e.dontShowAgainMessage : "Don't show again";
}
var Jt, Yt = t((() => {
	ge(), ye(), j(), w(), _t(), et(), T(), y(), r(), Se(), _e(), Jt = class extends ve {
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), this.classList.add("end-2", "fixed", "top-2", "z-100"), k.on("show-notification", (e) => {
				let t = e.detail.notification;
				tt(t);
			});
		}
		render() {
			return m`<section
      aria-label="Notifications"
      aria-live="polite"
      class="flex flex-col-reverse items-end list-none m-0 p-0">
      ${vt(A.notifications, (e) => e.id, (e) => this.renderNotification(e))}
    </section>`;
		}
		renderNotification(e) {
			return m`
      <div
        class="duration-300 origin-top transition-all ${e.animatingIn ? "delay-300 max-h-0 opacity-0 scale-99 -translate-y-2" : e.animatingOut ? "delay-0 max-h-0 opacity-0 scale-99 -translate-y-2" : "max-h-screen"}"
        data-testid="message"
        ?data-error="${e.type === u.ERROR}">
        <div
          class="bg-gray-1 dark:bg-gray-5 flex gap-2 mb-2 p-3 relative ring rounded-md shadow-xl ${e.autoWidth ? "" : "w-sm"}"
          @mouseenter=${() => e.autoDismiss?.pause()}
          @mouseleave=${() => e.autoDismiss?.resume()}
          @focusin=${() => e.autoDismiss?.pause()}
          @focusout=${() => e.autoDismiss?.resume()}>
          <vaadin-icon
            class="${e.type === u.ERROR ? "text-ruby-11" : e.type === u.WARNING ? "text-amber-11" : "text-blue-11"}"
            .svg="${e.type === u.WARNING || e.type === u.ERROR ? C.warning : C.info}"></vaadin-icon>
          <div class="flex flex-col flex-1 overflow-hidden">
            <h2 class="font-semibold m-0 pe-8 text-sm">${e.message}</h2>
            <div
              class="break-word flex flex-col items-start overflow-hidden text-secondary text-xs"
              ?hidden="${!e.details && !e.link}">
              ${o(e.details)}
              ${e.link ? m`<a class="ahreflike" href="${e.link}" target="_blank">Learn more</a>` : ""}
            </div>
            ${e.dismissId ? m` <hr class="border-b border-e-0 border-s-0 border-t-0 mx-0 my-3 w-full" />
                  <vaadin-checkbox
                    ?checked=${e.dontShowAgain}
                    @change=${() => this.toggleDontShowAgain(e)}
                    label="${qt(e)}">
                  </vaadin-checkbox>` : ""}
          </div>
          <vaadin-button
            aria-label="Close"
            class="absolute end-1.5 top-1.5"
            @click=${(t) => {
				nt(e), t.stopPropagation();
			}}
            id="dismiss"
            theme="icon tertiary">
            <vaadin-icon .svg="${C.close}"></vaadin-icon>
            <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
          </vaadin-button>
        </div>
      </div>
    `;
		}
		toggleDontShowAgain(e) {
			e.dontShowAgain = !e.dontShowAgain, this.requestUpdate();
		}
	}, Jt = E([he("copilot-notifications-container")], Jt);
})), Xt = t((() => {
	et(), r(), tt({
		type: u.INFORMATION,
		autoWidth: !0,
		message: "App is running in development mode",
		dismissId: "devmode"
	});
}));
//#endregion
//#region frontend/copilot/update-listeners.ts
function Zt() {
	Ne().default || ($t.clear(), $t(), Be());
}
var Qt, $t, en = t((() => {
	if (Se(), j(), Qt = /* @__PURE__ */ e(ze(), 1), et(), r(), Pe(), rt(), ot(), g(), Oe(), T(), $t = (0, Qt.default)(async () => {
		await Ie();
	}, 100), k.on("location-changed", () => {
		$t();
	}), window.addEventListener("vaadin-navigated", () => {
		Ne().default || $t();
	}), window.addEventListener("popstate", () => {
		Ne().default || $t();
	}), k.on("vite-after-update", () => {
		Ne().default || $t();
	}), window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
		let e = window.__REACT_DEVTOOLS_GLOBAL_HOOK__, t = e.onCommitFiberRoot;
		e.onCommitFiberRoot = (e, n, r, i) => (Zt(), t(e, n, r, i));
	}
	h(() => {
		let e = window?.Vaadin?.connectionState;
		if (e) return e;
	}).then((e) => {
		e.addStateChangeListener && typeof e.addStateChangeListener == "function" ? e.addStateChangeListener((e, t) => {
			e === "loading" && t === "connected" && !Ne().default && Zt();
		}) : console.error("Unable to add listener for connection state changes");
	}), k.on("copilot-plugin-state", (e) => {
		A.setIdePluginState(e.detail), e.preventDefault();
	}), k.on("copilot-early-project-state", (e) => {
		N.setSpringSecurityEnabled(e.detail.springSecurityEnabled), N.setSpringJpaDataEnabled(e.detail.springJpaDataEnabled), N.setSpringJpaDatasourceInitialization(e.detail.springJpaDatasourceInitialization), N.setSupportsHilla(e.detail.supportsHilla), N.setSpringApplication(e.detail.springApplication), N.setUrlPrefix(e.detail.urlPrefix), N.setServerVersions(e.detail.serverVersions), N.setJdkInfo(e.detail.jdkInfo), N.setLanguageCapabilities(e.detail.languageCapabilities), it() === "success" && S("hotswap-active", { value: at() }), e.preventDefault();
	}), k.on("copilot-project-languages", (e) => {
		N.setProjectLanguages(e.detail.projectLanguages), e.preventDefault();
	}), k.on("copilot-ide-notification", (e) => {
		tt({
			type: u[e.detail.type],
			message: e.detail.message,
			dismissId: e.detail.dismissId
		}), e.preventDefault();
	});
})), tn, nn = t((() => {
	ye(), w(), zt(), y(), Oe(), _e(), tn = class extends b {
		constructor(...e) {
			super(...e), this.rememberChoice = !1, this.opened = !1, this.handleESC = (e) => {
				Ne().appInteractable || !this.opened || (e.key === "Escape" && this.sendEvent("cancel"), e.preventDefault(), e.stopPropagation());
			};
		}
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), this.addESCListener();
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this.removeESCListener();
		}
		render() {
			return m` <vaadin-dialog
      id="ai-dialog"
      no-close-on-outside-click
      class="ai-dialog"
      theme="no-padding"
      ?opened=${this.opened}
      ${It(() => m`
          <h2 class="font-bold my-0 text-xs truncate uppercase">This Operation Uses AI</h2>
          <vaadin-icon .svg="${C.sparkles}"></vaadin-icon>
        `)}
      ${Ft(() => m`
          <div class="flex flex-col gap-4 pb-4 px-4">
            <p class="m-0 max-w-xs">
              AI is a third-party service that will receive some of your project code as context for the operation.
            </p>
            <vaadin-checkbox
              id="ai-dialog-checkbox"
              label="Don't ask again"
              @change=${(e) => {
				this.rememberChoice = e.target.checked;
			}}></vaadin-checkbox>
          </div>
        `)}
      ${Lt(() => m`
          <vaadin-button theme="tertiary" @click=${() => this.sendEvent("cancel")}>Cancel</vaadin-button>
          <vaadin-button theme="primary" @click=${() => this.sendEvent("ok")}>OK</vaadin-button>
        `)}></vaadin-dialog>`;
		}
		sendEvent(e) {
			this.dispatchEvent(new CustomEvent("ai-usage-response", { detail: {
				response: e,
				rememberChoice: this.rememberChoice
			} }));
		}
		addESCListener() {
			document.addEventListener("keydown", this.handleESC, { capture: !0 });
		}
		removeESCListener() {
			document.removeEventListener("keydown", this.handleESC, { capture: !0 });
		}
	}, E([xe()], tn.prototype, "opened", void 0), tn = E([he("copilot-ai-usage-confirmation-dialog")], tn);
})), rn, an, on, sn = t((() => {
	w(), ye(), zt(), Se(), rn = /* @__PURE__ */ e(yt(), 1), y(), _e(), an = {
		info: "UI state info",
		stacktrace: "Exception details",
		versions: "Vaadin, Java, OS, etc.."
	}, on = class extends b {
		constructor(...e) {
			super(...e), this.exceptionReport = void 0, this.dialogOpened = !1, this.visibleItemIndex = 0, this.versions = void 0, this.selectedItems = [], this.eventListener = (e) => {
				this.exceptionReport = e.detail, this.selectedItems = this.exceptionReport.items.map((e, t) => t), this.visibleItemIndex = 0, this.searchInputValue = void 0, this.dialogOpened = this.exceptionReport !== void 0;
			};
		}
		connectedCallback() {
			super.connectedCallback(), k.on("submit-exception-report-clicked", this.eventListener);
		}
		createRenderRoot() {
			return this;
		}
		disconnectedCallback() {
			super.disconnectedCallback(), k.off("submit-exception-report-clicked", this.eventListener);
		}
		close() {
			this.dialogOpened = !1;
		}
		clear() {
			this.exceptionReport = void 0;
		}
		render() {
			let e = "";
			return this.exceptionReport && this.exceptionReport.items.length > 0 && (e = this.exceptionReport.items[this.visibleItemIndex].content), m` <vaadin-dialog
      draggable
      id="report-exception-dialog"
      no-close-on-outside-click
      theme="no-padding"
      height="28rem"
      width="48rem"
      ?opened=${this.dialogOpened}
      @closed="${() => {
				this.clear();
			}}"
      @opened-changed="${(e) => {
				e.detail.value || this.close();
			}}"
      ${It(() => m`
          <h2 class="font-bold me-auto my-0 text-xs truncate uppercase">Send report</h2>
          <vaadin-button aria-label="Close" theme="icon tertiary" @click="${this.close}">
            <vaadin-icon .svg="${C.close}"></vaadin-icon>
            <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
          </vaadin-button>
        `)}
      ${Ft(() => m`
          <div class="box-border flex flex-col gap-4 h-full overflow-hidden pb-4 px-4">
            <vaadin-text-area
              @input=${(e) => {
				this.searchInputValue = e.target.value;
			}}
              class="w-full"
              label="Description"
              min-rows="3"
              placeholder="A short, concise description of the bug and why you consider it a bug..."
              theme="filled no-border"></vaadin-text-area>
            <div class="flex flex-grow gap-4 overflow-hidden">
              <div class="flex flex-col flex-shrink-0">
                <h3 class="font-normal mb-1 mt-0 text-secondary text-xs">Include in Report</h3>
                <vaadin-list-box
                  class="no-checkmark"
                  single
                  selected="${this.visibleItemIndex}"
                  theme="filled"
                  @selected-changed="${(e) => {
				this.visibleItemIndex = e.detail.value;
			}}">
                  ${this.exceptionReport?.items.map((e, t) => m` <vaadin-item>
                        <span class="flex flex-col flex-grow ps-1 py-1">
                          <span class="font-medium">${e.name}</span>
                          <span class="text-secondary text-xs">${this.renderItemDescription(e)}</span>
                        </span>
                        <button
                          role="switch"
                          aria-checked="${this.selectedItems.indexOf(t) !== -1}"
                          @click="${(e) => {
				e.preventDefault();
				let n = this.selectedItems.indexOf(t) !== -1, r = [...this.selectedItems];
				n ? r.splice(r.indexOf(t), 1) : r.push(t), this.selectedItems = r;
			}}">
                          <span></span>
                        </button>
                      </vaadin-item>`)}
                </vaadin-list-box>
              </div>
              <div class="flex flex-col flex-grow overflow-hidden">
                <h3 class="font-normal mb-1 mt-0 text-secondary text-xs">
                  Preview: ${this.exceptionReport?.items[this.visibleItemIndex].name}
                </h3>
                <pre
                  class="bg-gray-3 dark:bg-gray-6 box-border flex-1 m-0 overflow-auto px-3 py-1.75 rounded-md text-xs"><code class="font-mono">${e}</code></pre>
              </div>
            </div>
          </div>
        `, [
				this.exceptionReport,
				this.visibleItemIndex,
				this.selectedItems
			])}
      ${Lt(() => m`
          <vaadin-button
            id="cancel"
            theme="tertiary"
            @click=${() => {
				this.close();
			}}>
            Cancel
          </vaadin-button>
          <vaadin-button
            id="submit"
            theme="primary"
            @click=${() => {
				this.submitErrorToGithub(), this.close();
			}}>
            <vaadin-icon slot="prefix" .svg="${C.github}"></vaadin-icon>
            Submit
            <vaadin-tooltip
              slot="tooltip"
              text="${this.bodyLengthExceeds() ? "The error report will be copied to clipboard and blank new issue page will be opened" : "New issue page will be opened with data loaded"}"></vaadin-tooltip>
          </vaadin-button>
        `, [
				this.exceptionReport,
				this.selectedItems,
				this.searchInputValue
			])}></vaadin-dialog>`;
		}
		renderItemDescription(e) {
			return Object.keys(an).indexOf(e.name.toLowerCase()) === -1 ? null : an[e.name.toLowerCase()];
		}
		bodyLengthExceeds() {
			let e = this.getIssueBodyNotEncoded();
			return e !== void 0 && encodeURIComponent(e).length > 7500;
		}
		getIssueBodyNotEncoded() {
			if (!this.exceptionReport) return;
			let e = this.exceptionReport.items.filter((e, t) => this.selectedItems.indexOf(t) !== -1).map((e) => {
				let t = "```";
				return e.name.includes(".java") && (t = `${t}java`), `## ${e.name} \n \n ${t}\n${e.content}\n\`\`\``;
			});
			return this.searchInputValue ? `## Description of the bug \n ${this.searchInputValue} \n ${e.join("\n")}` : `## Description of the bug \n Please enter bug description here \n ${e.join("\n")}`;
		}
		submitErrorToGithub() {
			let e = this.exceptionReport;
			if (!e) return;
			let t = encodeURIComponent(e.title ?? "Bug report "), n = this.getIssueBodyNotEncoded();
			if (!n) return;
			let r = encodeURIComponent(n);
			r.length >= 7500 && ((0, rn.default)(n), r = "Please%20paste%20report%20here.%20It%20was%20automatically%20added%20to%20your%20clipboard.");
			let i = `https://github.com/vaadin/copilot/issues/new?title=${t}&body=${r}`;
			window.open(i, "_blank");
		}
	}, E([D()], on.prototype, "exceptionReport", void 0), E([D()], on.prototype, "dialogOpened", void 0), E([D()], on.prototype, "visibleItemIndex", void 0), E([D()], on.prototype, "versions", void 0), E([D()], on.prototype, "selectedItems", void 0), E([D()], on.prototype, "searchInputValue", void 0), on = E([he("copilot-report-exception-dialog")], on);
})), cn, ln = t((() => {
	Se(), r(), w(), T(), j(), y(), et(), k.on("copilot-project-compilation-error", (e) => {
		if (e.detail.error) {
			let t;
			if (e.detail.files && e.detail.files.length > 0) {
				let n = A.idePluginState?.supportedActions?.includes("undo") ? m`
            <vaadin-button
              @click="${(t) => {
					t.preventDefault(), k.emit("undoRedo", {
						undo: !0,
						files: e.detail.files?.map((e) => e.path)
					});
				}}"
              theme="primary">
              <vaadin-icon slot="prefix" .svg="${C.undo}"></vaadin-icon>
              Undo Last Change
            </vaadin-button>
          ` : _;
				t = f(m`
        <span> Following files have compilation errors: </span>
        <ul class="list-none mb-0 mt-2 p-0">
          ${e.detail.files.map((e) => m` <li>
                <vaadin-button
                  @click="${() => {
					k.emit("show-in-ide", { javaSource: { absoluteFilePath: e.path } });
				}}"
                  theme="tertiary">
                  <vaadin-icon slot="prefix" .svg="${C.code}"></vaadin-icon>
                  ${e.name}
                </vaadin-button>
              </li>`)}
        </ul>
        <hr class="border-b border-e-0 border-s-0 border-t-0 mb-3 mt-2 mx-0 w-full" />
        ${n}
      `);
			} else t = "Project contains one or more compilation errors.";
			cn = tt({
				message: "Compilation error",
				details: t,
				type: u.WARNING,
				delay: 3e4
			});
		} else cn && nt(cn), cn = void 0;
	});
})), un, dn, fn, pn = t((() => {
	oe(), Ze(), Se(), et(), r(), s(), Ke(), ft(), g(), un = 3e4, dn = class {
		get status() {
			return lt.status;
		}
		get allComponentsViewExists() {
			return lt.setAllComponentsViewExists;
		}
		constructor() {
			this.opening = !1, this.path = void 0, this.routeCreatedEventHandler = (e) => {
				this.status === "waiting-for-route" && e.detail.route.startsWith("__copilot") && this.navigateToGallery(e.detail.route);
			}, k.on("open-all-components", () => void this.open()), k.on("copilot-java-after-update", (e) => {
				e.detail.classes.forEach((e) => {
					!e.redefined && e.routePath && k.emit("route-created", { route: e.routePath });
				});
			}), k.on("route-created", this.routeCreatedEventHandler), this.setAllComponentsViewExists(), this.viewAttached = this.viewAttached.bind(this), this.trackEventInterceptor = this.trackEventInterceptor.bind(this), this.selectedGroupChanged = this.selectedGroupChanged.bind(this), this.regenerateComponents = this.regenerateComponents.bind(this), this.generateComponents = this.generateComponents.bind(this);
		}
		async open(e = []) {
			if (!this.opening) {
				this.opening = !0, this.setStatus("creating");
				try {
					let t = await this.loadExistingGallery();
					if (t && e.length === 0) {
						S("use-all-components-view", { opened: !0 }), this.navigateToGallery(t);
						return;
					}
					let n = !1;
					if (await c(`${ae}open-all-components`, { qualifiedClassNames: e }, (e) => {
						Ge(e.data, {}) || (n = !0, this.path = e.data.path);
					}), S("use-all-components-view", { created: n }), !n) {
						this.setStatus("idle"), this.opening = !1;
						return;
					}
					if (!qe()) {
						this.setStatus("restart-required"), this.opening = !1, tt({
							type: u.WARNING,
							message: "All Components view was created. Restart the server before opening it."
						});
						return;
					}
					if (t) {
						this.navigateToGallery(t);
						return;
					}
					this.setStatus("waiting-for-route"), this.routeCreationTimeoutId = setTimeout(() => {
						this.setStatus("timed-out"), this.opening = !1, tt({
							type: u.WARNING,
							message: "All Components view was created, but its route is not available yet.",
							details: "Restart the server, then use All Components again to open the view."
						});
					}, un);
				} catch {
					this.setStatus("idle"), this.opening = !1;
				}
			}
		}
		async loadExistingGallery() {
			return this.path = void 0, await c(`${ae}has-all-components-view`, {}, (e) => {
				if (e.data.error) {
					lt.setError(!0, e.data.errorMessage ?? "Unable to check whether the All Components view is available.");
					return;
				}
				lt.setError(!1), this.path = !Ge(e.data, {}) && e.data.allComponentsRouteRegistered ? e.data.path : void 0;
			}), this.path;
		}
		async setAllComponentsViewExists() {
			let e = await this.loadExistingGallery();
			this.path ||= e, lt.setAllComponentsViewExists(!!e);
		}
		async loadAvailableComponents() {
			let e = [], t = {};
			return await c(`${ae}get-all-components-list`, t, (n) => {
				Ge(n.data, t) || (e = n.data.components);
			}), e;
		}
		navigateToGallery(e) {
			this.routeCreationTimeoutId &&= (clearTimeout(this.routeCreationTimeoutId), void 0), this.setStatus("navigating"), k.emit("navigate", { path: e }), this.setStatus("idle"), this.opening = !1;
		}
		setStatus(e) {
			lt.setStatus(e);
		}
		viewAttached() {
			te(this.trackEventInterceptor);
		}
		trackEventInterceptor(e, t) {
			if (this.path !== void 0) {
				if (!window.location.pathname.endsWith(this.path)) {
					queueMicrotask(() => p(this.trackEventInterceptor));
					return;
				}
				t.allComponentsView = !0;
			}
		}
		selectedGroupChanged(e) {
			S("use-all-components-view", { selectedGroup: e });
		}
		generateComponents() {
			S("use-all-components-view", { generateComponents: !0 });
		}
		regenerateComponents() {
			S("use-all-components-view", { regenerateComponents: !0 });
		}
	}, window.Vaadin ??= {}, fn = window.Vaadin, fn.copilot ??= {}, fn.copilot.allComponentsGenerator ??= new dn();
})), mn, hn, gn = t((() => {
	w(), ye(), mn = /* @__PURE__ */ e(yt(), 1), y(), _e(), hn = class extends b {
		constructor(...e) {
			super(...e), this.text = () => (this.parentElement.textContent ?? "").replace("Copy to clipboard", "").trim(), this.copied = !1;
		}
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), this.classList.add("absolute", "end-0", "top-0");
		}
		disconnectedCallback() {
			super.disconnectedCallback(), window.clearTimeout(this.copiedTimeoutId);
		}
		render() {
			return m`<vaadin-button
      aria-label="Copy to clipboard"
      @click=${(e) => {
				e.stopPropagation(), e.preventDefault(), (0, mn.default)(this.text()), this.copied = !0, window.clearTimeout(this.copiedTimeoutId), this.copiedTimeoutId = window.setTimeout(() => {
					this.copied = !1;
				}, 2e3);
			}}
      theme="icon tertiary">
      <span class="flex relative">
        <vaadin-icon
          class="transition ${this.copied ? "blur-xs opacity-0" : ""}"
          .svg="${C.fileCopy}"></vaadin-icon>
        <vaadin-icon
          class="absolute inset-0 text-teal-11 transition ${this.copied ? "" : "blur-xs opacity-0"}"
          .svg="${C.check}"></vaadin-icon>
      </span>
      <vaadin-tooltip slot="tooltip" text="${this.copied ? "Copied" : "Copy to clipboard"}"></vaadin-tooltip>
    </vaadin-button> `;
		}
	}, E([xe({ type: Function })], hn.prototype, "text", void 0), E([D()], hn.prototype, "copied", void 0), hn = E([he("copilot-copy")], hn);
})), _n, vn = t((() => {
	_n = {
		ACCEPTED: 202,
		BAD_GATEWAY: 502,
		BAD_REQUEST: 400,
		CONFLICT: 409,
		CONTINUE: 100,
		CREATED: 201,
		EXPECTATION_FAILED: 417,
		FORBIDDEN: 403,
		GATEWAY_TIMEOUT: 504,
		GONE: 410,
		HTTP_VERSION_NOT_SUPPORTED: 505,
		IM_A_TEAPOT: 418,
		INSUFFICIENT_SPACE_ON_RESOURCE: 419,
		INSUFFICIENT_STORAGE: 507,
		INTERNAL_SERVER_ERROR: 500,
		LENGTH_REQUIRED: 411,
		LOCKED: 423,
		METHOD_FAILURE: 420,
		METHOD_NOT_ALLOWED: 405,
		MOVED_PERMANENTLY: 301,
		MOVED_TEMPORARILY: 302,
		MULTI_STATUS: 207,
		MULTIPLE_CHOICES: 300,
		NETWORK_AUTHENTICATION_REQUIRED: 511,
		NO_CONTENT: 204,
		NON_AUTHORITATIVE_INFORMATION: 203,
		NOT_ACCEPTABLE: 406,
		NOT_FOUND: 404,
		NOT_IMPLEMENTED: 501,
		NOT_MODIFIED: 304,
		OK: 200,
		PARTIAL_CONTENT: 206,
		PAYMENT_REQUIRED: 402,
		PERMANENT_REDIRECT: 308,
		PRECONDITION_FAILED: 412,
		PRECONDITION_REQUIRED: 428,
		PROCESSING: 102,
		PROXY_AUTHENTICATION_REQUIRED: 407,
		REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
		REQUEST_TIMEOUT: 408,
		REQUEST_TOO_LONG: 413,
		REQUEST_URI_TOO_LONG: 414,
		REQUESTED_RANGE_NOT_SATISFIABLE: 416,
		RESET_CONTENT: 205,
		SEE_OTHER: 303,
		SERVICE_UNAVAILABLE: 503,
		SWITCHING_PROTOCOLS: 101,
		TEMPORARY_REDIRECT: 307,
		TOO_MANY_REQUESTS: 429,
		UNAUTHORIZED: 401,
		UNPROCESSABLE_ENTITY: 422,
		UNSUPPORTED_MEDIA_TYPE: 415,
		USE_PROXY: 305
	};
})), yn, bn, xn = t((() => {
	yn = {
		202: "Accepted",
		502: "Bad Gateway",
		400: "Bad Request",
		409: "Conflict",
		100: "Continue",
		201: "Created",
		417: "Expectation Failed",
		424: "Failed Dependency",
		403: "Forbidden",
		504: "Gateway Timeout",
		410: "Gone",
		505: "HTTP Version Not Supported",
		418: "I'm a teapot",
		419: "Insufficient Space on Resource",
		507: "Insufficient Storage",
		500: "Internal Server Error",
		411: "Length Required",
		423: "Locked",
		420: "Method Failure",
		405: "Method Not Allowed",
		301: "Moved Permanently",
		302: "Moved Temporarily",
		207: "Multi-Status",
		300: "Multiple Choices",
		511: "Network Authentication Required",
		204: "No Content",
		203: "Non Authoritative Information",
		406: "Not Acceptable",
		404: "Not Found",
		501: "Not Implemented",
		304: "Not Modified",
		200: "OK",
		206: "Partial Content",
		402: "Payment Required",
		308: "Permanent Redirect",
		412: "Precondition Failed",
		428: "Precondition Required",
		102: "Processing",
		103: "Early Hints",
		426: "Upgrade Required",
		407: "Proxy Authentication Required",
		431: "Request Header Fields Too Large",
		408: "Request Timeout",
		413: "Request Entity Too Large",
		414: "Request-URI Too Long",
		416: "Requested Range Not Satisfiable",
		205: "Reset Content",
		303: "See Other",
		503: "Service Unavailable",
		101: "Switching Protocols",
		307: "Temporary Redirect",
		429: "Too Many Requests",
		401: "Unauthorized",
		451: "Unavailable For Legal Reasons",
		422: "Unprocessable Entity",
		415: "Unsupported Media Type",
		305: "Use Proxy",
		421: "Misdirected Request"
	}, bn = {
		Accepted: 202,
		"Bad Gateway": 502,
		"Bad Request": 400,
		Conflict: 409,
		Continue: 100,
		Created: 201,
		"Expectation Failed": 417,
		"Failed Dependency": 424,
		Forbidden: 403,
		"Gateway Timeout": 504,
		Gone: 410,
		"HTTP Version Not Supported": 505,
		"I'm a teapot": 418,
		"Insufficient Space on Resource": 419,
		"Insufficient Storage": 507,
		"Internal Server Error": 500,
		"Length Required": 411,
		Locked: 423,
		"Method Failure": 420,
		"Method Not Allowed": 405,
		"Moved Permanently": 301,
		"Moved Temporarily": 302,
		"Multi-Status": 207,
		"Multiple Choices": 300,
		"Network Authentication Required": 511,
		"No Content": 204,
		"Non Authoritative Information": 203,
		"Not Acceptable": 406,
		"Not Found": 404,
		"Not Implemented": 501,
		"Not Modified": 304,
		OK: 200,
		"Partial Content": 206,
		"Payment Required": 402,
		"Permanent Redirect": 308,
		"Precondition Failed": 412,
		"Precondition Required": 428,
		Processing: 102,
		"Early Hints": 103,
		"Upgrade Required": 426,
		"Proxy Authentication Required": 407,
		"Request Header Fields Too Large": 431,
		"Request Timeout": 408,
		"Request Entity Too Large": 413,
		"Request-URI Too Long": 414,
		"Requested Range Not Satisfiable": 416,
		"Reset Content": 205,
		"See Other": 303,
		"Service Unavailable": 503,
		"Switching Protocols": 101,
		"Temporary Redirect": 307,
		"Too Many Requests": 429,
		Unauthorized: 401,
		"Unavailable For Legal Reasons": 451,
		"Unprocessable Entity": 422,
		"Unsupported Media Type": 415,
		"Use Proxy": 305,
		"Misdirected Request": 421
	};
}));
//#endregion
//#region node_modules/http-status-codes/build/es/utils-functions.js
function Sn(e) {
	var t = yn[e.toString()];
	if (!t) throw Error("Status code does not exist: " + e);
	return t;
}
function Cn(e) {
	var t = bn[e];
	if (!t) throw Error("Reason phrase does not exist: " + e);
	return t;
}
var wn, Tn = t((() => {
	xn(), wn = Sn;
})), En, Dn = t((() => {
	vn(), Tn(), vn(), En = function() {
		return En = Object.assign || function(e) {
			for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
			return e;
		}, En.apply(this, arguments);
	}, En(En({}, _n), {
		getStatusCode: Cn,
		getStatusText: wn
	});
}));
//#endregion
//#region frontend/copilot/endpoint-logger.ts
function On(e) {
	return `endpoint-request-${e.id}`;
}
function kn(e) {
	return typeof e == "string" ? `${e}` : JSON.stringify(e, void 0, 2);
}
var An = t((() => {
	Se(), r(), T(), w(), gn(), Dn(), k.on("endpoint-request", (e) => {
		let t = e.detail, n = On(t);
		delete t.id;
		let r = Object.values(t.params), i = r.map(kn).join(", ");
		k.emit("log", {
			id: n,
			type: u.INFORMATION,
			message: `Called endpoint ${t.endpoint}.${t.method}(${i})`,
			expandedMessage: f(m`Called endpoint ${t.endpoint}.${t.method} with parameters
        <code
          class="bg-gray-3 dark:bg-gray-6 box-border inline-block mb-2 mt-1 pe-8 ps-3 py-1.75 relative rounded-md text-xs truncate w-full"
          ><copilot-copy></copilot-copy>${kn(r)}</code
        >`),
			details: "Response: <pending>"
		});
	}), k.on("endpoint-response", (e) => {
		let t;
		try {
			t = JSON.parse(e.detail.text);
		} catch {
			t = e.detail.text;
		}
		let n = {}, r = e.detail.status ?? 200;
		r === 200 ? (n.details = `Response: ${kn(t)}`, n.expandedDetails = f(m`Response:
        <code
          class="bg-gray-3 dark:bg-gray-6 box-border inline-block mb-2 mt-1 pe-8 ps-3 py-1.75 relative rounded-md text-xs truncate w-full"
          ><copilot-copy></copilot-copy>${kn(t)}</code
        >`)) : (n.details = `Error: ${r} ${Sn(r)}`, n.type = u.ERROR), k.emit("update-log", {
			id: On(e.detail),
			...n
		});
	});
})), jn, Mn, Nn, Pn = t((() => {
	w(), ye(), y(), Se(), Ue(), Ve(), T(), _e(), Mn = class extends CustomEvent {
		constructor(e) {
			super("show-in-ide-clicked", {
				detail: e,
				bubbles: !0,
				composed: !0
			});
		}
	}, Nn = (jn = class extends b {
		constructor(...e) {
			super(...e), this.iconHidden = !1, this.linkHidden = !1, this.tooltipText = void 0, this.linkText = void 0, this.source = void 0, this.javaSource = void 0, this.node = void 0;
		}
		static get styles() {
			return [x(Le), x(Fe)];
		}
		connectedCallback() {
			super.connectedCallback(), this.classList.add("contents");
		}
		render() {
			return this.iconHidden ? this.linkHidden ? _ : this.renderContent(this.renderAnchor()) : this.linkHidden ? this.renderContent(this.renderIconButton()) : this.renderContent(this.renderAnchorWithIcon());
		}
		renderContent(e) {
			return m` <div class="contents">${e}</div> `;
		}
		renderIconButton() {
			let e = this.tooltipText ?? `Open ${this.getFileName()} in IDE`;
			return m`
      <vaadin-button
        aria-label="${e}"
        id="show-in-ide"
        theme="icon tertiary"
        @click=${(e) => {
				e.stopPropagation(), e.preventDefault(), this._showInIde();
			}}>
        <vaadin-icon .svg="${C.code}"></vaadin-icon>
        <vaadin-tooltip slot="tooltip" text="${e}"></vaadin-tooltip>
      </vaadin-button>
    `;
		}
		renderAnchorWithIcon() {
			return m`
      <a
        class="gap-1.5 inline-flex py-1.5 text-blue-11"
        href="#"
        id="link"
        @click=${(e) => {
				e.preventDefault(), this._showInIde();
			}}>
        <vaadin-icon .svg="${C.fileOpen}"></vaadin-icon>
        ${this.linkText ?? this.getFileName() ?? ""}
      </a>
      ${this.renderTooltip("link")}
    `;
		}
		renderAnchor() {
			return m`
      <a
        class="text-blue-11"
        href="#"
        id="link"
        @click=${(e) => {
				e.preventDefault(), this._showInIde();
			}}
        >${this.linkText ?? this.getFileName() ?? ""}</a
      >
      ${this.renderTooltip("link")}
    `;
		}
		dispatchClickedEvent() {
			this.dispatchEvent(new Mn({
				source: this.source,
				javaSource: this.javaSource,
				node: this.node
			}));
		}
		renderTooltip(e) {
			return m`<vaadin-tooltip for="${e}" text="${this.tooltipText ?? `Open ${this.getFileName()} in IDE`}" position="top-start"></vaadin-tooltip>`;
		}
		getFileName() {
			if (this.tooltipText) return this.tooltipText;
			if (this.source && this.source.fileName) return ie(this.source.fileName);
			if (this.javaSource) return this.javaSource.className;
		}
		_showInIde() {
			k.emit("show-in-ide", {
				source: this.source,
				javaSource: this.javaSource,
				node: this.node
			}), this.dispatchClickedEvent();
		}
	}, jn.TAG = "copilot-go-to-source", jn), E([xe({ type: Boolean })], Nn.prototype, "iconHidden", void 0), E([xe({ type: Boolean })], Nn.prototype, "linkHidden", void 0), E([xe()], Nn.prototype, "tooltipText", void 0), E([xe()], Nn.prototype, "linkText", void 0), E([xe()], Nn.prototype, "source", void 0), E([xe()], Nn.prototype, "javaSource", void 0), E([xe()], Nn.prototype, "node", void 0), Nn = E([he(Nn.TAG)], Nn);
}));
//#endregion
//#region node_modules/sortablejs/modular/sortable.esm.js
function Fn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function In(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Fn(Object(n), !0).forEach(function(t) {
			Rn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ln(e) {
	"@babel/helpers - typeof";
	return Ln = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Ln(e);
}
function Rn(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function zn() {
	return zn = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, zn.apply(this, arguments);
}
function Bn(e, t) {
	if (e == null) return {};
	var n = {}, r = Object.keys(e), i, a;
	for (a = 0; a < r.length; a++) i = r[a], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
	return n;
}
function Vn(e, t) {
	if (e == null) return {};
	var n = Bn(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
function Hn(e) {
	if (typeof window < "u" && window.navigator) return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
function P(e, t, n) {
	e.addEventListener(t, n, !Ar && Ir);
}
function F(e, t, n) {
	e.removeEventListener(t, n, !Ar && Ir);
}
function Un(e, t) {
	if (t) {
		if (t[0] === ">" && (t = t.substring(1)), e) try {
			if (e.matches) return e.matches(t);
			if (e.msMatchesSelector) return e.msMatchesSelector(t);
			if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t);
		} catch {
			return !1;
		}
		return !1;
	}
}
function Wn(e) {
	return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function Gn(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && Un(e, t) : Un(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = Wn(e));
	}
	return null;
}
function I(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(Lr, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(Lr, " "));
}
function L(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function Kn(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = L(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function qn(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function Jn() {
	return document.scrollingElement || document.documentElement;
}
function R(e, t, n, r, i) {
	if (!(!e.getBoundingClientRect && e !== window)) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== Jn() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (o = 0, s = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !Ar)) do
			if (i && i.getBoundingClientRect && (L(i, "transform") !== "none" || n && L(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(L(i, "border-top-width")), s -= f.left + parseInt(L(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = Kn(i || e), m = p && p.a, h = p && p.d;
			p && (o /= h, s /= m, d /= m, u /= h, c = o + u, l = s + d);
		}
		return {
			top: o,
			left: s,
			bottom: c,
			right: l,
			width: d,
			height: u
		};
	}
}
function Yn(e, t, n) {
	for (var r = er(e, !0), i = R(e)[t]; r;) {
		var a = R(r)[n], o = void 0;
		if (o = n === "top" || n === "left" ? i >= a : i <= a, !o) return r;
		if (r === Jn()) break;
		r = er(r, !1);
	}
	return !1;
}
function Xn(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== V.ghost && (r || o[a] !== V.dragged) && Gn(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function Zn(e, t) {
	for (var n = e.lastElementChild; n && (n === V.ghost || L(n, "display") === "none" || t && !Un(n, t));) n = n.previousElementSibling;
	return n || null;
}
function z(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== V.clone && (!t || Un(e, t)) && n++;
	return n;
}
function Qn(e) {
	var t = 0, n = 0, r = Jn();
	if (e) do {
		var i = Kn(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function $n(e, t) {
	for (var n in e) if (e.hasOwnProperty(n)) {
		for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
	}
	return -1;
}
function er(e, t) {
	if (!e || !e.getBoundingClientRect) return Jn();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = L(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return Jn();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return Jn();
}
function tr(e, t) {
	if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	return e;
}
function nr(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
function rr(e, t) {
	return function() {
		if (!Rr) {
			var n = arguments, r = this;
			n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), Rr = setTimeout(function() {
				Rr = void 0;
			}, t);
		}
	};
}
function ir() {
	clearTimeout(Rr), Rr = void 0;
}
function ar(e, t, n) {
	e.scrollLeft += t, e.scrollTop += n;
}
function or(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
function sr(e, t, n) {
	var r = {};
	return Array.from(e.children).forEach(function(i) {
		if (!(!Gn(i, t.draggable, e, !1) || i.animated || i === n)) {
			var a = R(i);
			r.left = Math.min(r.left ?? Infinity, a.left), r.top = Math.min(r.top ?? Infinity, a.top), r.right = Math.max(r.right ?? -Infinity, a.right), r.bottom = Math.max(r.bottom ?? -Infinity, a.bottom);
		}
	}), r.width = r.right - r.left, r.height = r.bottom - r.top, r.x = r.left, r.y = r.top, r;
}
function cr() {
	var e = [], t;
	return {
		captureAnimationState: function() {
			e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
				if (!(L(t, "display") === "none" || t === V.ghost)) {
					e.push({
						target: t,
						rect: R(t)
					});
					var n = In({}, e[e.length - 1].rect);
					if (t.thisAnimationDuration) {
						var r = Kn(t, !0);
						r && (n.top -= r.f, n.left -= r.e);
					}
					t.fromRect = n;
				}
			});
		},
		addAnimationState: function(t) {
			e.push(t);
		},
		removeAnimationState: function(t) {
			e.splice($n(e, { target: t }), 1);
		},
		animateAll: function(n) {
			var r = this;
			if (!this.options.animation) {
				clearTimeout(t), typeof n == "function" && n();
				return;
			}
			var i = !1, a = 0;
			e.forEach(function(e) {
				var t = 0, n = e.target, o = n.fromRect, s = R(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = Kn(n, !0);
				d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && nr(c, s) && !nr(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = ur(u, c, l, r.options)), nr(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
					n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
				}, t), n.thisAnimationDuration = t);
			}), clearTimeout(t), i ? t = setTimeout(function() {
				typeof n == "function" && n();
			}, a) : typeof n == "function" && n(), e = [];
		},
		animate: function(e, t, n, r) {
			if (r) {
				L(e, "transition", ""), L(e, "transform", "");
				var i = Kn(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
				e.animatingX = !!s, e.animatingY = !!c, L(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = lr(e), L(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), L(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
					L(e, "transition", ""), L(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
				}, r);
			}
		}
	};
}
function lr(e) {
	return e.offsetWidth;
}
function ur(e, t, n, r) {
	return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
}
function dr(e) {
	var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
	if (t ||= n && n[H], t) {
		var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
		window.CustomEvent && !Ar && !jr ? h = new CustomEvent(r, {
			bubbles: !0,
			cancelable: !0
		}) : (h = document.createEvent("Event"), h.initEvent(r, !0, !0)), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
		var v = In(In({}, m), Vr.getEventProperties(r, t));
		for (var y in v) h[y] = v[y];
		n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
	}
}
function B(e) {
	dr(In({
		putSortable: X,
		cloneEl: J,
		targetEl: W,
		rootEl: q,
		oldIndex: Kr,
		oldDraggableIndex: qr,
		newIndex: Y,
		newDraggableIndex: Jr
	}, e));
}
function V(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = zn({}, t), e[H] = this;
	var n = {
		group: null,
		sort: !0,
		disabled: !1,
		store: null,
		handle: null,
		draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
		swapThreshold: 1,
		invertSwap: !1,
		invertedSwapThreshold: null,
		removeCloneOnHide: !0,
		direction: function() {
			return yi(e, this.options);
		},
		ghostClass: "sortable-ghost",
		chosenClass: "sortable-chosen",
		dragClass: "sortable-drag",
		ignore: "a, img",
		filter: null,
		preventOnFilter: !0,
		animation: 0,
		easing: null,
		setData: function(e, t) {
			e.setData("Text", t.textContent);
		},
		dropBubble: !1,
		dragoverBubble: !1,
		dataIdAttr: "data-id",
		delay: 0,
		delayOnTouchOnly: !1,
		touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
		forceFallback: !1,
		fallbackClass: "sortable-fallback",
		fallbackOnBody: !1,
		fallbackTolerance: 0,
		fallbackOffset: {
			x: 0,
			y: 0
		},
		supportPointer: V.supportPointer !== !1 && "PointerEvent" in window && (!Nr || Pr),
		emptyInsertThreshold: 5
	};
	for (var r in Vr.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in Si(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = t.forceFallback ? !1 : _i, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? P(e, "pointerdown", this._onTapStart) : (P(e, "mousedown", this._onTapStart), P(e, "touchstart", this._onTapStart)), this.nativeDraggable && (P(e, "dragover", this), P(e, "dragenter", this)), Qr.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), zn(this, cr());
}
function fr(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function pr(e, t, n, r, i, a, o, s) {
	var c, l = e[H], u = l.options.onMove, d;
	return window.CustomEvent && !Ar && !jr ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event"), c.initEvent("move", !0, !0)), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || R(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function mr(e) {
	e.draggable = !1;
}
function hr() {
	fi = !1;
}
function gr(e, t, n) {
	var r = R(Xn(n.el, 0, n.options, !0)), i = sr(n.el, n.options, K), a = 10;
	return t ? e.clientX < i.left - a || e.clientY < r.top && e.clientX < r.right : e.clientY < i.top - a || e.clientY < r.bottom && e.clientX < r.left;
}
function _r(e, t, n) {
	var r = R(Zn(n.el, n.options.draggable)), i = sr(n.el, n.options, K), a = 10;
	return t ? e.clientX > i.right + a || e.clientY > r.bottom && e.clientX > r.left : e.clientY > i.bottom + a || e.clientX > r.right && e.clientY > r.top;
}
function vr(e, t, n, r, i, a, o, s) {
	var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
	if (!o) {
		if (s && ui < l * i) {
			if (!ci && (si === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (ci = !0), ci) f = !0;
			else if (si === 1 ? c < u + ui : c > d - ui) return -si;
		} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return yr(t);
	}
	return f ||= o, f && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
}
function yr(e) {
	return z(W) < z(e) ? 1 : -1;
}
function br(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function xr(e) {
	pi.length = 0;
	for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
		var r = t[n];
		r.checked && pi.push(r);
	}
}
function Sr(e) {
	return setTimeout(e, 0);
}
function Cr(e) {
	return clearTimeout(e);
}
function wr() {
	function e() {
		for (var e in this.defaults = {
			scroll: !0,
			forceAutoScrollFallback: !1,
			scrollSensitivity: 30,
			scrollSpeed: 10,
			bubbleScroll: !0
		}, this) e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
	}
	return e.prototype = {
		dragStarted: function(e) {
			var t = e.originalEvent;
			this.sortable.nativeDraggable ? P(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? P(document, "pointermove", this._handleFallbackAutoScroll) : t.touches ? P(document, "touchmove", this._handleFallbackAutoScroll) : P(document, "mousemove", this._handleFallbackAutoScroll);
		},
		dragOverCompleted: function(e) {
			var t = e.originalEvent;
			!this.options.dragOverBubble && !t.rootEl && this._handleAutoScroll(t);
		},
		drop: function() {
			this.sortable.nativeDraggable ? F(document, "dragover", this._handleAutoScroll) : (F(document, "pointermove", this._handleFallbackAutoScroll), F(document, "touchmove", this._handleFallbackAutoScroll), F(document, "mousemove", this._handleFallbackAutoScroll)), Er(), Tr(), ir();
		},
		nulling: function() {
			Mi = Oi = Di = ki = Ni = Ai = ji = null, Q.length = 0;
		},
		_handleFallbackAutoScroll: function(e) {
			this._handleAutoScroll(e, !0);
		},
		_handleAutoScroll: function(e, t) {
			var n = this, r = (e.touches ? e.touches[0] : e).clientX, i = (e.touches ? e.touches[0] : e).clientY, a = document.elementFromPoint(r, i);
			if (Mi = e, t || this.options.forceAutoScrollFallback || jr || Ar || Nr) {
				Pi(e, this.options, a, t);
				var o = er(a, !0);
				ki && (!Ni || r !== Ai || i !== ji) && (Ni && Er(), Ni = setInterval(function() {
					var a = er(document.elementFromPoint(r, i), !0);
					a !== o && (o = a, Tr()), Pi(e, n.options, a, t);
				}, 10), Ai = r, ji = i);
			} else {
				if (!this.options.bubbleScroll || er(a, !0) === Jn()) {
					Tr();
					return;
				}
				Pi(e, this.options, er(a, !1), !1);
			}
		}
	}, zn(e, {
		pluginName: "scroll",
		initializeByDefault: !0
	});
}
function Tr() {
	Q.forEach(function(e) {
		clearInterval(e.pid);
	}), Q = [];
}
function Er() {
	clearInterval(Ni);
}
function Dr() {}
function Or() {}
var kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, H, zr, Br, Vr, Hr, U, W, G, K, q, Ur, Wr, J, Gr, Kr, Y, qr, Jr, Yr, X, Xr, Zr, Qr, $r, ei, ti, ni, ri, ii, ai, oi, si, ci, li, ui, Z, di, fi, pi, mi, hi, gi, _i, vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Q, Di, Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii = t((() => {
	kr = "1.15.6", Ar = Hn(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), jr = Hn(/Edge/i), Mr = Hn(/firefox/i), Nr = Hn(/safari/i) && !Hn(/chrome/i) && !Hn(/android/i), Pr = Hn(/iP(ad|od|hone)/i), Fr = Hn(/chrome/i) && Hn(/android/i), Ir = {
		capture: !1,
		passive: !1
	}, Lr = /\s+/g, H = "Sortable" + (/* @__PURE__ */ new Date()).getTime(), zr = [], Br = { initializeByDefault: !0 }, Vr = {
		mount: function(e) {
			for (var t in Br) Br.hasOwnProperty(t) && !(t in e) && (e[t] = Br[t]);
			zr.forEach(function(t) {
				if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
			}), zr.push(e);
		},
		pluginEvent: function(e, t, n) {
			var r = this;
			this.eventCanceled = !1, n.cancel = function() {
				r.eventCanceled = !0;
			};
			var i = e + "Global";
			zr.forEach(function(r) {
				t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](In({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](In({ sortable: t }, n)));
			});
		},
		initializePlugins: function(e, t, n, r) {
			for (var i in zr.forEach(function(r) {
				var i = r.pluginName;
				if (!(!e.options[i] && !r.initializeByDefault)) {
					var a = new r(e, t, e.options);
					a.sortable = e, a.options = e.options, e[i] = a, zn(n, a.defaults);
				}
			}), e.options) if (e.options.hasOwnProperty(i)) {
				var a = this.modifyOption(e, i, e.options[i]);
				a !== void 0 && (e.options[i] = a);
			}
		},
		getEventProperties: function(e, t) {
			var n = {};
			return zr.forEach(function(r) {
				typeof r.eventProperties == "function" && zn(n, r.eventProperties.call(t[r.pluginName], e));
			}), n;
		},
		modifyOption: function(e, t, n) {
			var r;
			return zr.forEach(function(i) {
				e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
			}), r;
		}
	}, Hr = ["evt"], U = function(e, t) {
		var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = Vn(n, Hr);
		Vr.pluginEvent.bind(V)(e, t, In({
			dragEl: W,
			parentEl: G,
			ghostEl: K,
			rootEl: q,
			nextEl: Ur,
			lastDownEl: Wr,
			cloneEl: J,
			cloneHidden: Gr,
			dragStarted: ai,
			putSortable: X,
			activeSortable: V.active,
			originalEvent: r,
			oldIndex: Kr,
			oldDraggableIndex: qr,
			newIndex: Y,
			newDraggableIndex: Jr,
			hideGhostForTarget: Ci,
			unhideGhostForTarget: wi,
			cloneNowHidden: function() {
				Gr = !0;
			},
			cloneNowShown: function() {
				Gr = !1;
			},
			dispatchSortableEvent: function(e) {
				B({
					sortable: t,
					name: e,
					originalEvent: r
				});
			}
		}, i));
	}, Xr = !1, Zr = !1, Qr = [], ci = !1, li = !1, di = [], fi = !1, pi = [], mi = typeof document < "u", hi = Pr, gi = jr || Ar ? "cssFloat" : "float", _i = mi && !Fr && !Pr && "draggable" in document.createElement("div"), vi = function() {
		if (mi) {
			if (Ar) return !1;
			var e = document.createElement("x");
			return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
		}
	}(), yi = function(e, t) {
		var n = L(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = Xn(e, 0, t), a = Xn(e, 1, t), o = i && L(i), s = a && L(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + R(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + R(a).width;
		if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
		if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
		if (i && o.float && o.float !== "none") {
			var u = o.float === "left" ? "left" : "right";
			return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
		}
		return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[gi] === "none" || a && n[gi] === "none" && c + l > r) ? "vertical" : "horizontal";
	}, bi = function(e, t, n) {
		var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
		return r === o || i === s || r + a / 2 === o + c / 2;
	}, xi = function(e, t) {
		var n;
		return Qr.some(function(r) {
			var i = r[H].options.emptyInsertThreshold;
			if (!(!i || Zn(r))) {
				var a = R(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
				if (o && s) return n = r;
			}
		}), n;
	}, Si = function(e) {
		function t(e, n) {
			return function(r, i, a, o) {
				var s = r.options.group.name && i.options.group.name && r.options.group.name === i.options.group.name;
				if (e == null && (n || s)) return !0;
				if (e == null || e === !1) return !1;
				if (n && e === "clone") return e;
				if (typeof e == "function") return t(e(r, i, a, o), n)(r, i, a, o);
				var c = (n ? r : i).options.group.name;
				return e === !0 || typeof e == "string" && e === c || e.join && e.indexOf(c) > -1;
			};
		}
		var n = {}, r = e.group;
		(!r || Ln(r) != "object") && (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
	}, Ci = function() {
		!vi && K && L(K, "display", "none");
	}, wi = function() {
		!vi && K && L(K, "display", "");
	}, mi && !Fr && document.addEventListener("click", function(e) {
		if (Zr) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), Zr = !1, !1;
	}, !0), Ti = function(e) {
		if (W) {
			e = e.touches ? e.touches[0] : e;
			var t = xi(e.clientX, e.clientY);
			if (t) {
				var n = {};
				for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
				n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[H]._onDragOver(n);
			}
		}
	}, Ei = function(e) {
		W && W.parentNode[H]._isOutsideThisEl(e.target);
	}, V.prototype = {
		constructor: V,
		_isOutsideThisEl: function(e) {
			!this.el.contains(e) && e !== this.el && (oi = null);
		},
		_getDirection: function(e, t) {
			return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, W) : this.options.direction;
		},
		_onTapStart: function(e) {
			if (e.cancelable) {
				var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
				if (xr(n), !W && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && Nr && s && s.tagName.toUpperCase() === "SELECT") && (s = Gn(s, r.draggable, n, !1), !(s && s.animated) && Wr !== s)) {
					if (Kr = z(s), qr = z(s, r.draggable), typeof l == "function") {
						if (l.call(this, e, s, this)) {
							B({
								sortable: t,
								rootEl: c,
								name: "filter",
								targetEl: s,
								toEl: n,
								fromEl: n
							}), U("filter", t, { evt: e }), i && e.preventDefault();
							return;
						}
					} else if (l && (l = l.split(",").some(function(r) {
						if (r = Gn(c, r.trim(), n, !1), r) return B({
							sortable: t,
							rootEl: r,
							name: "filter",
							targetEl: s,
							fromEl: n,
							toEl: n
						}), U("filter", t, { evt: e }), !0;
					}), l)) {
						i && e.preventDefault();
						return;
					}
					r.handle && !Gn(c, r.handle, n, !1) || this._prepareDragStart(e, o, s);
				}
			}
		},
		_prepareDragStart: function(e, t, n) {
			var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
			if (n && !W && n.parentNode === i) {
				var c = R(n);
				if (q = i, W = n, G = W.parentNode, Ur = W.nextSibling, Wr = n, Yr = a.group, V.dragged = W, $r = {
					target: W,
					clientX: (t || e).clientX,
					clientY: (t || e).clientY
				}, ri = $r.clientX - c.left, ii = $r.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, W.style["will-change"] = "all", s = function() {
					if (U("delayEnded", r, { evt: e }), V.eventCanceled) {
						r._onDrop();
						return;
					}
					r._disableDelayedDragEvents(), !Mr && r.nativeDraggable && (W.draggable = !0), r._triggerDragStart(e, t), B({
						sortable: r,
						name: "choose",
						originalEvent: e
					}), I(W, a.chosenClass, !0);
				}, a.ignore.split(",").forEach(function(e) {
					qn(W, e.trim(), mr);
				}), P(o, "dragover", Ti), P(o, "mousemove", Ti), P(o, "touchmove", Ti), a.supportPointer ? (P(o, "pointerup", r._onDrop), !this.nativeDraggable && P(o, "pointercancel", r._onDrop)) : (P(o, "mouseup", r._onDrop), P(o, "touchend", r._onDrop), P(o, "touchcancel", r._onDrop)), Mr && this.nativeDraggable && (this.options.touchStartThreshold = 4, W.draggable = !0), U("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(jr || Ar))) {
					if (V.eventCanceled) {
						this._onDrop();
						return;
					}
					a.supportPointer ? (P(o, "pointerup", r._disableDelayedDrag), P(o, "pointercancel", r._disableDelayedDrag)) : (P(o, "mouseup", r._disableDelayedDrag), P(o, "touchend", r._disableDelayedDrag), P(o, "touchcancel", r._disableDelayedDrag)), P(o, "mousemove", r._delayedDragTouchMoveHandler), P(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && P(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
				} else s();
			}
		},
		_delayedDragTouchMoveHandler: function(e) {
			var t = e.touches ? e.touches[0] : e;
			Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
		},
		_disableDelayedDrag: function() {
			W && mr(W), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
		},
		_disableDelayedDragEvents: function() {
			var e = this.el.ownerDocument;
			F(e, "mouseup", this._disableDelayedDrag), F(e, "touchend", this._disableDelayedDrag), F(e, "touchcancel", this._disableDelayedDrag), F(e, "pointerup", this._disableDelayedDrag), F(e, "pointercancel", this._disableDelayedDrag), F(e, "mousemove", this._delayedDragTouchMoveHandler), F(e, "touchmove", this._delayedDragTouchMoveHandler), F(e, "pointermove", this._delayedDragTouchMoveHandler);
		},
		_triggerDragStart: function(e, t) {
			t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? P(document, "pointermove", this._onTouchMove) : t ? P(document, "touchmove", this._onTouchMove) : P(document, "mousemove", this._onTouchMove) : (P(W, "dragend", this), P(q, "dragstart", this._onDragStart));
			try {
				document.selection ? Sr(function() {
					document.selection.empty();
				}) : window.getSelection().removeAllRanges();
			} catch {}
		},
		_dragStarted: function(e, t) {
			if (Xr = !1, q && W) {
				U("dragStarted", this, { evt: t }), this.nativeDraggable && P(document, "dragover", Ei);
				var n = this.options;
				!e && I(W, n.dragClass, !1), I(W, n.ghostClass, !0), V.active = this, e && this._appendGhost(), B({
					sortable: this,
					name: "start",
					originalEvent: t
				});
			} else this._nulling();
		},
		_emulateDragOver: function() {
			if (ei) {
				this._lastX = ei.clientX, this._lastY = ei.clientY, Ci();
				for (var e = document.elementFromPoint(ei.clientX, ei.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(ei.clientX, ei.clientY), e !== t);) t = e;
				if (W.parentNode[H]._isOutsideThisEl(e), t) do {
					if (t[H]) {
						var n = void 0;
						if (n = t[H]._onDragOver({
							clientX: ei.clientX,
							clientY: ei.clientY,
							target: e,
							rootEl: t
						}), n && !this.options.dragoverBubble) break;
					}
					e = t;
				} while (t = Wn(t));
				wi();
			}
		},
		_onTouchMove: function(e) {
			if ($r) {
				var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = K && Kn(K, !0), o = K && a && a.a, s = K && a && a.d, c = hi && Z && Qn(Z), l = (i.clientX - $r.clientX + r.x) / (o || 1) + (c ? c[0] - di[0] : 0) / (o || 1), u = (i.clientY - $r.clientY + r.y) / (s || 1) + (c ? c[1] - di[1] : 0) / (s || 1);
				if (!V.active && !Xr) {
					if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
					this._onDragStart(e, !0);
				}
				if (K) {
					a ? (a.e += l - (ti || 0), a.f += u - (ni || 0)) : a = {
						a: 1,
						b: 0,
						c: 0,
						d: 1,
						e: l,
						f: u
					};
					var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
					L(K, "webkitTransform", d), L(K, "mozTransform", d), L(K, "msTransform", d), L(K, "transform", d), ti = l, ni = u, ei = i;
				}
				e.cancelable && e.preventDefault();
			}
		},
		_appendGhost: function() {
			if (!K) {
				var e = this.options.fallbackOnBody ? document.body : q, t = R(W, !0, hi, !0, e), n = this.options;
				if (hi) {
					for (Z = e; L(Z, "position") === "static" && L(Z, "transform") === "none" && Z !== document;) Z = Z.parentNode;
					Z !== document.body && Z !== document.documentElement ? (Z === document && (Z = Jn()), t.top += Z.scrollTop, t.left += Z.scrollLeft) : Z = Jn(), di = Qn(Z);
				}
				K = W.cloneNode(!0), I(K, n.ghostClass, !1), I(K, n.fallbackClass, !0), I(K, n.dragClass, !0), L(K, "transition", ""), L(K, "transform", ""), L(K, "box-sizing", "border-box"), L(K, "margin", 0), L(K, "top", t.top), L(K, "left", t.left), L(K, "width", t.width), L(K, "height", t.height), L(K, "opacity", "0.8"), L(K, "position", hi ? "absolute" : "fixed"), L(K, "zIndex", "100000"), L(K, "pointerEvents", "none"), V.ghost = K, e.appendChild(K), L(K, "transform-origin", ri / parseInt(K.style.width) * 100 + "% " + ii / parseInt(K.style.height) * 100 + "%");
			}
		},
		_onDragStart: function(e, t) {
			var n = this, r = e.dataTransfer, i = n.options;
			if (U("dragStart", this, { evt: e }), V.eventCanceled) {
				this._onDrop();
				return;
			}
			U("setupClone", this), V.eventCanceled || (J = or(W), J.removeAttribute("id"), J.draggable = !1, J.style["will-change"] = "", this._hideClone(), I(J, this.options.chosenClass, !1), V.clone = J), n.cloneId = Sr(function() {
				U("clone", n), !V.eventCanceled && (n.options.removeCloneOnHide || q.insertBefore(J, W), n._hideClone(), B({
					sortable: n,
					name: "clone"
				}));
			}), !t && I(W, i.dragClass, !0), t ? (Zr = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (F(document, "mouseup", n._onDrop), F(document, "touchend", n._onDrop), F(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, W)), P(document, "drop", n), L(W, "transform", "translateZ(0)")), Xr = !0, n._dragStartId = Sr(n._dragStarted.bind(n, t, e)), P(document, "selectstart", n), ai = !0, window.getSelection().removeAllRanges(), Nr && L(document.body, "user-select", "none");
		},
		_onDragOver: function(e) {
			var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = V.active, l = Yr === s, u = o.sort, d = X || c, f, p = this, m = !1;
			if (fi) return;
			function h(o, s) {
				U(o, p, In({
					evt: e,
					isOwner: l,
					axis: f ? "vertical" : "horizontal",
					revert: a,
					dragRect: r,
					targetRect: i,
					canSort: u,
					fromSortable: d,
					target: n,
					completed: _,
					onMove: function(n, i) {
						return pr(q, t, W, r, n, R(n), e, i);
					},
					changed: v
				}, s));
			}
			function g() {
				h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
			}
			function _(r) {
				return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (I(W, X ? X.options.ghostClass : c.options.ghostClass, !1), I(W, o.ghostClass, !0)), X !== p && p !== V.active ? X = p : p === V.active && X && (X = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
					h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
				}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === W && !W.animated || n === t && !n.animated) && (oi = null), !o.dragoverBubble && !e.rootEl && n !== document && (W.parentNode[H]._isOutsideThisEl(e.target), !r && Ti(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
			}
			function v() {
				Y = z(W), Jr = z(W, o.draggable), B({
					sortable: p,
					name: "change",
					toEl: t,
					newIndex: Y,
					newDraggableIndex: Jr,
					originalEvent: e
				});
			}
			if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = Gn(n, o.draggable, t, !0), h("dragOver"), V.eventCanceled) return m;
			if (W.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
			if (Zr = !1, c && !o.disabled && (l ? u || (a = G !== q) : X === this || (this.lastPutMode = Yr.checkPull(this, c, W, e)) && s.checkPut(this, c, W, e))) {
				if (f = this._getDirection(e, n) === "vertical", r = R(W), h("dragOverValid"), V.eventCanceled) return m;
				if (a) return G = q, g(), this._hideClone(), h("revert"), V.eventCanceled || (Ur ? q.insertBefore(W, Ur) : q.appendChild(W)), _(!0);
				var y = Zn(t, o.draggable);
				if (!y || _r(e, f, this) && !y.animated) {
					if (y === W) return _(!1);
					if (y && t === e.target && (n = y), n && (i = R(n)), pr(q, t, W, r, n, i, e, !!n) !== !1) return g(), y && y.nextSibling ? t.insertBefore(W, y.nextSibling) : t.appendChild(W), G = t, v(), _(!0);
				} else if (y && gr(e, f, this)) {
					var b = Xn(t, 0, o, !0);
					if (b === W) return _(!1);
					if (n = b, i = R(n), pr(q, t, W, r, n, i, e, !1) !== !1) return g(), t.insertBefore(W, b), G = t, v(), _(!0);
				} else if (n.parentNode === t) {
					i = R(n);
					var x = 0, ee, te = W.parentNode !== t, S = !bi(W.animated && W.toRect || r, n.animated && n.toRect || i, f), C = f ? "top" : "left", w = Yn(n, "top", "top") || Yn(W, "top", "top"), ne = w ? w.scrollTop : void 0;
					oi !== n && (ee = i[C], ci = !1, li = !S && o.invertSwap || te), x = vr(e, n, i, f, S ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, li, oi === n);
					var T;
					if (x !== 0) {
						var re = z(W);
						do
							re -= x, T = G.children[re];
						while (T && (L(T, "display") === "none" || T === K));
					}
					if (x === 0 || T === n) return _(!1);
					oi = n, si = x;
					var ie = n.nextElementSibling, ae = !1;
					ae = x === 1;
					var oe = pr(q, t, W, r, n, i, e, ae);
					if (oe !== !1) return (oe === 1 || oe === -1) && (ae = oe === 1), fi = !0, setTimeout(hr, 30), g(), ae && !ie ? t.appendChild(W) : n.parentNode.insertBefore(W, ae ? ie : n), w && ar(w, 0, ne - w.scrollTop), G = W.parentNode, ee !== void 0 && !li && (ui = Math.abs(ee - R(n)[C])), v(), _(!0);
				}
				if (t.contains(W)) return _(!1);
			}
			return !1;
		},
		_ignoreWhileAnimating: null,
		_offMoveEvents: function() {
			F(document, "mousemove", this._onTouchMove), F(document, "touchmove", this._onTouchMove), F(document, "pointermove", this._onTouchMove), F(document, "dragover", Ti), F(document, "mousemove", Ti), F(document, "touchmove", Ti);
		},
		_offUpEvents: function() {
			var e = this.el.ownerDocument;
			F(e, "mouseup", this._onDrop), F(e, "touchend", this._onDrop), F(e, "pointerup", this._onDrop), F(e, "pointercancel", this._onDrop), F(e, "touchcancel", this._onDrop), F(document, "selectstart", this);
		},
		_onDrop: function(e) {
			var t = this.el, n = this.options;
			if (Y = z(W), Jr = z(W, n.draggable), U("drop", this, { evt: e }), G = W && W.parentNode, Y = z(W), Jr = z(W, n.draggable), V.eventCanceled) {
				this._nulling();
				return;
			}
			Xr = !1, li = !1, ci = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Cr(this.cloneId), Cr(this._dragStartId), this.nativeDraggable && (F(document, "drop", this), F(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Nr && L(document.body, "user-select", ""), L(W, "transform", ""), e && (ai && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), K && K.parentNode && K.parentNode.removeChild(K), (q === G || X && X.lastPutMode !== "clone") && J && J.parentNode && J.parentNode.removeChild(J), W && (this.nativeDraggable && F(W, "dragend", this), mr(W), W.style["will-change"] = "", ai && !Xr && I(W, X ? X.options.ghostClass : this.options.ghostClass, !1), I(W, this.options.chosenClass, !1), B({
				sortable: this,
				name: "unchoose",
				toEl: G,
				newIndex: null,
				newDraggableIndex: null,
				originalEvent: e
			}), q === G ? Y !== Kr && Y >= 0 && (B({
				sortable: this,
				name: "update",
				toEl: G,
				originalEvent: e
			}), B({
				sortable: this,
				name: "sort",
				toEl: G,
				originalEvent: e
			})) : (Y >= 0 && (B({
				rootEl: G,
				name: "add",
				toEl: G,
				fromEl: q,
				originalEvent: e
			}), B({
				sortable: this,
				name: "remove",
				toEl: G,
				originalEvent: e
			}), B({
				rootEl: G,
				name: "sort",
				toEl: G,
				fromEl: q,
				originalEvent: e
			}), B({
				sortable: this,
				name: "sort",
				toEl: G,
				originalEvent: e
			})), X && X.save()), V.active && ((Y == null || Y === -1) && (Y = Kr, Jr = qr), B({
				sortable: this,
				name: "end",
				toEl: G,
				originalEvent: e
			}), this.save()))), this._nulling();
		},
		_nulling: function() {
			U("nulling", this), q = W = G = K = Ur = J = Wr = Gr = $r = ei = ai = Y = Jr = Kr = qr = oi = si = X = Yr = V.dragged = V.ghost = V.clone = V.active = null, pi.forEach(function(e) {
				e.checked = !0;
			}), pi.length = ti = ni = 0;
		},
		handleEvent: function(e) {
			switch (e.type) {
				case "drop":
				case "dragend":
					this._onDrop(e);
					break;
				case "dragenter":
				case "dragover":
					W && (this._onDragOver(e), fr(e));
					break;
				case "selectstart":
					e.preventDefault();
					break;
			}
		},
		toArray: function() {
			for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], Gn(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || br(t));
			return e;
		},
		sort: function(e, t) {
			var n = {}, r = this.el;
			this.toArray().forEach(function(e, t) {
				var i = r.children[t];
				Gn(i, this.options.draggable, r, !1) && (n[e] = i);
			}, this), t && this.captureAnimationState(), e.forEach(function(e) {
				n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
			}), t && this.animateAll();
		},
		save: function() {
			var e = this.options.store;
			e && e.set && e.set(this);
		},
		closest: function(e, t) {
			return Gn(e, t || this.options.draggable, this.el, !1);
		},
		option: function(e, t) {
			var n = this.options;
			if (t === void 0) return n[e];
			var r = Vr.modifyOption(this, e, t);
			r === void 0 ? n[e] = t : n[e] = r, e === "group" && Si(n);
		},
		destroy: function() {
			U("destroy", this);
			var e = this.el;
			e[H] = null, F(e, "mousedown", this._onTapStart), F(e, "touchstart", this._onTapStart), F(e, "pointerdown", this._onTapStart), this.nativeDraggable && (F(e, "dragover", this), F(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
				e.removeAttribute("draggable");
			}), this._onDrop(), this._disableDelayedDragEvents(), Qr.splice(Qr.indexOf(this.el), 1), this.el = e = null;
		},
		_hideClone: function() {
			if (!Gr) {
				if (U("hideClone", this), V.eventCanceled) return;
				L(J, "display", "none"), this.options.removeCloneOnHide && J.parentNode && J.parentNode.removeChild(J), Gr = !0;
			}
		},
		_showClone: function(e) {
			if (e.lastPutMode !== "clone") {
				this._hideClone();
				return;
			}
			if (Gr) {
				if (U("showClone", this), V.eventCanceled) return;
				W.parentNode == q && !this.options.group.revertClone ? q.insertBefore(J, W) : Ur ? q.insertBefore(J, Ur) : q.appendChild(J), this.options.group.revertClone && this.animate(W, J), L(J, "display", ""), Gr = !1;
			}
		}
	}, mi && P(document, "touchmove", function(e) {
		(V.active || Xr) && e.cancelable && e.preventDefault();
	}), V.utils = {
		on: P,
		off: F,
		css: L,
		find: qn,
		is: function(e, t) {
			return !!Gn(e, t, e, !1);
		},
		extend: tr,
		throttle: rr,
		closest: Gn,
		toggleClass: I,
		clone: or,
		index: z,
		nextTick: Sr,
		cancelNextTick: Cr,
		detectDirection: yi,
		getChild: Xn,
		expando: H
	}, V.get = function(e) {
		return e[H];
	}, V.mount = function() {
		var e = [...arguments];
		e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
			if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
			e.utils && (V.utils = In(In({}, V.utils), e.utils)), Vr.mount(e);
		});
	}, V.create = function(e, t) {
		return new V(e, t);
	}, V.version = kr, Q = [], ki = !1, Pi = rr(function(e, t, n, r) {
		if (t.scroll) {
			var i = (e.touches ? e.touches[0] : e).clientX, a = (e.touches ? e.touches[0] : e).clientY, o = t.scrollSensitivity, s = t.scrollSpeed, c = Jn(), l = !1, u;
			Oi !== n && (Oi = n, Tr(), Di = t.scroll, u = t.scrollFn, Di === !0 && (Di = er(n, !0)));
			var d = 0, f = Di;
			do {
				var p = f, m = R(p), h = m.top, g = m.bottom, _ = m.left, v = m.right, y = m.width, b = m.height, x = void 0, ee = void 0, te = p.scrollWidth, S = p.scrollHeight, C = L(p), w = p.scrollLeft, ne = p.scrollTop;
				p === c ? (x = y < te && (C.overflowX === "auto" || C.overflowX === "scroll" || C.overflowX === "visible"), ee = b < S && (C.overflowY === "auto" || C.overflowY === "scroll" || C.overflowY === "visible")) : (x = y < te && (C.overflowX === "auto" || C.overflowX === "scroll"), ee = b < S && (C.overflowY === "auto" || C.overflowY === "scroll"));
				var T = x && (Math.abs(v - i) <= o && w + y < te) - (Math.abs(_ - i) <= o && !!w), re = ee && (Math.abs(g - a) <= o && ne + b < S) - (Math.abs(h - a) <= o && !!ne);
				if (!Q[d]) for (var ie = 0; ie <= d; ie++) Q[ie] || (Q[ie] = {});
				(Q[d].vx != T || Q[d].vy != re || Q[d].el !== p) && (Q[d].el = p, Q[d].vx = T, Q[d].vy = re, clearInterval(Q[d].pid), (T != 0 || re != 0) && (l = !0, Q[d].pid = setInterval(function() {
					r && this.layer === 0 && V.active._onTouchMove(Mi);
					var t = Q[this.layer].vy ? Q[this.layer].vy * s : 0, n = Q[this.layer].vx ? Q[this.layer].vx * s : 0;
					typeof u == "function" && u.call(V.dragged.parentNode[H], n, t, e, Mi, Q[this.layer].el) !== "continue" || ar(Q[this.layer].el, n, t);
				}.bind({ layer: d }), 24))), d++;
			} while (t.bubbleScroll && f !== c && (f = er(f, !1)));
			ki = l;
		}
	}, 30), Fi = function(e) {
		var t = e.originalEvent, n = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, o = e.hideGhostForTarget, s = e.unhideGhostForTarget;
		if (t) {
			var c = n || i;
			o();
			var l = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(l.clientX, l.clientY);
			s(), c && !c.el.contains(u) && (a("spill"), this.onSpill({
				dragEl: r,
				putSortable: n
			}));
		}
	}, Dr.prototype = {
		startIndex: null,
		dragStart: function(e) {
			this.startIndex = e.oldDraggableIndex;
		},
		onSpill: function(e) {
			var t = e.dragEl, n = e.putSortable;
			this.sortable.captureAnimationState(), n && n.captureAnimationState();
			var r = Xn(this.sortable.el, this.startIndex, this.options);
			r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
		},
		drop: Fi
	}, zn(Dr, { pluginName: "revertOnSpill" }), Or.prototype = {
		onSpill: function(e) {
			var t = e.dragEl, n = e.putSortable || this.sortable;
			n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
		},
		drop: Fi
	}, zn(Or, { pluginName: "removeOnSpill" }), V.mount(new wr()), V.mount(Or, Dr);
})), Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki = t((() => {
	ne(), pe(), $e(), j(), Ri = .4, zi = class {
		constructor() {
			this.handlers = [], this.toolbarConnected = (e) => {
				this.toolbar = e, this.reactionDisposer = a(() => de.toolbarExpandMode.value ?? M.getToolbarExpandMode(), (e, t) => {
					if (!this.toolbar) return;
					if (t) {
						let e = this.handlers.find((e) => e.getMode() === t);
						e && e.onDeactivate(this.toolbar);
					}
					let n = this.handlers.find((t) => t.getMode() === e);
					n && (this.activeExpandModeHandler = n, this.activeExpandModeHandler.onActivate(this.toolbar));
				}, { fireImmediately: !0 });
			}, this.toolbarDisconnected = () => {
				this.activeExpandModeHandler && this.toolbar && this.activeExpandModeHandler.onDeactivate(this.toolbar), this.reactionDisposer && this.reactionDisposer(), this.toolbar = void 0;
			}, this.devToolsPopoverOpenClosedChanged = (e) => {
				this.activeExpandModeHandler && this.activeExpandModeHandler.devToolsPopoverOpenClosedChanged(e);
			}, this.handlers.push(new Vi()), this.handlers.push(new Hi()), this.handlers.push(new Ui()), this.handlers.push(new Wi()), this.handlers.push(new Gi());
		}
	}, Bi = class {
		constructor() {
			this.isDevToolsPopoverOpen = !1;
		}
		devToolsPopoverOpenClosedChanged(e) {
			this.isDevToolsPopoverOpen = e;
		}
		getIdleWidth(e) {
			let t = e.radioGroup, n = Number.parseFloat(getComputedStyle(document.documentElement).fontSize), r = Number.parseFloat(getComputedStyle(t).getPropertyValue("--copilot-size-md")) * n;
			return n * .125 * 2 + r;
		}
		shrink() {
			this.toolbar && (this.isDevToolsPopoverOpen || (this.updateToolbarOpacity(!0), this.toolbar.setPlayModeIconProgress(0), this.toolbar.radioGroup.style.width = `${this.getIdleWidth(this.toolbar)}px`, this.toolbar.updateToolbarTotalWidth(), this.toolbar.removeAttribute("modes-expanded")));
		}
		updateToolbarOpacity(e) {
			this.toolbar && (e ? this.toolbar.style.opacity = `${Ri}` : this.toolbar.style.opacity = "1");
		}
	}, Vi = class e extends Bi {
		constructor(...t) {
			super(...t), this.lastDocumentMouseClientX = 0, this.lastDocumentMouseClientY = 0, this.ticking = !1, this.handlePointerProximity = (e) => {
				this.toolbar && (this.lastDocumentMouseClientX = e.clientX, this.lastDocumentMouseClientY = e.clientY, this.ticking ||= (requestAnimationFrame(() => {
					this.ticking = !1;
					let e = this.toolbar;
					if (e) {
						if (e.isDragging || e.matches(":hover") || e.matches(":focus-within") || this.isDevToolsPopoverOpen) {
							e.expandRadioButtons();
							return;
						}
						if (A.activeMode !== "play") {
							e.expandRadioButtons();
							return;
						}
						this.updateRadioButtonExpandAndStylingByPointerLocation(this.lastDocumentMouseClientX, this.lastDocumentMouseClientY);
					}
				}), !0));
			}, this.updateRadioButtonExpandAndStylingByPointerLocation = (t, n) => {
				if (!this.toolbar) return;
				if (A.activeMode !== "play" && !this.toolbar.hasAttribute("modes-expanded")) {
					this.toolbar.expandRadioButtons();
					return;
				}
				let r = this.toolbar.radioGroup, i = r.style.width, a = this.toolbar.getBoundingClientRect(), o = Math.max(a.left - t, 0, t - a.right), s = Math.max(a.top - n, 0, n - a.bottom), c = Math.max(0, 1 - Math.hypot(o, s) / e.PROXIMITY_RADIUS), l = Number.parseFloat(getComputedStyle(r).getPropertyValue("--copilot-toolbar-mode-width")), u = this.getIdleWidth(this.toolbar), d = Ri + (1 - Ri) * c;
				this.toolbar.style.opacity = d.toFixed(2), this.toolbar.setPlayModeIconProgress(c);
				let f = u + (l - u) * c;
				r.style.width = `${f.toFixed(2)}px`, i !== r.style.width && this.toolbar.updateToolbarTotalWidth(), this.toolbar.toggleAttribute("modes-expanded", f === l);
			};
		}
		onActivate(e) {
			this.toolbar = e, this.activeModeReactionDisposer = a(() => A.activeMode, () => {
				A.activeMode !== "play" && this.toolbar ? (this.updateToolbarOpacity(!1), this.toolbar.expandRadioButtons()) : this.updateRadioButtonExpandAndStylingByPointerLocation(this.lastDocumentMouseClientX, this.lastDocumentMouseClientY);
			}, { fireImmediately: !0 }), document.addEventListener("mousemove", this.handlePointerProximity);
		}
		getMode() {
			return "proximity";
		}
		onDeactivate(e) {
			document.removeEventListener("mousemove", this.handlePointerProximity), this.activeModeReactionDisposer && this.activeModeReactionDisposer();
		}
		devToolsPopoverOpenClosedChanged(e) {
			super.devToolsPopoverOpenClosedChanged(e), this.isDevToolsPopoverOpen || this.updateRadioButtonExpandAndStylingByPointerLocation(this.lastDocumentMouseClientX, this.lastDocumentMouseClientY);
		}
	}, Li = Vi, Li.PROXIMITY_RADIUS = 180, Hi = class extends Bi {
		constructor(...e) {
			super(...e), this.mouseLeft = !1, this.handleMouseOverEvent = (e) => {
				this.toolbar && (this.mouseLeft = !1, this.toolbar.expandRadioButtons(), this.toolbar.updateToolbarTotalWidth());
			}, this.handleMouseLeaveEvent = (e) => {
				this.mouseLeft = !0, A.activeMode === "play" && this.shrink();
			};
		}
		getMode() {
			return "hover";
		}
		onActivate(e) {
			this.toolbar = e, e.addEventListener("mouseover", this.handleMouseOverEvent), e.addEventListener("mouseleave", this.handleMouseLeaveEvent), this.activeModeReactionDisposer = a(() => A.activeMode, () => {
				this.updateByCopilotActiveMode();
			}, { fireImmediately: !0 });
		}
		updateByCopilotActiveMode() {
			A.activeMode === "play" ? this.shrink() : this.toolbar?.expandRadioButtons();
		}
		onDeactivate(e) {
			this.toolbar = e, e.removeEventListener("mouseover", this.handleMouseOverEvent), e.removeEventListener("mouseleave", this.handleMouseLeaveEvent);
		}
		devToolsPopoverOpenClosedChanged(e) {
			super.devToolsPopoverOpenClosedChanged(e), this.mouseLeft && this.shrink();
		}
	}, Ui = class extends Bi {
		constructor(...e) {
			super(...e), this.onPlayClickAction = "expand", this.handleClick = (e) => {
				if (A.activeMode === "play" && e.target && e.target instanceof HTMLElement) {
					let t = e.target.closest("vaadin-radio-button");
					t?.dataset.mode && (t.dataset.mode === "play" ? this.onPlayClickAction === "expand" ? (this.toolbar?.expandRadioButtons(), this.onPlayClickAction = "collapse") : (this.shrink(), this.onPlayClickAction = "expand") : (this.toolbar?.expandRadioButtons(), this.onPlayClickAction = "collapse"));
				}
			};
		}
		getMode() {
			return "click";
		}
		onActivate(e) {
			this.toolbar = e, e.addEventListener("click", this.handleClick), requestAnimationFrame(() => {
				this.updateByCopilotActiveMode();
			}), this.activeModeReactionDisposer = a(() => A.activeMode, () => {
				this.updateByCopilotActiveMode();
			}, { fireImmediately: !0 });
		}
		onDeactivate(e) {
			e.removeEventListener("click", this.handleClick), this.toolbar = void 0, this.activeModeReactionDisposer && this.activeModeReactionDisposer();
		}
		updateByCopilotActiveMode() {
			A.activeMode === "play" ? (this.shrink(), this.onPlayClickAction = "expand") : this.toolbar?.expandRadioButtons();
		}
		devToolsPopoverOpenClosedChanged(e) {
			super.devToolsPopoverOpenClosedChanged(e), this.updateToolbarOpacity(!e);
		}
	}, Wi = class extends Bi {
		getMode() {
			return "always";
		}
		onActivate(e) {
			this.toolbar = e, e.expandRadioButtons();
		}
		onDeactivate(e) {}
	}, Gi = class extends Bi {
		constructor(...e) {
			super(...e), this.handleMouseOverListener = (e) => {
				this.toolbar && this.updateToolbarOpacity(!1);
			}, this.handleMouseLeaveListener = (e) => {
				this.toolbar && this.updateToolbarOpacity(!0);
			};
		}
		getMode() {
			return "never";
		}
		onActivate(e) {
			this.toolbar = e, A.setActiveMode("play", !0), e.addEventListener("mouseover", this.handleMouseOverListener), e.addEventListener("mouseleave", this.handleMouseLeaveListener), this.shrink();
		}
		onDeactivate(e) {
			this.toolbar && (e.removeEventListener("mouseover", this.handleMouseOverListener), e.removeEventListener("mouseleave", this.handleMouseLeaveListener));
		}
	};
})), qi, Ji, Yi, Xi = t((() => {
	ye(), ge(), j(), w(), be(), _t(), y(), r(), Ii(), Oe(), Ee(), He(), ue(), Ki(), $e(), ct(), et(), T(), Me(), dt(), _e(), Yi = (qi = class extends ve {
		constructor(...e) {
			super(...e), this.sortableInitialized = !1, this.modeRadioButtonItems = [], this.devToolsDataLoading = !1, this.devToolsDataLoaded = !1, this.isDragging = !1, this.dragPreparing = !1, this.dragStartX = 0, this.dragStartY = 0, this.toolbarStartRight = 0, this.toolbarStartTop = 0, this.wasDraggedInLastInteraction = !1, this.dragThreshold = 5, this.expandModeHandler = new zi(), this.transitionStart = (e) => {
				e.propertyName === "width" && this.setAttribute(Ji.TRANSITION_STATUS_ATTR_KEY, "started");
			}, this.transitionEnd = (e) => {
				e.propertyName === "width" && (this.setAttribute(Ji.TRANSITION_STATUS_ATTR_KEY, "ended"), this.constrainToViewport());
			}, this.handleMouseDown = (e) => {
				if (e.button !== 0) return;
				let t = this.querySelector("#devtools-button");
				if (!t || !(e.target instanceof Node) || !t.contains(e.target)) return;
				this.dragPreparing = !0, this.dragStartX = e.clientX, this.dragStartY = e.clientY;
				let n = this.getBoundingClientRect();
				this.toolbarStartRight = window.innerWidth - n.right, this.toolbarStartTop = n.top, document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("mouseup", this.handleMouseUp);
			}, this.handleMouseMove = (e) => {
				if (!this.dragPreparing && !this.isDragging) return;
				let t = e.clientX - this.dragStartX, n = e.clientY - this.dragStartY, r = Math.sqrt(t * t + n * n);
				if (this.dragPreparing && r > this.dragThreshold && (this.isDragging = !0, this.dragPreparing = !1, this.style.transition = "none"), this.isDragging) {
					let e = this.toolbarStartRight - t, r = this.toolbarStartTop + n, i = this.getBoundingClientRect(), a = i.width, o = i.height;
					e = Math.max(0, e), window.innerWidth - e - a < 0 && (e = window.innerWidth - a), r = Math.max(0, r);
					let s = window.innerHeight - o;
					r = Math.min(r, s), this.style.right = `${e}px`, this.style.top = `${r}px`, this.style.bottom = "auto", this.style.left = "auto";
				}
			}, this.handleMouseUp = () => {
				let e = this.isDragging;
				if (this.isDragging = !1, this.dragPreparing = !1, this.wasDraggedInLastInteraction = e, e) {
					this.style.transition = "";
					let e = this.getBoundingClientRect(), t = window.innerWidth - e.right, n = e.top;
					fe.saveToolbarPosition(t, n);
				}
				document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), setTimeout(() => {
					this.wasDraggedInLastInteraction = !1;
				}, 10);
			}, this.handleClick = (e) => {
				this.wasDraggedInLastInteraction && (e.stopPropagation(), e.preventDefault());
			}, this.handleWindowResize = () => {
				this.constrainToViewport(!0);
			}, this.expandRadioButtons = () => {
				if (this.hasAttribute("modes-expanded")) return;
				let e = this.radioGroup.style.width;
				this.style.opacity = "1", this.setPlayModeIconProgress(1);
				let t = Number.parseFloat(getComputedStyle(this.radioGroup).getPropertyValue("--copilot-toolbar-mode-width"));
				this.radioGroup.style.width = `${t.toFixed(2)}px`, e !== this.radioGroup.style.width && this.updateToolbarTotalWidth(), this.toggleAttribute("modes-expanded", !0);
			}, this.onSortEndEvent = (e, t, n) => {
				if (!(e.item instanceof HTMLElement)) return;
				let r = e.item.dataset.panelTag;
				if (!r || !O.getPanelByTag(r)) return;
				let i = this.getOrderByTag(t);
				O.reOrderPanels(i, n);
			}, this.renderPrivatePluginCdnError = () => m`
      <vaadin-button
        id="cdn-error-btn"
        theme="tertiary"
        class="self-start w-fit h-full"
        @click="${(e) => {
				e.stopPropagation(), this.showTroubleshooting();
			}}">
        <vaadin-tooltip slot="tooltip" text="Click here for troubleshooting"></vaadin-tooltip>
        <div class="flex flex-row flex-shrink-0 gap-2">
          <vaadin-icon style="color: var(--error-color);" .svg="${C.warning}"></vaadin-icon>
          <div class="flex flex-col flex-shrink-0 whitespace-nowrap">
            <div>Unable to load plugins from the CDN</div>
          </div>
        </div>
      </vaadin-button>
    `;
		}
		connectedCallback() {
			super.connectedCallback(), this.popover = "manual", this.setPlayModeIconProgress(1), this.modeRadioButtonItems = Object.entries(je).map(([e, t]) => ({
				value: e,
				label: t.label,
				order: t.toolbarOrder,
				icon: t.toolbarIcon
			})), this.modeRadioButtonItems.sort((e, t) => e.order - t.order), this.classList.add("backdrop-blur-sm", "bg-gray-1", "dark:bg-gray-5", "border-0", "bottom-4", "duration-300", "end-4", "fixed", "flex", "justify-end", "m-0", "overflow-hidden", "p-1", "pointer-events-auto", "ring", "rounded-toolbar", "shadow-xl", "start-auto", "top-auto", "transition-all", "z-100");
			let e = fe.getToolbarPosition();
			if (e) {
				let t = e.right, n = e.top;
				this.style.right = `${t}px`, this.style.top = `${n}px`, this.style.bottom = "auto", this.style.left = "auto";
			}
			this.addEventListener("transitionstart", this.transitionStart), this.addEventListener("transitionend", this.transitionEnd), this.addEventListener("mousedown", this.handleMouseDown), this.addEventListener("click", this.handleClick, !0), window.addEventListener("resize", this.handleWindowResize), this.reaction(() => A.userInfo, () => {
				A.userInfo && this.devToolsPopover && this.devToolsPopover.requestContentUpdate();
			}), this.reaction(() => M.getSelectedSize(), () => {
				requestAnimationFrame(() => {
					let e = this.radioGroup;
					if (this.hasAttribute("modes-expanded")) {
						let t = Number.parseFloat(getComputedStyle(e).getPropertyValue("--copilot-toolbar-mode-width"));
						e.style.width = `${t.toFixed(2)}px`;
					} else {
						let t = Number.parseFloat(getComputedStyle(document.documentElement).fontSize), n = Number.parseFloat(getComputedStyle(e).getPropertyValue("--copilot-size-md")) * t;
						e.style.width = `${(t * .125 * 2 + n).toFixed(2)}px`;
					}
					this.updateToolbarTotalWidth();
				});
			}, { fireImmediately: !0 }), this.reaction(() => A.activeMode, () => {
				this.queryModeRadioButtons().forEach((e) => {
					let t = e;
					t._setFocused && t._setFocused(!1);
				});
				let e = this.queryRadioButtonForMode(A.activeMode);
				e?._setFocused && e._setFocused(!0);
			});
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this.removeEventListener("transitionstart", this.transitionStart), this.removeEventListener("transitionend", this.transitionEnd), this.removeEventListener("mousedown", this.handleMouseDown), this.removeEventListener("click", this.handleClick, !0), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), window.removeEventListener("resize", this.handleWindowResize), this.expandModeHandler.toolbarDisconnected();
		}
		constrainToViewport(e = !1) {
			if (!this.style.right || this.style.right === "") return;
			let t = this.getBoundingClientRect(), n = t.width, r = t.height;
			if (n === 0 || r === 0) return;
			let i = parseFloat(this.style.right), a = parseFloat(this.style.top || "0"), o = i, s = a;
			i = Math.max(0, i), window.innerWidth - i - n < 0 && (i = window.innerWidth - n), a = Math.max(0, a);
			let c = window.innerHeight - r;
			a = Math.min(a, c), this.style.right = `${i}px`, this.style.top = `${a}px`, e && (i !== o || a !== s) && fe.saveToolbarPosition(i, a);
		}
		createRenderRoot() {
			return this;
		}
		firstUpdated(e) {
			super.firstUpdated(e), this.expandModeHandler.toolbarConnected(this);
		}
		updated(e) {
			super.updated(e), this.updateToolbarTotalWidth(), this.modePanelIconContainer && !this.sortableInitialized && (new V(this.modePanelIconContainer, {
				animation: 150,
				draggable: ".panel-icon-button",
				onStart: (e) => {
					A.setToolbarPanelIconDragging(!0);
				},
				onEnd: (e) => {
					A.setToolbarPanelIconDragging(!1), this.modePanelIconContainer && this.onSortEndEvent(e, this.modePanelIconContainer, A.activeMode);
				}
			}), this.sortableInitialized = !0);
		}
		updateToolbarTotalWidth() {
			let e = i();
			this.classList.add("transition-none");
			let t = [...this.querySelectorAll("#mode-panel-icon-container, #mode-icon-container, #common-mode-panel-icon-container")].reduce((e, t) => e + t.offsetWidth, 0);
			this.style.width = `${t}px`, e || this.classList.remove("transition-none");
		}
		setPlayModeIconProgress(e) {
			let t = Math.min(1, Math.max(0, e));
			this.style.setProperty(Ji.PLAY_MODE_ICON_PROGRESS_CSS_VAR, t.toFixed(2));
		}
		render() {
			let e = O.panels, t = ut(), n = pt();
			return m`
      <style>
        .toolbar-play-mode-icon-stack {
          display: grid;
          place-items: center;
        }

        .toolbar-play-mode-icon-stack > vaadin-icon {
          grid-area: 1 / 1;
          transition: opacity 300ms ease;
        }

        .toolbar-play-mode-icon--play {
          opacity: var(${Ji.PLAY_MODE_ICON_PROGRESS_CSS_VAR}, 1);
        }

        .toolbar-play-mode-icon--vaadin {
          opacity: calc(1 - var(${Ji.PLAY_MODE_ICON_PROGRESS_CSS_VAR}, 1));
        }
      </style>
      <div class="flex pe-1" id="mode-panel-icon-container" ?hidden="${A.activeMode === "play"}">
        ${A.activeMode ? this.renderPanelList(e, A.activeMode) : _}
      </div>
      <div class="flex pe-1" id="mode-icon-container">${this.renderCopilotModeButtons()}</div>
      <div class="flex" id="common-mode-panel-icon-container">
        <vaadin-button
          aria-label="${t ? "DevTools, new release notes available" : "DevTools"}"
          class="max-w-6 min-w-0 relative"
          id="devtools-button"
          theme="icon tertiary toolbar">
          <vaadin-icon .svg="${C.moreVert}"></vaadin-icon>
          <span
            aria-hidden="true"
            class="absolute bg-blue-11 duration-300 end-0.5 rounded-full size-2 top-0.5 transition motion-reduce:transition-none ${t ? "" : "opacity-0 scale-0"} ${n ? "motion-safe:animate-ping animation-delay-500 repeat-8" : ""}"
            data-test-id="devtools-button-indicator-ping"></span>
          <span
            aria-hidden="true"
            class="absolute bg-blue-11 border border-gray-1 dark:border-gray-5 box-border duration-300 end-0.5 rounded-full size-2 top-0.5 transition motion-reduce:transition-none ${t ? "" : "opacity-0 scale-0"}"
            data-test-id="devtools-button-indicator"></span>
          <vaadin-tooltip
            slot="tooltip"
            text="${t ? "Open menu – New release notes available" : "Open menu"}"></vaadin-tooltip>
        </vaadin-button>
        <vaadin-popover
          @opened-changed="${(e) => {
				this.expandModeHandler.devToolsPopoverOpenClosedChanged(e.detail.value), e.detail.value && !this.devToolsDataLoaded && (this.devToolsDataLoading = !0, import("./copilot-devtools-CyEkAIkw.js").then(() => {
					ke(), O.restorePanelsFromStorage(), Te(), Re(), this.devToolsDataLoading = !1, this.devToolsDataLoaded = !0;
				}));
			}}"
          position="top"
          for="devtools-button"
          id="devtools-popover"
          modal
          theme="arrow no-padding"
          width="360">
          <!--          TODO move loader here so it should not wait for devtools to be imported -->
          <copilot-devtools .loading="${this.devToolsDataLoading}"></copilot-devtools>
        </vaadin-popover>
      </div>
    `;
		}
		renderPanelList(e, t) {
			let n = e.filter((e) => e.experimental?.enabled() !== !1).filter((e) => e.toolbarOptions?.allowedModesWithOrder?.[t] !== void 0).sort((e, n) => e.toolbarOptions.allowedModesWithOrder[t] - n.toolbarOptions.allowedModesWithOrder[t]);
			return n.length === 0 && A.privatePluginCdnError ? this.renderPrivatePluginCdnError() : m`
      ${vt(n, (e) => e.tag, (e) => this.renderPanelIcon(e))}
    `;
		}
		showTroubleshooting() {
			A.privatePluginCdnError && tt({
				type: u.WARNING,
				message: "Unable to load plugins from the CDN",
				details: f(m`
        <p class="m-0">Copilot could not download private plugin resources.</p>
        <p class="mb-0 mt-2">To troubleshoot:</p>
        <ol class="mb-0 mt-1 ps-4">
          <li>Verify that this machine can reach the CDN and complete its TLS handshake:</li>
          <li class="list-none mt-1">
            <code
              class="bg-gray-3 dark:bg-gray-6 box-border inline-block pe-8 ps-3 py-1.75 relative rounded-md text-xs w-full"
              ><copilot-copy></copilot-copy>curl -Iv https://cdn.vaadin.com</code
            >
          </li>
          <li>Check that your firewall or network policy allows access to <code>cdn.vaadin.com</code>.</li>
          <li>If you use a proxy, verify its settings and that it trusts the CDN's SSL certificate.</li>
        </ol>
      `),
				delay: 3e4
			});
		}
		renderCopilotModeButtons() {
			return m`
      <vaadin-radio-group
        accessible-name="Mode"
        theme="toolbar"
        .value="${A.activeMode}"
        @change="${(e) => {
				let t = e.target.value;
				Ae(() => {
					A.setActiveMode(t, !0), st();
				}, "mode-change");
			}}">
        ${vt(this.modeRadioButtonItems, (e) => e.value, (e) => m`
            <vaadin-radio-button data-mode="${e.value}" .value="${e.value}" .id="${e.value}-mode-radio-btn">
              <label slot="label">${this.renderModeButtonIcon(e)}</label>
            </vaadin-radio-button>
          `)}
      </vaadin-radio-group>
      ${vt(this.modeRadioButtonItems, (e) => e.value, (e) => m`
          <vaadin-tooltip for="${e.value}-mode-radio-btn" text="${e.label} mode"></vaadin-tooltip>
        `)}
    `;
		}
		renderModeButtonIcon(e) {
			return e.value === "play" ? m`
      <span aria-hidden="true" class="toolbar-play-mode-icon-stack">
        <vaadin-icon class="toolbar-play-mode-icon--play" .svg="${C[e.icon]}"></vaadin-icon>
        <vaadin-icon class="toolbar-play-mode-icon--vaadin" .svg="${C.vaadin}"></vaadin-icon>
      </span>
    ` : m`<vaadin-icon .svg="${C[e.icon]}"></vaadin-icon>`;
		}
		renderPanelIcon(e) {
			let t = this.getButtonId(e);
			return m`
      <vaadin-button
        aria-expanded="${O.isOpenedPanel(e.tag)}"
        aria-label="${e.header}"
        class="panel-icon-button relative"
        data-panel-tag="${e.tag}"
        id="${t}"
        theme="icon tertiary toolbar"
        @click=${(t) => {
				if (O.isOpenedPanel(e.tag)) {
					let t = (this.getRootNode().querySelector("copilot-panel-manager")?.getDialogByPanelTag(e.tag))?.querySelector(e.tag);
					t?.requestClose ? t.requestClose(() => O.closePanel(e.tag)) : O.closePanel(e.tag);
				} else O.attentionRequiredPanelTag === e.tag && O.clearAttention(), O.openPanel(e.tag);
			}}>
        <vaadin-icon .svg="${C[e.toolbarOptions.iconKey]}"></vaadin-icon>
        <vaadin-tooltip
          slot="tooltip"
          text="${e.header}${O.attentionRequiredPanelTag === e.tag ? " – Attention Required" : ""}"></vaadin-tooltip>
        ${O.attentionRequiredPanelTag === e.tag ? m`<span
                aria-hidden="true"
                class="absolute animate-ping bg-amber-11 end-0.5 rounded-full size-2 top-0.5"></span>
              <span
                aria-hidden="true"
                class="absolute bg-amber-11 border border-gray-1 dark:border-gray-5 box-border end-0.5 rounded-full size-2 top-0.5"></span>` : _}
      </vaadin-button>
    `;
		}
		getButtonId(e) {
			return `${e.tag}-toolbar-btn`;
		}
		getOrderByTag(e) {
			let t = /* @__PURE__ */ new Map();
			return [...e.querySelectorAll("[data-panel-tag]")].forEach((e, n) => {
				t.set(e.dataset.panelTag, n);
			}), t;
		}
		queryModeRadioButtons() {
			return Array.from(this.querySelectorAll("vaadin-radio-button"));
		}
		queryRadioButtonForMode(e) {
			return this.querySelector(`vaadin-radio-button#${e}-mode-radio-btn`);
		}
	}, Ji = qi, qi.TRANSITION_STATUS_ATTR_KEY = "transition-status", qi.PLAY_MODE_ICON_PROGRESS_CSS_VAR = "--play-mode-icon-progress", qi), E([me("#mode-panel-icon-container")], Yi.prototype, "modePanelIconContainer", void 0), E([me("#devtools-popover")], Yi.prototype, "devToolsPopover", void 0), E([me("vaadin-radio-group")], Yi.prototype, "radioGroup", void 0), E([D()], Yi.prototype, "modeRadioButtonItems", void 0), E([D()], Yi.prototype, "devToolsDataLoading", void 0), E([D()], Yi.prototype, "devToolsDataLoaded", void 0), Yi = Ji = E([he("copilot-toolbar")], Yi);
}));
//#endregion
//#region frontend/copilot/project-info-data.ts
function Zi() {
	let e = [];
	A.userInfo?.vaadiner && e.push({
		name: "Vaadin Employee",
		value: "true",
		booleanInfo: { ariaLabel: "Yes" }
	});
	let t = [
		...N.serverVersions.map((e) => ({
			name: e.name,
			value: e.version
		})),
		...e,
		...N.clientVersions.map((e) => ({
			name: e.name,
			value: e.version
		}))
	];
	return t.forEach((e) => {
		e.name === "Frontend Hotswap" && (e.value === "true" ? e.booleanInfo = {
			ariaLabel: "Enabled",
			text: "Vite"
		} : e.value === "false" && (e.booleanInfo = {
			ariaLabel: "Disabled",
			text: "Pre-Built Bundle"
		}));
	}), N.springSecurityEnabled && t.push({
		name: "Spring Security",
		value: "true",
		booleanInfo: { ariaLabel: "Enabled" }
	}), N.springJpaDataEnabled && t.push({
		name: "Spring Data JPA",
		value: "true",
		booleanInfo: { ariaLabel: "Enabled" }
	}), t.push(...$i()), Qi(t), t;
}
function Qi(e) {
	for (let t of e) t.value === "true" ? (t.value = !0, t.booleanInfo ? t.booleanInfo.ariaLabel || (t.booleanInfo.ariaLabel = "Enabled") : t.booleanInfo = { ariaLabel: "Enabled" }) : t.value === "false" && (t.value = !1, t.booleanInfo ? t.booleanInfo.ariaLabel || (t.booleanInfo.ariaLabel = "Disabled") : t.booleanInfo = { ariaLabel: "Disabled" });
}
function $i() {
	let e = [], t = it(), n = na(A.idePluginState), r = ra(t);
	return e.push({
		name: "Java Hotswap",
		value: t === "success",
		booleanInfo: {
			ariaLabel: t === "success" ? "Enabled" : "Disabled",
			text: r
		}
	}), ta() !== "unsupported" && e.push({
		name: "IDE Plugin",
		value: ta() === "success",
		booleanInfo: {
			ariaLabel: ta() === "success" ? "Installed" : "Not Installed",
			text: n
		}
	}), e;
}
function ea(e) {
	let t = A.projectInfoEntries;
	if (!t) throw Error("Unable to load project info entries");
	let n = t.map((e) => ({
		key: e.name,
		value: e.value
	})).filter((e) => e.key !== "Live reload").filter((e) => !e.key.startsWith("Vaadin Emplo")).filter((e) => e.key !== "Development Workflow").map((e) => {
		let { key: t } = e, { value: n } = e;
		if (t === "IDE Plugin") n = na(A.idePluginState) ?? "false";
		else if (t === "Java Hotswap") {
			let e = N.jdkInfo?.jrebel, t = it();
			n = e && t === "success" ? "JRebel is in use" : ra(t);
		}
		return t === "Frontend Hotswap" && (n === "true" || n === !0 ? n = "Vite" : (n === "false" || n === !1) && (n = "Pre-Built Bundle")), `${t}: ${n}`;
	}).join("\n");
	return e && tt({
		type: u.INFORMATION,
		message: "Environment information copied to clipboard"
	}), n.trim();
}
function ta() {
	return A.idePluginState !== void 0 && !A.idePluginState.active ? "warning" : "success";
}
function na(e) {
	if (ta() !== "success") return "Not installed";
	if (e?.version) {
		let t = null;
		return e?.ide && (e?.ide === "intellij" ? t = "IntelliJ" : e?.ide === "vscode" ? t = "VS Code" : e?.ide === "eclipse" && (t = "Eclipse")), t ? `${e?.version} ${t}` : e?.version;
	}
	return "Not installed";
}
function ra(e) {
	return e === "success" ? "Java Hotswap is enabled" : e === "error" ? "Hotswap is partially enabled" : "Hotswap is disabled";
}
var ia = t((() => {
	ne(), rt(), j(), ot(), et(), r(), Se(), a(() => [
		N.serverVersions,
		N.clientVersions,
		A.userInfo,
		N.springSecurityEnabled,
		N.springJpaDataEnabled,
		N.jdkInfo,
		A.idePluginState
	], () => {
		let e = Zi();
		A.setProjectInfoEntries(e);
	}, { fireImmediately: !0 }), k.on("system-info-with-callback", (e) => {
		e.detail.callback(ea(e.detail.notify));
	});
})), aa, oa = t((() => {
	w(), ye(), j(), ge(), Je(), zt(), y(), _e(), aa = class extends ve {
		constructor(...e) {
			super(...e), this.loginPending = !1, this.renderDialog = () => m`
    <div class="flex flex-col max-w-sm">
      <p class="text-secondary text-xs mb-3 mt-0">
        Sign in with your Vaadin account to get free access to the visual AI assistant for developing Vaadin
        applications.
      </p>
      <ul class="border-dashed divide-y flex flex-col list-none mb-6 mt-0 p-0">
        <li class="flex gap-3 py-3">
          <span class="bg-gray-3 dark:bg-gray-6 flex flex-shrink-0 items-center justify-center rounded-md size-10">
            <vaadin-icon class="icon-sm" .svg="${C.inkSelection}"></vaadin-icon>
          </span>
          <div class="flex flex-col gap-0.5">
            <span class="font-bold">Drag and drop components</span>
            <span class="text-secondary text-xs"
              >Build layouts faster by dragging components straight onto the canvas</span
            >
          </div>
        </li>
        <li class="flex gap-3 py-3">
          <span class="bg-gray-3 dark:bg-gray-6 flex flex-shrink-0 items-center justify-center rounded-md size-10">
            <vaadin-icon class="icon-sm" .svg="${C.contentCopy}"></vaadin-icon>
          </span>
          <div class="flex flex-col gap-0.5">
            <span class="font-bold">Copy and paste components</span>
            <span class="text-secondary text-xs">Reuse anything you've already built, anywhere in the project</span>
          </div>
        </li>
        <li class="flex gap-3 py-3">
          <span class="bg-gray-3 dark:bg-gray-6 flex flex-shrink-0 items-center justify-center rounded-md size-10">
            <vaadin-icon class="icon-sm" .svg="${C.stars2}"></vaadin-icon>
          </span>
          <div class="flex flex-col gap-0.5">
            <span class="font-bold">AI-assistance</span>
            <span class="text-secondary text-xs"
              >Generate views from a screenshot or Figma file, add mock data, and ask the docs assistant</span
            >
          </div>
        </li>
      </ul>
      <vaadin-button
        class="w-full"
        theme="primary large"
        ?disabled="${this.loginPending}"
        @click="${this.loginClickListener}">
        ${this.loginPending ? "Preparing sign-in…" : "Sign Up or Log In"}
        <vaadin-icon class="icon-xs" slot="suffix" .svg="${C.arrowOutward}"></vaadin-icon>
      </vaadin-button>
      <p class="text-center text-secondary text-xs mb-0 mt-3">New to Vaadin? Create a free account on the next page.</p>
    </div>
  `;
		}
		createRenderRoot() {
			return this;
		}
		render() {
			return m` <vaadin-dialog
      @opened-changed="${(e) => {
				let t = e.detail.value;
				A.setLoginCheckActive(t);
			}}"
      .opened="${A.loginCheckActive}"
      ${It(() => m`
          <h2 class="font-bold me-auto my-0 text-xs truncate uppercase">Build faster with Vaadin Copilot</h2>
          <vaadin-button aria-label="Close" @click="${this.cancelClickListener}" theme="icon tertiary">
            <vaadin-icon .svg="${C.close}"></vaadin-icon>
            <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
          </vaadin-button>
        `)}
      ${Ft(this.renderDialog, [this.loginPending])}>
    </vaadin-dialog>`;
		}
		cancelClickListener(e) {
			A.setLoginCheckActive(!1);
		}
		async loginClickListener() {
			if (!this.loginPending) {
				this.loginPending = !0;
				try {
					await Qe() && A.setLoginCheckActive(!1);
				} finally {
					this.loginPending = !1;
				}
			}
		}
	}, E([D()], aa.prototype, "loginPending", void 0), aa = E([he("copilot-login-check")], aa);
})), sa = /* @__PURE__ */ n(((e, t) => {
	var n = "2.0.0", r = 256;
	t.exports = {
		MAX_LENGTH: r,
		MAX_SAFE_COMPONENT_LENGTH: 16,
		MAX_SAFE_BUILD_LENGTH: r - 6,
		MAX_SAFE_INTEGER: 2 ** 53 - 1 || 9007199254740991,
		RELEASE_TYPES: [
			"major",
			"premajor",
			"minor",
			"preminor",
			"patch",
			"prepatch",
			"prerelease"
		],
		SEMVER_SPEC_VERSION: n,
		FLAG_INCLUDE_PRERELEASE: 1,
		FLAG_LOOSE: 2
	};
})), ca = /* @__PURE__ */ n(((e, t) => {
	t.exports = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {};
})), la = /* @__PURE__ */ n(((e, t) => {
	var { MAX_SAFE_COMPONENT_LENGTH: n, MAX_SAFE_BUILD_LENGTH: r, MAX_LENGTH: i } = sa(), a = ca();
	e = t.exports = {};
	var o = e.re = [], s = e.safeRe = [], c = e.src = [], l = e.safeSrc = [], u = e.t = {}, d = 0, f = "[a-zA-Z0-9-]", p = [
		["\\s", 1],
		["\\d", i],
		[f, r]
	], m = (e) => {
		for (let [t, n] of p) e = e.split(`${t}*`).join(`${t}{0,${n}}`).split(`${t}+`).join(`${t}{1,${n}}`);
		return e;
	}, h = (e, t, n) => {
		let r = m(t), i = d++;
		a(e, i, t), u[e] = i, c[i] = t, l[i] = r, o[i] = new RegExp(t, n ? "g" : void 0), s[i] = new RegExp(r, n ? "g" : void 0);
	};
	h("NUMERICIDENTIFIER", "0|[1-9]\\d*"), h("NUMERICIDENTIFIERLOOSE", "\\d+"), h("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${f}*`), h("MAINVERSION", `(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`), h("MAINVERSIONLOOSE", `(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`), h("PRERELEASEIDENTIFIER", `(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIER]})`), h("PRERELEASEIDENTIFIERLOOSE", `(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIERLOOSE]})`), h("PRERELEASE", `(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`), h("PRERELEASELOOSE", `(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`), h("BUILDIDENTIFIER", `${f}+`), h("BUILD", `(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`), h("FULLPLAIN", `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`), h("FULL", `^${c[u.FULLPLAIN]}$`), h("LOOSEPLAIN", `[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`), h("LOOSE", `^${c[u.LOOSEPLAIN]}$`), h("GTLT", "((?:<|>)?=?)"), h("XRANGEIDENTIFIERLOOSE", `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), h("XRANGEIDENTIFIER", `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`), h("XRANGEPLAIN", `[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`), h("XRANGEPLAINLOOSE", `[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`), h("XRANGE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`), h("XRANGELOOSE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`), h("COERCEPLAIN", `(^|[^\\d])(\\d{1,${n}})(?:\\.(\\d{1,${n}}))?(?:\\.(\\d{1,${n}}))?`), h("COERCE", `${c[u.COERCEPLAIN]}(?:$|[^\\d])`), h("COERCEFULL", c[u.COERCEPLAIN] + `(?:${c[u.PRERELEASE]})?(?:${c[u.BUILD]})?(?:$|[^\\d])`), h("COERCERTL", c[u.COERCE], !0), h("COERCERTLFULL", c[u.COERCEFULL], !0), h("LONETILDE", "(?:~>?)"), h("TILDETRIM", `(\\s*)${c[u.LONETILDE]}\\s+`, !0), e.tildeTrimReplace = "$1~", h("TILDE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`), h("TILDELOOSE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`), h("LONECARET", "(?:\\^)"), h("CARETTRIM", `(\\s*)${c[u.LONECARET]}\\s+`, !0), e.caretTrimReplace = "$1^", h("CARET", `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`), h("CARETLOOSE", `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`), h("COMPARATORLOOSE", `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`), h("COMPARATOR", `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`), h("COMPARATORTRIM", `(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`, !0), e.comparatorTrimReplace = "$1$2$3", h("HYPHENRANGE", `^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`), h("HYPHENRANGELOOSE", `^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`), h("STAR", "(<|>)?=?\\s*\\*"), h("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), h("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})), ua = /* @__PURE__ */ n(((e, t) => {
	var n = Object.freeze({ loose: !0 }), r = Object.freeze({});
	t.exports = (e) => e ? typeof e == "object" ? e : n : r;
})), da = /* @__PURE__ */ n(((e, t) => {
	var n = /^[0-9]+$/, r = (e, t) => {
		if (typeof e == "number" && typeof t == "number") return e === t ? 0 : e < t ? -1 : 1;
		let r = n.test(e), i = n.test(t);
		return r && i && (e = +e, t = +t), e === t ? 0 : r && !i ? -1 : i && !r ? 1 : e < t ? -1 : 1;
	};
	t.exports = {
		compareIdentifiers: r,
		rcompareIdentifiers: (e, t) => r(t, e)
	};
})), $ = /* @__PURE__ */ n(((e, t) => {
	var n = ca(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = sa(), { safeRe: a, t: o } = la(), s = ua(), { compareIdentifiers: c } = da();
	t.exports = class e {
		constructor(t, c) {
			if (c = s(c), t instanceof e) {
				if (t.loose === !!c.loose && t.includePrerelease === !!c.includePrerelease) return t;
				t = t.version;
			} else if (typeof t != "string") throw TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
			if (t.length > r) throw TypeError(`version is longer than ${r} characters`);
			n("SemVer", t, c), this.options = c, this.loose = !!c.loose, this.includePrerelease = !!c.includePrerelease;
			let l = t.trim().match(c.loose ? a[o.LOOSE] : a[o.FULL]);
			if (!l) throw TypeError(`Invalid Version: ${t}`);
			if (this.raw = t, this.major = +l[1], this.minor = +l[2], this.patch = +l[3], this.major > i || this.major < 0) throw TypeError("Invalid major version");
			if (this.minor > i || this.minor < 0) throw TypeError("Invalid minor version");
			if (this.patch > i || this.patch < 0) throw TypeError("Invalid patch version");
			l[4] ? this.prerelease = l[4].split(".").map((e) => {
				if (/^[0-9]+$/.test(e)) {
					let t = +e;
					if (t >= 0 && t < i) return t;
				}
				return e;
			}) : this.prerelease = [], this.build = l[5] ? l[5].split(".") : [], this.format();
		}
		format() {
			return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
		}
		toString() {
			return this.version;
		}
		compare(t) {
			if (n("SemVer.compare", this.version, this.options, t), !(t instanceof e)) {
				if (typeof t == "string" && t === this.version) return 0;
				t = new e(t, this.options);
			}
			return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
		}
		compareMain(t) {
			return t instanceof e || (t = new e(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : +(this.patch > t.patch);
		}
		comparePre(t) {
			if (t instanceof e || (t = new e(t, this.options)), this.prerelease.length && !t.prerelease.length) return -1;
			if (!this.prerelease.length && t.prerelease.length) return 1;
			if (!this.prerelease.length && !t.prerelease.length) return 0;
			let r = 0;
			do {
				let e = this.prerelease[r], i = t.prerelease[r];
				if (n("prerelease compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e === i) continue;
				return c(e, i);
			} while (++r);
		}
		compareBuild(t) {
			t instanceof e || (t = new e(t, this.options));
			let r = 0;
			do {
				let e = this.build[r], i = t.build[r];
				if (n("build compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e === i) continue;
				return c(e, i);
			} while (++r);
		}
		inc(e, t, n) {
			if (e.startsWith("pre")) {
				if (!t && n === !1) throw Error("invalid increment argument: identifier is empty");
				if (t) {
					let e = `-${t}`.match(this.options.loose ? a[o.PRERELEASELOOSE] : a[o.PRERELEASE]);
					if (!e || e[1] !== t) throw Error(`invalid identifier: ${t}`);
				}
			}
			switch (e) {
				case "premajor":
					this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t, n);
					break;
				case "preminor":
					this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t, n);
					break;
				case "prepatch":
					this.prerelease.length = 0, this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "prerelease":
					this.prerelease.length === 0 && this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "release":
					if (this.prerelease.length === 0) throw Error(`version ${this.raw} is not a prerelease`);
					this.prerelease.length = 0;
					break;
				case "major":
					(this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
					break;
				case "minor":
					(this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
					break;
				case "patch":
					this.prerelease.length === 0 && this.patch++, this.prerelease = [];
					break;
				case "pre": {
					let e = +!!Number(n);
					if (this.prerelease.length === 0) this.prerelease = [e];
					else {
						let r = this.prerelease.length;
						for (; --r >= 0;) typeof this.prerelease[r] == "number" && (this.prerelease[r]++, r = -2);
						if (r === -1) {
							if (t === this.prerelease.join(".") && n === !1) throw Error("invalid increment argument: identifier already exists");
							this.prerelease.push(e);
						}
					}
					if (t) {
						let r = [t, e];
						n === !1 && (r = [t]), c(this.prerelease[0], t) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = r) : this.prerelease = r;
					}
					break;
				}
				default: throw Error(`invalid increment argument: ${e}`);
			}
			return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
		}
	};
})), fa = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t, r = !1) => {
		if (e instanceof n) return e;
		try {
			return new n(e, t);
		} catch (e) {
			if (!r) return null;
			throw e;
		}
	};
})), pa = /* @__PURE__ */ n(((e, t) => {
	var n = fa();
	t.exports = (e, t) => {
		let r = n(e, t);
		return r ? r.version : null;
	};
})), ma = /* @__PURE__ */ n(((e, t) => {
	var n = fa();
	t.exports = (e, t) => {
		let r = n(e.trim().replace(/^[=v]+/, ""), t);
		return r ? r.version : null;
	};
})), ha = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t, r, i, a) => {
		typeof r == "string" && (a = i, i = r, r = void 0);
		try {
			return new n(e instanceof n ? e.version : e, r).inc(t, i, a).version;
		} catch {
			return null;
		}
	};
})), ga = /* @__PURE__ */ n(((e, t) => {
	var n = fa();
	t.exports = (e, t) => {
		let r = n(e, null, !0), i = n(t, null, !0), a = r.compare(i);
		if (a === 0) return null;
		let o = a > 0, s = o ? r : i, c = o ? i : r, l = !!s.prerelease.length;
		if (c.prerelease.length && !l) {
			if (!c.patch && !c.minor) return "major";
			if (c.compareMain(s) === 0) return c.minor && !c.patch ? "minor" : "patch";
		}
		let u = l ? "pre" : "";
		return r.major === i.major ? r.minor === i.minor ? r.patch === i.patch ? "prerelease" : u + "patch" : u + "minor" : u + "major";
	};
})), _a = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t) => new n(e, t).major;
})), va = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t) => new n(e, t).minor;
})), ya = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t) => new n(e, t).patch;
})), ba = /* @__PURE__ */ n(((e, t) => {
	var n = fa();
	t.exports = (e, t) => {
		let r = n(e, t);
		return r && r.prerelease.length ? r.prerelease : null;
	};
})), xa = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t, r) => new n(e, r).compare(new n(t, r));
})), Sa = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(t, e, r);
})), Ca = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t) => n(e, t, !0);
})), wa = /* @__PURE__ */ n(((e, t) => {
	var n = $();
	t.exports = (e, t, r) => {
		let i = new n(e, r), a = new n(t, r);
		return i.compare(a) || i.compareBuild(a);
	};
})), Ta = /* @__PURE__ */ n(((e, t) => {
	var n = wa();
	t.exports = (e, t) => e.sort((e, r) => n(e, r, t));
})), Ea = /* @__PURE__ */ n(((e, t) => {
	var n = wa();
	t.exports = (e, t) => e.sort((e, r) => n(r, e, t));
})), Da = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) > 0;
})), Oa = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) < 0;
})), ka = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) === 0;
})), Aa = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) !== 0;
})), ja = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) >= 0;
})), Ma = /* @__PURE__ */ n(((e, t) => {
	var n = xa();
	t.exports = (e, t, r) => n(e, t, r) <= 0;
})), Na = /* @__PURE__ */ n(((e, t) => {
	var n = ka(), r = Aa(), i = Da(), a = ja(), o = Oa(), s = Ma();
	t.exports = (e, t, c, l) => {
		switch (t) {
			case "===": return typeof e == "object" && (e = e.version), typeof c == "object" && (c = c.version), e === c;
			case "!==": return typeof e == "object" && (e = e.version), typeof c == "object" && (c = c.version), e !== c;
			case "":
			case "=":
			case "==": return n(e, c, l);
			case "!=": return r(e, c, l);
			case ">": return i(e, c, l);
			case ">=": return a(e, c, l);
			case "<": return o(e, c, l);
			case "<=": return s(e, c, l);
			default: throw TypeError(`Invalid operator: ${t}`);
		}
	};
})), Pa = /* @__PURE__ */ n(((e, t) => {
	var n = $(), r = fa(), { safeRe: i, t: a } = la();
	t.exports = (e, t) => {
		if (e instanceof n) return e;
		if (typeof e == "number" && (e = String(e)), typeof e != "string") return null;
		t ||= {};
		let o = null;
		if (!t.rtl) o = e.match(t.includePrerelease ? i[a.COERCEFULL] : i[a.COERCE]);
		else {
			let n = t.includePrerelease ? i[a.COERCERTLFULL] : i[a.COERCERTL], r;
			for (; (r = n.exec(e)) && (!o || o.index + o[0].length !== e.length);) (!o || r.index + r[0].length !== o.index + o[0].length) && (o = r), n.lastIndex = r.index + r[1].length + r[2].length;
			n.lastIndex = -1;
		}
		if (o === null) return null;
		let s = o[2];
		return r(`${s}.${o[3] || "0"}.${o[4] || "0"}${t.includePrerelease && o[5] ? `-${o[5]}` : ""}${t.includePrerelease && o[6] ? `+${o[6]}` : ""}`, t);
	};
})), Fa = /* @__PURE__ */ n(((e, t) => {
	t.exports = class {
		constructor() {
			this.max = 1e3, this.map = /* @__PURE__ */ new Map();
		}
		get(e) {
			let t = this.map.get(e);
			if (t !== void 0) return this.map.delete(e), this.map.set(e, t), t;
		}
		delete(e) {
			return this.map.delete(e);
		}
		set(e, t) {
			if (!this.delete(e) && t !== void 0) {
				if (this.map.size >= this.max) {
					let e = this.map.keys().next().value;
					this.delete(e);
				}
				this.map.set(e, t);
			}
			return this;
		}
	};
})), Ia = /* @__PURE__ */ n(((e, t) => {
	var n = /\s+/g;
	t.exports = class e {
		constructor(t, r) {
			if (r = i(r), t instanceof e) return t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease ? t : new e(t.raw, r);
			if (t instanceof a) return this.raw = t.value, this.set = [[t]], this.formatted = void 0, this;
			if (this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease, this.raw = t.trim().replace(n, " "), this.set = this.raw.split("||").map((e) => this.parseRange(e.trim())).filter((e) => e.length), !this.set.length) throw TypeError(`Invalid SemVer Range: ${this.raw}`);
			if (this.set.length > 1) {
				let e = this.set[0];
				if (this.set = this.set.filter((e) => !h(e[0])), this.set.length === 0) this.set = [e];
				else if (this.set.length > 1) {
					for (let e of this.set) if (e.length === 1 && g(e[0])) {
						this.set = [e];
						break;
					}
				}
			}
			this.formatted = void 0;
		}
		get range() {
			if (this.formatted === void 0) {
				this.formatted = "";
				for (let e = 0; e < this.set.length; e++) {
					e > 0 && (this.formatted += "||");
					let t = this.set[e];
					for (let e = 0; e < t.length; e++) e > 0 && (this.formatted += " "), this.formatted += t[e].toString().trim();
				}
			}
			return this.formatted;
		}
		format() {
			return this.range;
		}
		toString() {
			return this.range;
		}
		parseRange(e) {
			let t = ((this.options.includePrerelease && p) | (this.options.loose && m)) + ":" + e, n = r.get(t);
			if (n) return n;
			let i = this.options.loose, s = i ? c[l.HYPHENRANGELOOSE] : c[l.HYPHENRANGE];
			e = e.replace(s, T(this.options.includePrerelease)), o("hyphen replace", e), e = e.replace(c[l.COMPARATORTRIM], u), o("comparator trim", e), e = e.replace(c[l.TILDETRIM], d), o("tilde trim", e), e = e.replace(c[l.CARETTRIM], f), o("caret trim", e);
			let g = e.split(" ").map((e) => v(e, this.options)).join(" ").split(/\s+/).map((e) => ne(e, this.options));
			i && (g = g.filter((e) => (o("loose invalid filter", e, this.options), !!e.match(c[l.COMPARATORLOOSE])))), o("range list", g);
			let _ = /* @__PURE__ */ new Map(), y = g.map((e) => new a(e, this.options));
			for (let e of y) {
				if (h(e)) return [e];
				_.set(e.value, e);
			}
			_.size > 1 && _.has("") && _.delete("");
			let b = [..._.values()];
			return r.set(t, b), b;
		}
		intersects(t, n) {
			if (!(t instanceof e)) throw TypeError("a Range is required");
			return this.set.some((e) => _(e, n) && t.set.some((t) => _(t, n) && e.every((e) => t.every((t) => e.intersects(t, n)))));
		}
		test(e) {
			if (!e) return !1;
			if (typeof e == "string") try {
				e = new s(e, this.options);
			} catch {
				return !1;
			}
			for (let t = 0; t < this.set.length; t++) if (re(this.set[t], e, this.options)) return !0;
			return !1;
		}
	};
	var r = new (Fa())(), i = ua(), a = La(), o = ca(), s = $(), { safeRe: c, t: l, comparatorTrimReplace: u, tildeTrimReplace: d, caretTrimReplace: f } = la(), { FLAG_INCLUDE_PRERELEASE: p, FLAG_LOOSE: m } = sa(), h = (e) => e.value === "<0.0.0-0", g = (e) => e.value === "", _ = (e, t) => {
		let n = !0, r = e.slice(), i = r.pop();
		for (; n && r.length;) n = r.every((e) => i.intersects(e, t)), i = r.pop();
		return n;
	}, v = (e, t) => (e = e.replace(c[l.BUILD], ""), o("comp", e, t), e = ee(e, t), o("caret", e), e = b(e, t), o("tildes", e), e = S(e, t), o("xrange", e), e = w(e, t), o("stars", e), e), y = (e) => !e || e.toLowerCase() === "x" || e === "*", b = (e, t) => e.trim().split(/\s+/).map((e) => x(e, t)).join(" "), x = (e, t) => {
		let n = t.loose ? c[l.TILDELOOSE] : c[l.TILDE];
		return e.replace(n, (t, n, r, i, a) => {
			o("tilde", e, t, n, r, i, a);
			let s;
			return y(n) ? s = "" : y(r) ? s = `>=${n}.0.0 <${+n + 1}.0.0-0` : y(i) ? s = `>=${n}.${r}.0 <${n}.${+r + 1}.0-0` : a ? (o("replaceTilde pr", a), s = `>=${n}.${r}.${i}-${a} <${n}.${+r + 1}.0-0`) : s = `>=${n}.${r}.${i} <${n}.${+r + 1}.0-0`, o("tilde return", s), s;
		});
	}, ee = (e, t) => e.trim().split(/\s+/).map((e) => te(e, t)).join(" "), te = (e, t) => {
		o("caret", e, t);
		let n = t.loose ? c[l.CARETLOOSE] : c[l.CARET], r = t.includePrerelease ? "-0" : "";
		return e.replace(n, (t, n, i, a, s) => {
			o("caret", e, t, n, i, a, s);
			let c;
			return y(n) ? c = "" : y(i) ? c = `>=${n}.0.0${r} <${+n + 1}.0.0-0` : y(a) ? c = n === "0" ? `>=${n}.${i}.0${r} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.0${r} <${+n + 1}.0.0-0` : s ? (o("replaceCaret pr", s), c = n === "0" ? i === "0" ? `>=${n}.${i}.${a}-${s} <${n}.${i}.${+a + 1}-0` : `>=${n}.${i}.${a}-${s} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.${a}-${s} <${+n + 1}.0.0-0`) : (o("no pr"), c = n === "0" ? i === "0" ? `>=${n}.${i}.${a}${r} <${n}.${i}.${+a + 1}-0` : `>=${n}.${i}.${a}${r} <${n}.${+i + 1}.0-0` : `>=${n}.${i}.${a} <${+n + 1}.0.0-0`), o("caret return", c), c;
		});
	}, S = (e, t) => (o("replaceXRanges", e, t), e.split(/\s+/).map((e) => C(e, t)).join(" ")), C = (e, t) => {
		e = e.trim();
		let n = t.loose ? c[l.XRANGELOOSE] : c[l.XRANGE];
		return e.replace(n, (n, r, i, a, s, c) => {
			o("xRange", e, n, r, i, a, s, c);
			let l = y(i), u = l || y(a), d = u || y(s), f = d;
			return r === "=" && f && (r = ""), c = t.includePrerelease ? "-0" : "", l ? n = r === ">" || r === "<" ? "<0.0.0-0" : "*" : r && f ? (u && (a = 0), s = 0, r === ">" ? (r = ">=", u ? (i = +i + 1, a = 0, s = 0) : (a = +a + 1, s = 0)) : r === "<=" && (r = "<", u ? i = +i + 1 : a = +a + 1), r === "<" && (c = "-0"), n = `${r + i}.${a}.${s}${c}`) : u ? n = `>=${i}.0.0${c} <${+i + 1}.0.0-0` : d && (n = `>=${i}.${a}.0${c} <${i}.${+a + 1}.0-0`), o("xRange return", n), n;
		});
	}, w = (e, t) => (o("replaceStars", e, t), e.trim().replace(c[l.STAR], "")), ne = (e, t) => (o("replaceGTE0", e, t), e.trim().replace(c[t.includePrerelease ? l.GTE0PRE : l.GTE0], "")), T = (e) => (t, n, r, i, a, o, s, c, l, u, d, f) => (n = y(r) ? "" : y(i) ? `>=${r}.0.0${e ? "-0" : ""}` : y(a) ? `>=${r}.${i}.0${e ? "-0" : ""}` : o ? `>=${n}` : `>=${n}${e ? "-0" : ""}`, c = y(l) ? "" : y(u) ? `<${+l + 1}.0.0-0` : y(d) ? `<${l}.${+u + 1}.0-0` : f ? `<=${l}.${u}.${d}-${f}` : e ? `<${l}.${u}.${+d + 1}-0` : `<=${c}`, `${n} ${c}`.trim()), re = (e, t, n) => {
		for (let n = 0; n < e.length; n++) if (!e[n].test(t)) return !1;
		if (t.prerelease.length && !n.includePrerelease) {
			for (let n = 0; n < e.length; n++) if (o(e[n].semver), e[n].semver !== a.ANY && e[n].semver.prerelease.length > 0) {
				let r = e[n].semver;
				if (r.major === t.major && r.minor === t.minor && r.patch === t.patch) return !0;
			}
			return !1;
		}
		return !0;
	};
})), La = /* @__PURE__ */ n(((e, t) => {
	var n = Symbol("SemVer ANY");
	t.exports = class e {
		static get ANY() {
			return n;
		}
		constructor(t, i) {
			if (i = r(i), t instanceof e) {
				if (t.loose === !!i.loose) return t;
				t = t.value;
			}
			t = t.trim().split(/\s+/).join(" "), s("comparator", t, i), this.options = i, this.loose = !!i.loose, this.parse(t), this.semver === n ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
		}
		parse(e) {
			let t = this.options.loose ? i[a.COMPARATORLOOSE] : i[a.COMPARATOR], r = e.match(t);
			if (!r) throw TypeError(`Invalid comparator: ${e}`);
			this.operator = r[1] === void 0 ? "" : r[1], this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new c(r[2], this.options.loose) : this.semver = n;
		}
		toString() {
			return this.value;
		}
		test(e) {
			if (s("Comparator.test", e, this.options.loose), this.semver === n || e === n) return !0;
			if (typeof e == "string") try {
				e = new c(e, this.options);
			} catch {
				return !1;
			}
			return o(e, this.operator, this.semver, this.options);
		}
		intersects(t, n) {
			if (!(t instanceof e)) throw TypeError("a Comparator is required");
			return this.operator === "" ? this.value === "" ? !0 : new l(t.value, n).test(this.value) : t.operator === "" ? t.value === "" ? !0 : new l(this.value, n).test(t.semver) : (n = r(n), n.includePrerelease && (this.value === "<0.0.0-0" || t.value === "<0.0.0-0") || !n.includePrerelease && (this.value.startsWith("<0.0.0") || t.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && t.operator.startsWith(">") || this.operator.startsWith("<") && t.operator.startsWith("<") || this.semver.version === t.semver.version && this.operator.includes("=") && t.operator.includes("=") || o(this.semver, "<", t.semver, n) && this.operator.startsWith(">") && t.operator.startsWith("<") || o(this.semver, ">", t.semver, n) && this.operator.startsWith("<") && t.operator.startsWith(">")));
		}
	};
	var r = ua(), { safeRe: i, t: a } = la(), o = Na(), s = ca(), c = $(), l = Ia();
})), Ra = /* @__PURE__ */ n(((e, t) => {
	var n = Ia();
	t.exports = (e, t, r) => {
		try {
			t = new n(t, r);
		} catch {
			return !1;
		}
		return t.test(e);
	};
})), za = /* @__PURE__ */ n(((e, t) => {
	var n = Ia();
	t.exports = (e, t) => new n(e, t).set.map((e) => e.map((e) => e.value).join(" ").trim().split(" "));
})), Ba = /* @__PURE__ */ n(((e, t) => {
	var n = $(), r = Ia();
	t.exports = (e, t, i) => {
		let a = null, o = null, s = null;
		try {
			s = new r(t, i);
		} catch {
			return null;
		}
		return e.forEach((e) => {
			s.test(e) && (!a || o.compare(e) === -1) && (a = e, o = new n(a, i));
		}), a;
	};
})), Va = /* @__PURE__ */ n(((e, t) => {
	var n = $(), r = Ia();
	t.exports = (e, t, i) => {
		let a = null, o = null, s = null;
		try {
			s = new r(t, i);
		} catch {
			return null;
		}
		return e.forEach((e) => {
			s.test(e) && (!a || o.compare(e) === 1) && (a = e, o = new n(a, i));
		}), a;
	};
})), Ha = /* @__PURE__ */ n(((e, t) => {
	var n = $(), r = Ia(), i = Da();
	t.exports = (e, t) => {
		e = new r(e, t);
		let a = new n("0.0.0");
		if (e.test(a) || (a = new n("0.0.0-0"), e.test(a))) return a;
		a = null;
		for (let t = 0; t < e.set.length; ++t) {
			let r = e.set[t], o = null;
			r.forEach((e) => {
				let t = new n(e.semver.version);
				switch (e.operator) {
					case ">": t.prerelease.length === 0 ? t.patch++ : t.prerelease.push(0), t.raw = t.format();
					case "":
					case ">=":
						(!o || i(t, o)) && (o = t);
						break;
					case "<":
					case "<=": break;
					/* istanbul ignore next */
					default: throw Error(`Unexpected operation: ${e.operator}`);
				}
			}), o && (!a || i(a, o)) && (a = o);
		}
		return a && e.test(a) ? a : null;
	};
})), Ua = /* @__PURE__ */ n(((e, t) => {
	var n = Ia();
	t.exports = (e, t) => {
		try {
			return new n(e, t).range || "*";
		} catch {
			return null;
		}
	};
})), Wa = /* @__PURE__ */ n(((e, t) => {
	var n = $(), r = La(), { ANY: i } = r, a = Ia(), o = Ra(), s = Da(), c = Oa(), l = Ma(), u = ja();
	t.exports = (e, t, d, f) => {
		e = new n(e, f), t = new a(t, f);
		let p, m, h, g, _;
		switch (d) {
			case ">":
				p = s, m = l, h = c, g = ">", _ = ">=";
				break;
			case "<":
				p = c, m = u, h = s, g = "<", _ = "<=";
				break;
			default: throw TypeError("Must provide a hilo val of \"<\" or \">\"");
		}
		if (o(e, t, f)) return !1;
		for (let n = 0; n < t.set.length; ++n) {
			let a = t.set[n], o = null, s = null;
			if (a.forEach((e) => {
				e.semver === i && (e = new r(">=0.0.0")), o ||= e, s ||= e, p(e.semver, o.semver, f) ? o = e : h(e.semver, s.semver, f) && (s = e);
			}), o.operator === g || o.operator === _ || (!s.operator || s.operator === g) && m(e, s.semver) || s.operator === _ && h(e, s.semver)) return !1;
		}
		return !0;
	};
})), Ga = /* @__PURE__ */ n(((e, t) => {
	var n = Wa();
	t.exports = (e, t, r) => n(e, t, ">", r);
})), Ka = /* @__PURE__ */ n(((e, t) => {
	var n = Wa();
	t.exports = (e, t, r) => n(e, t, "<", r);
})), qa = /* @__PURE__ */ n(((e, t) => {
	var n = Ia();
	t.exports = (e, t, r) => (e = new n(e, r), t = new n(t, r), e.intersects(t, r));
})), Ja = /* @__PURE__ */ n(((e, t) => {
	var n = Ra(), r = xa();
	t.exports = (e, t, i) => {
		let a = [], o = null, s = null, c = e.sort((e, t) => r(e, t, i));
		for (let e of c) n(e, t, i) ? (s = e, o ||= e) : (s && a.push([o, s]), s = null, o = null);
		o && a.push([o, null]);
		let l = [];
		for (let [e, t] of a) e === t ? l.push(e) : !t && e === c[0] ? l.push("*") : t ? e === c[0] ? l.push(`<=${t}`) : l.push(`${e} - ${t}`) : l.push(`>=${e}`);
		let u = l.join(" || "), d = typeof t.raw == "string" ? t.raw : String(t);
		return u.length < d.length ? u : t;
	};
})), Ya = /* @__PURE__ */ n(((e, t) => {
	var n = Ia(), r = La(), { ANY: i } = r, a = Ra(), o = xa(), s = (e, t, r = {}) => {
		if (e === t) return !0;
		e = new n(e, r), t = new n(t, r);
		let i = !1;
		OUTER: for (let n of e.set) {
			for (let e of t.set) {
				let t = u(n, e, r);
				if (i ||= t !== null, t) continue OUTER;
			}
			if (i) return !1;
		}
		return !0;
	}, c = [new r(">=0.0.0-0")], l = [new r(">=0.0.0")], u = (e, t, n) => {
		if (e === t) return !0;
		if (e.length === 1 && e[0].semver === i) {
			if (t.length === 1 && t[0].semver === i) return !0;
			e = n.includePrerelease ? c : l;
		}
		if (t.length === 1 && t[0].semver === i) {
			if (n.includePrerelease) return !0;
			t = l;
		}
		let r = /* @__PURE__ */ new Set(), s, u;
		for (let t of e) t.operator === ">" || t.operator === ">=" ? s = d(s, t, n) : t.operator === "<" || t.operator === "<=" ? u = f(u, t, n) : r.add(t.semver);
		if (r.size > 1) return null;
		let p;
		if (s && u && (p = o(s.semver, u.semver, n), p > 0 || p === 0 && (s.operator !== ">=" || u.operator !== "<="))) return null;
		for (let e of r) {
			if (s && !a(e, String(s), n) || u && !a(e, String(u), n)) return null;
			for (let r of t) if (!a(e, String(r), n)) return !1;
			return !0;
		}
		let m, h, g, _, v = u && !n.includePrerelease && u.semver.prerelease.length ? u.semver : !1, y = s && !n.includePrerelease && s.semver.prerelease.length ? s.semver : !1;
		v && v.prerelease.length === 1 && u.operator === "<" && v.prerelease[0] === 0 && (v = !1);
		for (let e of t) {
			if (_ = _ || e.operator === ">" || e.operator === ">=", g = g || e.operator === "<" || e.operator === "<=", s) {
				if (y && e.semver.prerelease && e.semver.prerelease.length && e.semver.major === y.major && e.semver.minor === y.minor && e.semver.patch === y.patch && (y = !1), e.operator === ">" || e.operator === ">=") {
					if (m = d(s, e, n), m === e && m !== s) return !1;
				} else if (s.operator === ">=" && !a(s.semver, String(e), n)) return !1;
			}
			if (u) {
				if (v && e.semver.prerelease && e.semver.prerelease.length && e.semver.major === v.major && e.semver.minor === v.minor && e.semver.patch === v.patch && (v = !1), e.operator === "<" || e.operator === "<=") {
					if (h = f(u, e, n), h === e && h !== u) return !1;
				} else if (u.operator === "<=" && !a(u.semver, String(e), n)) return !1;
			}
			if (!e.operator && (u || s) && p !== 0) return !1;
		}
		return !(s && g && !u && p !== 0 || u && _ && !s && p !== 0 || y || v);
	}, d = (e, t, n) => {
		if (!e) return t;
		let r = o(e.semver, t.semver, n);
		return r > 0 ? e : r < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
	}, f = (e, t, n) => {
		if (!e) return t;
		let r = o(e.semver, t.semver, n);
		return r < 0 ? e : r > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
	};
	t.exports = s;
})), Xa = /* @__PURE__ */ n(((e, t) => {
	var n = la(), r = sa(), i = $(), a = da();
	t.exports = {
		parse: fa(),
		valid: pa(),
		clean: ma(),
		inc: ha(),
		diff: ga(),
		major: _a(),
		minor: va(),
		patch: ya(),
		prerelease: ba(),
		compare: xa(),
		rcompare: Sa(),
		compareLoose: Ca(),
		compareBuild: wa(),
		sort: Ta(),
		rsort: Ea(),
		gt: Da(),
		lt: Oa(),
		eq: ka(),
		neq: Aa(),
		gte: ja(),
		lte: Ma(),
		cmp: Na(),
		coerce: Pa(),
		Comparator: La(),
		Range: Ia(),
		satisfies: Ra(),
		toComparators: za(),
		maxSatisfying: Ba(),
		minSatisfying: Va(),
		minVersion: Ha(),
		validRange: Ua(),
		outside: Wa(),
		gtr: Ga(),
		ltr: Ka(),
		intersects: qa(),
		simplifyRange: Ja(),
		subset: Ya(),
		SemVer: i,
		re: n.re,
		src: n.src,
		tokens: n.t,
		SEMVER_SPEC_VERSION: r.SEMVER_SPEC_VERSION,
		RELEASE_TYPES: r.RELEASE_TYPES,
		compareIdentifiers: a.compareIdentifiers,
		rcompareIdentifiers: a.rcompareIdentifiers
	};
})), Za, Qa, $a, eo, to, no = t((() => {
	w(), ye(), ge(), rt(), y(), g(), Je(), $e(), j(), Za = /* @__PURE__ */ e(Xa(), 1), _e(), Qa = ["copilot-toolbar #play-mode-radio-btn", "copilot-toolbar"], $a = 1440 * 60 * 1e3, eo = [
		{
			icon: "designServices",
			text: "Edit pages and components visually"
		},
		{
			icon: "palette",
			text: "Update your theme with a live preview"
		},
		{
			icon: "sparkles",
			text: "Create views from screenshots or Figma designs"
		},
		{
			icon: "experiment",
			text: "Generate and record UI tests"
		},
		{
			icon: "verifiedUser",
			text: "Get email alerts about security vulnerabilities"
		}
	], to = class extends ve {
		constructor(...e) {
			super(...e), this.opened = !1, this.dismissedThisSession = !1, this.dontShowAgain = !1, this.updateVisibility = () => {
				this.opened = this.shouldShow() && !this.dismissedThisSession;
			}, this.handleOpenedChanged = (e) => {
				e.target === e.currentTarget && e.detail.value && (this.shownTrackingProperties = this.getTrackingProperties(), S("sign-up-nudge-shown", this.shownTrackingProperties));
			}, this.close = () => {
				S("sign-up-nudge-dismissed", this.shownTrackingProperties ?? this.getTrackingProperties());
				let e = this.dontShowAgain ? this.getVaadinMajorMinorVersion() ?? null : null;
				e !== null && S("sign-up-nudge-do-not-show-again", { version: e }), this.dismissedThisSession = !0, this.opened = !1, M.dismissSignUpNudge(Date.now(), e);
			}, this.signInClickListener = () => {
				S("sign-up-nudge-sign-up-clicked", this.shownTrackingProperties ?? this.getTrackingProperties()), Qe(), this.dismissedThisSession = !0, this.opened = !1;
			};
		}
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), window.addEventListener("walkthrough-opened-changed", this.updateVisibility), this.autorun(this.updateVisibility);
		}
		disconnectedCallback() {
			window.removeEventListener("walkthrough-opened-changed", this.updateVisibility), super.disconnectedCallback();
		}
		shouldShow() {
			let e = M.getConfigurationCreatedTimeStamp(), t = M.getSignUpNudgeDismissedTimeStamp(), n = this.getVaadinMajorMinorVersion(), r = Date.now(), i = A.loginCheckActive, a = A.userInfo, o = M.getSignUpNudgeDismissedVersions();
			return !(document.querySelector("copilot-main")?.walkthrough?.opened || i || !a || a.hasLocalKey !== !1 || !n || e === null || !Number.isFinite(e) || r < e + $a || t !== null && r < t + 7 * $a || o.includes(n));
		}
		firstUpdated(e) {
			super.firstUpdated(e), requestAnimationFrame(() => this.resolveTarget());
		}
		resolveTarget() {
			let e = this.getRootNode();
			for (let t of Qa) {
				let n = e.querySelector(t);
				if (n) {
					this.target = n;
					return;
				}
			}
		}
		promote() {
			if (!this.opened) return;
			let e = this.querySelector("vaadin-popover")?.shadowRoot?.querySelector("vaadin-popover-overlay");
			e instanceof HTMLElement && e.matches(":popover-open") && (e.hidePopover(), e.showPopover());
		}
		render() {
			return m`
      <vaadin-popover
        accessible-name="Get more from your DevTools"
        no-close-on-outside-click
        position="top-end"
        theme="arrow no-padding"
        .opened="${this.opened && !!this.target}"
        .target="${this.opened ? this.target : void 0}"
        .trigger="${[]}"
        @opened-changed="${this.handleOpenedChanged}"
        @closed="${() => {
				this.opened && this.close();
			}}">
        ${this.opened && this.target ? this.renderContent() : _}
      </vaadin-popover>
    `;
		}
		renderContent() {
			let e = this.getVaadinMajorMinorVersion();
			return m`
      <section class="flex flex-col">
        <header class="flex gap-1 items-center pe-2 ps-4 py-2">
          <h2 class="font-bold me-auto my-0 text-xs truncate uppercase">Get more from your DevTools</h2>
          <vaadin-button aria-label="Close" theme="icon tertiary" @click="${this.close}">
            <vaadin-icon .svg="${C.close}"></vaadin-icon>
            <vaadin-tooltip slot="tooltip" text="Close"></vaadin-tooltip>
          </vaadin-button>
        </header>
        <div class="flex flex-col pb-4 px-4 w-xs">
          <p class="mb-2.5 mt-0 text-secondary">Sign in with a free Vaadin account to:</p>
          <ul class="flex flex-col list-none mb-4 mt-0 p-0">
            ${eo.map((e) => m`
                <li class="flex gap-2 items-center py-1.5">
                  <vaadin-icon class="flex-shrink-0 icon-sm text-secondary" .svg="${C[e.icon]}"></vaadin-icon>
                  <span>${e.text}</span>
                </li>
              `)}
          </ul>
          <vaadin-button class="mb-3 w-full" theme="primary blue" @click="${this.signInClickListener}">
            Sign In
            <vaadin-badge class="bg-black/20 text-white/75" slot="suffix">Free</vaadin-badge>
          </vaadin-button>
          ${e ? m`<div class="flex justify-center">
                <vaadin-checkbox
                  class="text-secondary"
                  theme="small"
                  label="Don't show again for Vaadin ${e}"
                  .checked="${this.dontShowAgain}"
                  @change="${(e) => {
				this.dontShowAgain = e.target.checked;
			}}"></vaadin-checkbox>
              </div>` : _}
        </div>
      </section>
    `;
		}
		getVaadinMajorMinorVersion() {
			let e = N.serverVersions.find((e) => e.name === "Vaadin")?.version, t = e ? Za.default.parse(e) ?? Za.default.coerce(e) : null;
			return t ? `${t.major}.${t.minor}` : void 0;
		}
		getTrackingProperties() {
			let e = M.getConfigurationCreatedTimeStamp();
			return {
				daysSinceConfigCreated: e !== null && Number.isFinite(e) ? Math.max(0, Math.floor((Date.now() - e) / $a)) : 0,
				timestampBackfilled: M.isConfigurationTimestampBackfilled(),
				previouslyDismissed: M.getSignUpNudgeDismissedTimeStamp() !== null,
				version: this.getVaadinMajorMinorVersion() ?? null
			};
		}
	}, E([D()], to.prototype, "opened", void 0), E([D()], to.prototype, "dontShowAgain", void 0), E([D()], to.prototype, "target", void 0), to = E([he("copilot-sign-up-nudge")], to);
})), ro, io, ao, oo, so = t((() => {
	ro = /* @__PURE__ */ e(Xa(), 1), $e(), et(), r(), s(), oe(), T(), w(), j(), io = (e) => ro.default.valid(e) ?? ro.default.valid(ro.default.coerce(e)), ao = (e, t) => tt({
		type: u.INFORMATION,
		message: `Welcome to Vaadin ${e}`,
		details: f(m`<a class="ahreflike no-underline" href="${t}" target="_blank">See what's new</a>`),
		delay: 8e3
	})?.id, oo = window.Vaadin.copilot.eventbus, oo.on("notification-dismissed", (e) => {
		let t = A.projectVersionReleaseNoteInfo;
		t?.notificationId === void 0 || t.notificationId !== e.detail.id || !e.detail.autoDismissed || A.setProjectVersionReleaseNoteInfo({
			...t,
			notificationAutoDismissed: !0
		});
	}), oo.on("serverInfo", (e) => {
		let t = e.detail.versions.find((e) => e.name === "Vaadin");
		if (!t) return;
		let n = M.getMostRecentVaadinVersion(), r = t.version;
		c(`${ae}get-release-note-url`, { version: r }, (e) => {
			let t = e.data;
			if (!t.error && t.url) if (n) {
				let e = io(r), i = io(n), a = e !== null && i !== null ? ro.default.gte(e, i) : r === n, o;
				e !== null && i !== null && ro.default.gt(e, i) && (o = ao(r, t.url), M.setMostRecentReleaseNoteDismissed(!1), M.setMostRecentVaadinVersion(r)), A.setProjectVersionReleaseNoteInfo({
					mostRecentVersion: a,
					vaadinVersion: r,
					url: t.url,
					notificationId: o
				});
			} else M.setMostRecentReleaseNoteDismissed(!1), M.setMostRecentVaadinVersion(r), A.setProjectVersionReleaseNoteInfo({
				mostRecentVersion: !0,
				vaadinVersion: r,
				url: t.url
			});
		});
	});
})), co, lo = t((() => {
	ye(), w(), zt(), Oe(), j(), Me(), ge(), _e(), co = class extends ve {
		constructor(...e) {
			super(...e), this.handleESC = async (e) => {
				if (Ne().appInteractable || e.key !== "Escape") return;
				let t = A.currentUnsavedChangesConfiguration;
				t && (e.preventDefault(), e.stopPropagation(), await t.cancel?.(), A.setCurrentUnsavedChangesConfiguration(null));
			};
		}
		createRenderRoot() {
			return this;
		}
		connectedCallback() {
			super.connectedCallback(), this.addESCListener();
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this.removeESCListener();
		}
		render() {
			let e = A.currentUnsavedChangesConfiguration;
			return e ? m` <vaadin-dialog
      id="${e.dialogId ?? "copilot-unsaved-dialog"}"
      no-close-on-outside-click
      no-close-on-esc
      class="${e.dialogClassName ?? "copilot-unsaved-dialog"}"
      modal
      theme="no-padding"
      opened
      ${It(() => m`
          <h2 class="font-bold me-auto my-0 text-xs truncate uppercase">${e.title ?? "Unsaved Changes"}</h2>
        `)}
      ${Ft(() => m` <div class="pb-4 px-4">
            <p class="m-0 max-w-xs">${e.message}</p>
          </div>`)}
      ${Lt(() => m`
          <vaadin-button
            class="me-auto text-ruby-11"
            theme="tertiary"
            @click=${async () => {
				!e || !e.discard || (await e.discard(), queueMicrotask(() => De()));
			}}
            >Discard</vaadin-button
          >
          <vaadin-button
            theme="tertiary"
            @click=${async () => {
				await e.cancel?.(), A.setCurrentUnsavedChangesConfiguration(null);
			}}
            >Cancel</vaadin-button
          >
          <vaadin-button
            theme="primary"
            @click=${async () => {
				if (!e || !e.save) return;
				let t = !1, n = await e.save();
				typeof n == "boolean" ? n && (t = !0) : t = !0, t && queueMicrotask(() => De());
			}}
            >Save</vaadin-button
          >
        `)}></vaadin-dialog>` : _;
		}
		addESCListener() {
			document.addEventListener("keydown", this.handleESC, { capture: !0 });
		}
		removeESCListener() {
			document.removeEventListener("keydown", this.handleESC, { capture: !0 });
		}
	}, co = E([he("copilot-unsaved-dialog")], co);
}));
//#endregion
t((() => {
	Vt(), y(), Kt(), Ee(), Yt(), Xt(), en(), nn(), sn(), ln(), pn(), An(), Pn(), Xi(), ia(), oa(), no(), so(), lo(), Se(), k.on("copilot-java-after-update", (e) => {
		e.detail.classes.find((e) => e.routePath !== void 0) && k.emit("update-routes", {});
	});
}))();
