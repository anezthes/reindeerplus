import { n as e } from "./chunk-DiqZc92J.js";
import { f as t, h as n } from "./consts-BsP-JCic.js";
//#region frontend/copilot/shared/dom-utils.ts
function r(e) {
	return e.parentElement ?? e.parentNode?.host;
}
function i(e) {
	if (e.assignedSlot) return i(e.assignedSlot);
	if (e.parentElement) return e.parentElement;
	if (e.parentNode instanceof ShadowRoot) return e.parentNode.host;
}
function a(e) {
	if (e instanceof Node) {
		let n = A(e);
		return e instanceof HTMLElement && n.push(e), n.map((e) => e.localName).some((e) => e.startsWith(t));
	}
	return !1;
}
function o(e) {
	return e instanceof Element;
}
function s(e) {
	return e.startsWith("vaadin-") ? e.substring(7).split("-").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ") : e;
}
function c(e) {
	return [
		"vaadin-grid-column",
		"vaadin-grid-column-group",
		"vaadin-grid-pro-edit-column",
		"vaadin-grid-selection-column"
	].includes(e.localName);
}
function l(e) {
	if (!e) return;
	if (e.id) return `#${e.id}`;
	if (!e.children) return;
	let t = Array.from(e.children).find((e) => e.localName === "label");
	if (t) return t.outerText.trim();
	let n = Array.from(e.childNodes).find((e) => e.nodeType === Node.TEXT_NODE && e.textContent && e.textContent.trim().length > 0);
	if (n && n.textContent) return n.textContent.trim();
	if (c(e) && e._headerCell?._content) return e._headerCell?._content?.textContent.trim();
}
function u(e) {
	return e instanceof Element && typeof e.getBoundingClientRect == "function" ? e.getBoundingClientRect() : d(e);
}
function d(e) {
	let t = document.createRange();
	t.selectNode(e);
	let n = t.getBoundingClientRect();
	return t.detach(), n;
}
function f() {
	let e = document.activeElement;
	for (; e?.shadowRoot && e.shadowRoot.activeElement;) e = e.shadowRoot.activeElement;
	return e;
}
function p(e) {
	let t = e;
	if (!(t instanceof Element)) return;
	let n = [];
	for (; t && t.nodeType === Node.ELEMENT_NODE;) {
		let e = t.nodeName.toLowerCase();
		if (t.id) {
			e += `#${t.id}`, n.unshift(e);
			break;
		} else {
			let n = t, r = 1;
			for (; n = n.previousElementSibling;) n.nodeName.toLowerCase() === e && r++;
			r !== 1 && (e += `:nth-of-type(${r})`);
		}
		n.unshift(e), t = t.parentNode;
	}
	let r = n.findIndex((e) => e.startsWith("flow-container-root"));
	return r !== -1 && n.splice(r, 1), n.join(" > ");
}
function m(e) {
	if (window.getComputedStyle(e).position === "fixed") return document.documentElement;
	let t = i(e);
	for (; t && t !== document.body;) {
		let e = window.getComputedStyle(t), n = e.overflowY, r = e.overflowX, a = /(auto|scroll)/.test(n) && t.scrollHeight > t.clientHeight, o = /(auto|scroll)/.test(r) && t.scrollWidth > t.clientWidth;
		if (a || o) return t;
		if (e.position === "fixed") return document.documentElement;
		t = i(t);
	}
	return document.documentElement;
}
function h(e, t) {
	return g(e, t) && _(t);
}
function g(e, t) {
	let n = m(e), r = n.getBoundingClientRect();
	if (n === document.documentElement || n === document.body) {
		let e = window.innerWidth || document.documentElement.clientWidth, n = window.innerHeight || document.documentElement.clientHeight;
		return t.top < n && t.bottom > 0 && t.left < e && t.right > 0;
	}
	return t.bottom > r.top && t.top < r.bottom && t.right > r.left && t.left < r.right;
}
function _(e) {
	return e.bottom > 0 && e.right > 0 && e.top < window.innerHeight && e.left < window.innerWidth;
}
function v(e) {
	let t = y(e), n = j(t);
	!t.every((e) => h(e, n)) && t.length > 0 && t[0].scrollIntoView();
}
function y(e) {
	let t = e;
	if (!t) return [];
	let { element: n } = t;
	if (n) {
		let e = t.element;
		if (n.localName === "vaadin-popover" || n.localName === "vaadin-dialog") {
			let t = e._overlayElement.shadowRoot.querySelector("[part=\"overlay\"]");
			if (t) return [t];
		}
		if (c(n) && e._headerCell) return [e._headerCell];
		if (n.localName === "vaadin-login-overlay") {
			let t = e.shadowRoot?.querySelector("vaadin-login-overlay-wrapper")?.shadowRoot?.querySelector("[part=\"card\"]");
			if (t) return [t];
		}
		return [n];
	}
	return t.children.flatMap((e) => y(e));
}
function b(e, t) {
	function n(e) {
		if (e instanceof ShadowRoot) for (let t of e.children) {
			let e = n(t);
			if (e) return e;
		}
		else if (e instanceof Element) {
			if (e.tagName.toLowerCase() === t.toLowerCase()) return e;
			for (let t of e.children) {
				let e = n(t);
				if (e) return e;
			}
		}
	}
	return n(e);
}
function x(e) {
	let { clientX: t, clientY: n } = e;
	return t === 0 && n === 0 || !k(document.documentElement.getBoundingClientRect(), t, n);
}
function S(e) {
	if (e.localName === "vaadin-login-overlay" || e.localName === "vaadin-dialog" || c(e)) return !1;
	if (e.localName === "vaadin-form-row") return !0;
	let t = u(e);
	return t.width === 0 || t.height === 0;
}
function C(e) {
	return typeof e.close == "function";
}
function w(e) {
	return (e.localName === "vaadin-dialog" || e.localName === "vaadin-confirm-dialog") && !e.modeless;
}
function T(e) {
	return w(e) && e.opened;
}
function E(e) {
	return [...e.querySelectorAll("*")].flatMap((e) => [...w(e) ? [e] : [], ...e.shadowRoot ? E(e.shadowRoot) : []]);
}
function D(e) {
	let t = [e, ...A(e)].find((e) => T(e));
	if (t) return t;
	let n = document.querySelector("copilot-main")?.shadowRoot, r = n ? E(n).filter((e) => T(e)) : [];
	return r.find((e) => e._overlayElement?._last) ?? r[0];
}
function O(e) {
	if (!e) return "visible";
	let t = e.getBoundingClientRect();
	if (t.width > 0 && t.height > 0) return "visible";
	let n = e, r = "visible";
	for (; n;) {
		let t = window.getComputedStyle(n);
		if (n.hidden || t.display === "none") return n === e ? "self" : "parent";
		if (n.parentNode === null) return r;
		if (n.assignedSlot instanceof HTMLElement) n = n.assignedSlot;
		else if (n.parentNode instanceof HTMLElement) n = n.parentNode;
		else if (n.parentNode instanceof ShadowRoot) {
			let e = n.parentNode.host;
			n = e instanceof HTMLElement ? e : null;
		} else n = null;
	}
	return r;
}
var k, A, j, M, N = e((() => {
	n(), k = (e, t, n) => t >= e.left && t <= e.right && n >= e.top && n <= e.bottom, A = (e) => {
		let t = [], n = r(e);
		for (; n;) t.push(n), n = r(n);
		return t;
	}, j = (e) => {
		if (e.length === 0) return new DOMRect();
		let t = Number.MAX_VALUE, n = Number.MAX_VALUE, r = Number.MIN_VALUE, i = Number.MIN_VALUE, a = new DOMRect();
		return e.map((e) => e.getBoundingClientRect()).filter((e) => !(e.height === 0 && e.width === 0)).forEach((e) => {
			e.x < t && (t = e.x), e.y < n && (n = e.y), e.right > r && (r = e.right), e.bottom > i && (i = e.bottom);
		}), a.x = t, a.y = n, a.width = r - t, a.height = i - n, a;
	}, M = (e, t) => {
		let n = e;
		for (; !(n instanceof HTMLElement && n.localName === "copilot-main");) {
			if (!n.isConnected) return null;
			if (n.parentNode) n = n.parentNode;
			else if (n.host) n = n.host;
			else return null;
			if (n instanceof HTMLElement && n.localName === t) return n;
		}
		return null;
	};
}));
//#endregion
export { s as _, f as a, l as c, o as d, O as f, S as g, k as h, j as i, N as l, x as m, b as n, A as o, a as p, D as r, p as s, M as t, C as u, v };
