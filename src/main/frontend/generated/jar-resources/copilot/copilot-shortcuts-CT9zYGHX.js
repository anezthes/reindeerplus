import { n as e } from "./chunk-DiqZc92J.js";
import { a as t, l as n, o as r, p as i, r as a, t as o } from "./dom-utils-BuRFQilz.js";
import { n as s, t as c } from "./copilot-runtime-overrides-4LYVbQOv.js";
import { a as l, i as u, n as d, r as f } from "./copilot-ui-state-DYy5QWda.js";
import { l as p, n as m, r as h, s as g, t as _ } from "./copilot-unsaved-operation-coordinator-CT37sRyA.js";
import { n as v, t as y } from "./copilot-stored-machine-state-DS3t0BPl.js";
import { n as b, t as x } from "./track-active-mode-event-D1nnwIaO.js";
//#region frontend/copilot/shared/os-utils.ts
function S() {
	let e = window.navigator.userAgent;
	return e.indexOf("Windows") === -1 ? e.indexOf("Mac") === -1 ? e.indexOf("Linux") === -1 ? null : "Linux" : "Mac" : "Windows";
}
function C() {
	return S() === "Mac";
}
function w() {
	return C() ? "⌘" : "Ctrl";
}
var T = e((() => {}));
//#endregion
//#region frontend/copilot/copilot-shortcuts.ts
function E(e) {
	if ((e.ctrlKey || e.metaKey) && e.key === "c" && !e.shiftKey) {
		let e = document.querySelector("copilot-main")?.shadowRoot, t;
		if (t = typeof e?.getSelection == "function" ? e?.getSelection() : document.getSelection() ?? void 0, t && t.rangeCount === 1) {
			let e = t.getRangeAt(0).commonAncestorContainer;
			if (e.nodeType === Node.TEXT_NODE) return i(e);
		}
	}
	return !1;
}
function D(e) {
	let t = o(e, "vaadin-context-menu-overlay");
	if (!t) return !1;
	let n = t.owner;
	return n ? !!o(n, "copilot-component-overlay") : !1;
}
function O() {
	return d.idePluginState?.supportedActions?.find((e) => e === "undo");
}
function k(e) {
	let t = e;
	if (_(e)) return !0;
	let n = r(t);
	for (let e of n) if (_(e)) return !0;
	return !1;
}
function A(e, t) {
	let n = a(e);
	if (!n) return !1;
	let r = new CustomEvent("vaadin-overlay-escape-press", {
		cancelable: !0,
		detail: { sourceEvent: t }
	});
	return n._overlayElement?.dispatchEvent(r), r.defaultPrevented || (n.opened = !1), !0;
}
var j, M, N, P, F, I, L, R, z, B, V, H = e((() => {
	l(), f(), T(), c(), y(), n(), p(), x(), h(), j = !1, M = 0, N = (e) => {
		if (v.isActivationShortcut() && (s.toolbarExpandMode.value ?? v.getToolbarExpandMode()) !== "never") if (e.key === "Shift" && !e.ctrlKey && !e.altKey && !e.metaKey) j = !0;
		else if (j && e.shiftKey && (e.key === "Control" || e.key === "Meta")) {
			if (M++, M === 2) return m(() => {
				d.activeMode === "play" ? d.lastNonPlayMode === void 0 ? d.setActiveMode("edit", !0) : d.setActiveMode(d.lastNonPlayMode, !0) : d.setActiveMode("play", !0), b();
			}, "mode-change"), M = 0, !0;
			setTimeout(() => {
				M = 0;
			}, 500);
		} else M = 0;
		return !1;
	}, P = (e) => {
		if (N(e)) {
			e.stopPropagation();
			return;
		}
		if (g()?.appInteractable) return;
		let n = t();
		if (!n) return;
		let r = D(n), i = o(n, "vaadin-dialog") ?? (n.localName === "vaadin-dialog" ? n : null), a = i !== null && i.hasAttribute("panel-container"), s = n.localName === "copilot-main", c = o(n, "copilot-outline-panel") !== null, l = o(n, "copilot-toolbar") !== null;
		if (!s && !r && e.key !== "Escape" && !c && !l) {
			e.stopPropagation();
			return;
		}
		let f = !0, p = !1;
		if (E(e)) f = !1;
		else if (e.key === "Escape") {
			if (k(n) || A(n, e)) {
				e.stopPropagation();
				return;
			}
			u.emit("escape-key-pressed", { event: e });
		} else L(e) && d.activeMode === "edit" && (!a || c) ? (u.emit("delete-selected", {}), p = !0) : (e.ctrlKey || e.metaKey) && e.key === "d" && d.activeMode === "edit" && (!a || c) ? (u.emit("duplicate-selected", {}), p = !0) : (e.ctrlKey || e.metaKey) && e.key === "b" && (!a || c) ? (u.emit("show-selected-in-ide", { attach: e.shiftKey }), p = !0) : (e.ctrlKey || e.metaKey) && e.key === "z" && O() && (!a || c) ? (u.emit("undoRedo", { undo: !e.shiftKey }), p = !0) : E(e) || u.emit("keyboard-event", { event: e });
		d.setMultiSelectionOn(I(e)), d.setPierceModifierOn(R(e)), f && e.stopPropagation(), p && e.preventDefault();
	}, F = (e) => {
		g()?.appInteractable || t() && (I(e) && d.setMultiSelectionOn(!1), R(e) && d.setPierceModifierOn(!1));
	}, I = (e) => e.key === "Shift" && !e.ctrlKey && !e.altKey && !e.metaKey, L = (e) => (e.key === "Backspace" || e.key === "Delete") && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey, R = (e) => (e.key === "Control" || e.key === "Meta") && !e.altKey, z = w(), B = "⇧", V = {
		toggleCopilot: `<kbd>${B} + ${z} ${z}</kbd>`,
		openAiPopover: `<kbd>${B} + Space</kbd>`,
		undo: `<kbd>${z} + Z</kbd>`,
		redo: `<kbd>${z} + ${B} + Z</kbd>`,
		duplicate: `<kbd>${z} + D</kbd>`,
		goToSource: `<kbd>${z} + B</kbd>`,
		goToAttachSource: `<kbd>${z} + ${B} + B</kbd>`,
		selectParent: "<kbd>←</kbd>",
		selectPreviousSibling: "<kbd>↑</kbd>",
		selectNextSibling: "<kbd>↓</kbd>",
		delete: "<kbd>DEL</kbd>",
		copy: `<kbd>${z} + C</kbd>`,
		paste: `<kbd>${z} + V</kbd>`,
		multiSelection: `<kbd>${B}</kbd>`,
		pierceModifier: `<kbd>${z}</kbd>`
	};
}));
//#endregion
export { V as a, H as i, F as n, P as r, N as t };
