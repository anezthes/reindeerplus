import { n as e } from "./chunk-DiqZc92J.js";
import { $ as t, I as n, L as r, Q as i, St as a, _ as o, at as s, ct as c, i as l, it as u, n as ee, st as d, t as te, tt as ne, vt as f, w as p, x as m } from "./icons-BHa5y0eM.js";
import { f as h, h as g } from "./consts-BsP-JCic.js";
import { a as _, i as v, n as y, r as b } from "./copilot-ui-state-DYy5QWda.js";
import { i as x, n as re, r as ie, t as ae } from "./directive-CZ105jp5.js";
import { n as oe, t as se } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as S, r as C } from "./copilot-notification-DfOo3lkk.js";
import { n as ce, t as w } from "./early-project-state-D-4_8bD-.js";
//#region node_modules/lit-html/directives/unsafe-html.js
var T, E, le = e((() => {
	d(), ie(), T = class extends re {
		constructor(e) {
			if (super(e), this.it = u, e.type !== x.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
		}
		render(e) {
			if (e === u || e == null) return this._t = void 0, this.it = e;
			if (e === s) return e;
			if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
			if (e === this.it) return this._t;
			this.it = e;
			let t = [e];
			return t.raw = t, this._t = {
				_$litType$: this.constructor.resultType,
				strings: t,
				values: []
			};
		}
	}, T.directiveName = "unsafeHTML", T.resultType = 1, E = ae(T);
})), D = e((() => {
	le();
}));
//#endregion
//#region frontend/copilot/shared/copilot-vaadin-login.ts
function O() {
	let e = window;
	return e.Vaadin ??= {}, e.Vaadin.copilot ??= {}, e.Vaadin.copilot.vaadinLogin ??= {
		activePopup: null,
		pendingLaunch: null,
		listenersRegistered: !1
	}, e.Vaadin.copilot.vaadinLogin;
}
function k() {
	let e = O();
	if (e.activePopup && !e.activePopup.closed) return e.activePopup.focus(), e.pendingLaunch ? e.pendingLaunch : (e.signInStartedAt = Date.now(), Promise.resolve(!0));
	let t = A().then((t) => (t && (e.signInStartedAt = Date.now()), t));
	return e.pendingLaunch = t, t.finally(() => {
		e.pendingLaunch === t && (e.pendingLaunch = null);
	}), t;
}
async function A() {
	let e = O(), t = null;
	try {
		let n = Math.max(0, window.screenX + (window.outerWidth - 600) / 2), a = Math.max(0, window.screenY + (window.outerHeight - 760) / 2);
		if (t = window.open("about:blank", "_blank", `popup,width=600,height=760,left=${n},top=${a}`), !t) return C({
			message: "Your browser blocked the sign-in popup. Allow popups and try again.",
			type: i.ERROR
		}), !1;
		t.opener = null, e.activePopup = t;
		let o = await r(`${h}log-in`, {}, (e) => {
			if (!H(e.data, {})) {
				if (e.data.alreadySignedIn === !0) return { alreadySignedIn: !0 };
				if (typeof e.data.loginUrl != "string" || !e.data.loginUrl) {
					C({
						message: "Unable to start sign-in. Please try again.",
						type: i.ERROR
					});
					return;
				}
				return {
					alreadySignedIn: !1,
					loginUrl: e.data.loginUrl
				};
			}
		});
		return !o || o.alreadySignedIn ? (t.close(), e.activePopup === t && (e.activePopup = null), o?.alreadySignedIn === !0) : t.closed ? !1 : (t.location.replace(o.loginUrl), !0);
	} catch {
		return t?.close(), e.activePopup === t && (e.activePopup = null), C({
			message: "Unable to start sign-in. Please try again.",
			type: i.ERROR
		}), !1;
	}
}
var j = e((() => {
	n(), _(), $(), g(), S(), t(), O().listenersRegistered || (v.on("copilot-login-failed", (e) => {
		O().signInStartedAt = void 0, H(e.detail, {}), e.preventDefault();
	}), v.on("open-vaadin-login-popup", (e) => {
		k(), e.preventDefault();
	}), O().listenersRegistered = !0);
}));
//#endregion
//#region frontend/copilot/shared/copilot-userinfo-util.ts
function ue() {
	let e = y.userInfo;
	return !e || e.copilotProjectCannotLeaveLocalhost ? !1 : oe.isSendErrorReportsAllowed();
}
var de = e((() => {
	l(), b(), $(), se(), m(), S(), t(), j();
}));
//#endregion
//#region frontend/copilot/shared/hotswap-utils.ts
function M() {
	return y.idePluginState?.supportedActions?.find((e) => e === "restartApplication");
}
function N() {
	r(`${h}plugin-restart-application`, {}, () => {}).catch((e) => {
		R("Error restarting server", e);
	});
}
function fe() {
	return w.jdkInfo?.jrebel || w.jdkInfo?.runningWitHotswap && w.jdkInfo?.runningWithExtendClassDef;
}
var P = e((() => {
	n(), g(), $(), _(), S(), t(), b(), ce();
}));
//#endregion
//#region frontend/copilot/shared/copilot-error-handler.ts
function F(e) {
	if (e === void 0) return !1;
	let t = Object.keys(e);
	return t.length === 1 && t.includes("message") || t.length >= 3 && t.includes("message") && t.includes("exceptionMessage") && t.includes("exceptionStacktrace");
}
function I() {
	let e = "A server restart is required";
	return M() ? o(c`${e}${L()}`) : o(c`${e}`);
}
function L() {
	return M() ? c`<vaadin-button
      class="mt-2"
      theme="primary"
      @click=${(e) => {
		let t = e.target;
		t.disabled = !0, t.innerText = "Restarting...", N();
	}}>
      Restart Now
    </vaadin-button>` : u;
}
function R(e, t) {
	let n = t;
	if (n && Y(n)) {
		X(n);
		return;
	}
	let r = F(t) ? t.exceptionMessage ?? t.message : t, a = {
		type: i.ERROR,
		message: "Copilot internal error",
		details: e + (r ? `\n${r}` : "")
	};
	F(t) && t.suggestRestart && M() && (a.details = o(c`${e}<br />${r} ${L()}`), a.delay = 3e4), p(a);
	let s;
	s = t instanceof Error ? t.stack : F(t) ? t?.exceptionStacktrace?.join("\n") : t?.toString(), v.emit("system-info-with-callback", {
		callback: (t) => v.send("copilot-error", {
			message: `Copilot internal error: ${e}`,
			details: s,
			versions: t
		}),
		notify: !1
	});
}
function z(e) {
	return e?.stack?.includes("cdn.vaadin.com/copilot") || e?.stack?.includes("/copilot/copilot/") || e?.stack?.includes("/copilot/copilot-private/");
}
function B() {
	let e = window.onerror;
	window.onerror = (t, n, r, i, a) => {
		if (z(a)) {
			R(t.toString(), a);
			return;
		}
		e && e(t, n, r, i, a);
	}, a((e) => {
		z(e) && R("", e);
	});
	let t = window.Vaadin.ConsoleErrors;
	if (Array.isArray(t)) for (let e of t) Array.isArray(e) ? Q.push(...e) : Q.push(e);
	V((e) => Q.push(e));
}
function pe(e, t, n, r, i, a) {
	let o = { ...e }, s = window.Vaadin.copilot.tree, c = window.Vaadin.copilot.customComponentHandler;
	o.nodes.forEach((e) => {
		e.node = s.allNodesFlat.find((t) => {
			if (!t.isFlowComponent) return !1;
			let n = t.node;
			return n.uiId === e.uiId && n.nodeId === e.nodeId;
		});
	});
	let l = [];
	n && l.push(`Error Message -> ${n}`), r && l.push(`Error Details -> ${r}`), l.push(`Active Level -> ${c.getActiveDrillDownContext() ? c.getActiveDrillDownContext()?.nameAndIdentifier : "No active level"}`), o.nodes.length > 0 && (l.push("\nRelevant Nodes:"), o.nodes.forEach((e) => {
		l.push(`${e.relevance} -> ${e.node?.nameAndIdentifier ?? "Node not found"}`);
	})), o.relevantPairs.length > 0 && (l.push("\nAdditional Info:"), o.relevantPairs.forEach((e) => {
		l.push(`${e.relevance} -> ${e.value}`);
	})), a && (l.push("Versions"), l.push(a));
	let u = {
		name: "Info",
		content: l.join("\n")
	};
	o.items.unshift(u), i && o.items.push({
		name: "Stacktrace",
		content: i
	}), v.emit("system-info-with-callback", {
		callback: (e) => {
			o.items.push({
				name: "Versions",
				content: e
			}), t(o);
		},
		notify: !1
	});
}
function V(e) {
	let t = window.Vaadin.ConsoleErrors;
	window.Vaadin.ConsoleErrors = { push: (n) => {
		n[0] === null || n[0] === void 0 || (n[0].type !== void 0 && n[0].message !== void 0 ? e({
			type: n[0].type,
			message: n[0].message,
			internal: !!n[0].internal,
			details: n[0].details,
			link: n[0].link
		}) : e({
			type: i.ERROR,
			message: n.map((e) => me(e)).join(" "),
			internal: !1
		}), t.push(n));
	} };
}
function me(e) {
	return e.message ? e.message.toString() : e.toString();
}
var H, U, W, G, K, q, J, Y, X, Z, Q, $ = e((() => {
	ne(), D(), f(), _(), b(), de(), P(), m(), t(), ee(), H = (e, t) => e.error ? (Z(e.error, t), !0) : !1, U = (e, t, n) => {
		p({
			type: i.ERROR,
			message: e,
			details: o(c`${W(t)} ${K(n)}`),
			delay: 3e4
		});
	}, W = (e) => e.length === 0 ? u : e.length < 80 ? G(e) : c`<vaadin-details class="flex flex-col peer w-full" theme="no-padding reverse">
    <vaadin-details-summary class="font-medium -ms-3 self-start text-secondary text-xs" slot="summary"
      >Details</vaadin-details-summary
    >
    ${G(e)}
  </vaadin-details>`, G = (e) => c`<code
    class="bg-gray-3 dark:bg-gray-6 box-border inline-block mb-3 mt-2 pe-8 ps-3 py-1.75 relative rounded-md text-xs truncate w-full"
    >${E(e)}<copilot-copy></copilot-copy
  ></code>`, K = (e) => e ? c`
    <vaadin-button
      class="peer-has-[[opened]]:mt-2"
      @click="${() => {
		e && v.emit("submit-exception-report-clicked", e);
	}}"
      id="report-issue">
      <vaadin-icon slot="prefix" .svg="${te.bugReport}"></vaadin-icon>
      Report Issue</vaadin-button
    >
  ` : u, q = (e, t, n, r, i) => {
		i ? pe(i, (n) => {
			U(e, t, n);
		}, e, t, n) : U(e, t), ue() && (r?.templateData && typeof r.templateData == "string" && r.templateData.startsWith("data") && (r.templateData = "<IMAGE_DATA>"), v.emit("system-info-with-callback", {
			callback: (t) => v.send("copilot-error", {
				message: e,
				details: String(n).replace("	", "\n") + (r ? `\n \nRequest: \n${JSON.stringify(r)}\n` : ""),
				versions: t
			}),
			notify: !1
		})), y.clearOperationWaitsHmrUpdate();
	}, J = ["unsupported-source-language", "mixed-language-not-supported"], Y = (e) => !!e?.code && J.includes(e.code), X = (e) => {
		p({
			type: i.WARNING,
			message: e.exceptionMessage?.trim() || e.message
		}), y.clearOperationWaitsHmrUpdate();
	}, Z = (e, t) => {
		if (Y(e)) {
			X(e);
			return;
		}
		q(e.message, e.exceptionMessage ?? "", e.exceptionStacktrace?.join("\n") ?? "", t, e.exceptionReport);
	}, Q = [];
}));
//#endregion
export { H as a, P as c, fe as d, j as f, E as h, R as i, N as l, D as m, Q as n, $ as o, k as p, I as r, B as s, V as t, M as u };
