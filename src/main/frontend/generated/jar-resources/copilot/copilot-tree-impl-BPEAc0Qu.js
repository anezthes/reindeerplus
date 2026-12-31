import { n as e } from "./chunk-DiqZc92J.js";
import { $ as t, A as n, B as r, F as i, H as a, I as o, J as s, L as c, M as ee, O as l, P as u, Q as d, U as f, V as p, W as m, X as h, Y as g, q as _, z as v } from "./icons-BHa5y0eM.js";
import { c as y, h as te, o as b } from "./consts-BsP-JCic.js";
import { _ as x, c as S, d as C, f as w, g as T, l as ne } from "./dom-utils-BuRFQilz.js";
import { a as E, i as D } from "./copilot-ui-state-DYy5QWda.js";
import { i as O, o as k, r as A } from "./copilot-error-handler-Ch4HvbLf.js";
import { n as j, r as M } from "./copilot-notification-DfOo3lkk.js";
//#region node_modules/uuid/dist/stringify.js
function N(e, t = 0) {
	return (P[e[t + 0]] + P[e[t + 1]] + P[e[t + 2]] + P[e[t + 3]] + "-" + P[e[t + 4]] + P[e[t + 5]] + "-" + P[e[t + 6]] + P[e[t + 7]] + "-" + P[e[t + 8]] + P[e[t + 9]] + "-" + P[e[t + 10]] + P[e[t + 11]] + P[e[t + 12]] + P[e[t + 13]] + P[e[t + 14]] + P[e[t + 15]]).toLowerCase();
}
var P, F = e((() => {
	P = [];
	for (let e = 0; e < 256; ++e) P.push((e + 256).toString(16).slice(1));
}));
//#endregion
//#region node_modules/uuid/dist/rng.js
function I() {
	if (!L) {
		if (typeof crypto > "u" || !crypto.getRandomValues) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
		L = crypto.getRandomValues.bind(crypto);
	}
	return L(R);
}
var L, R, z = e((() => {
	R = new Uint8Array(16);
})), B, V, H = e((() => {
	B = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto), V = { randomUUID: B };
}));
//#endregion
//#region node_modules/uuid/dist/v4.js
function U(e, t, n) {
	e ||= {};
	let r = e.random ?? e.rng?.() ?? I();
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return N(r);
}
function W(e, t, n) {
	return V.randomUUID && !t && !e ? V.randomUUID() : U(e, t, n);
}
var G = e((() => {
	H(), z(), F();
})), K = e((() => {
	F(), z(), G();
}));
//#endregion
//#region frontend/copilot/copilot-tree-impl.ts
function q(e) {
	return `${e.uiId}#${e.nodeId}`;
}
function J(e) {
	if (!e.parent) return e.name;
	let t = 0;
	for (let n = 0; n < e.siblingIndex + 1; n++) e.parent.children[n].name === e.name && t++;
	return `${e.parent.path} > ${e.name}[${t}]`;
}
function Y(e, t) {
	return t ? `${e} "${t}"` : e;
}
var X, Z, Q, $, re = e((() => {
	_(), K(), te(), ee(), ne(), k(), o(), j(), t(), E(), X = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakMap(), $ = class {
		constructor() {
			this.root = null, this.nodeUuidNodeMapFlat = /* @__PURE__ */ new Map(), this.aborted = !1, this._hasFlowComponent = !1, this.flowNodesInSource = {}, this.flowNodeLanguages = {}, this.flowCustomComponentData = {}, this.hillaCustomComponentData = {}, this.componentDragDropApiInfosMap = {}, this.waitForHillaCustomComponentResponseData = () => new Promise((e) => {
				let t = setTimeout(() => {
					console.warn("Timed out waiting for hilla custom component data; continuing without it"), e({});
				}, 1e4);
				D.emit("request-hilla-custom-component-data-with-callback", {
					tree: this,
					callback: (n) => {
						clearTimeout(t), e(n);
					}
				});
			});
		}
		async init() {
			let e = r();
			if (e) {
				let t = await this.addToTree(e);
				t && this.root?.abstractRootNode && this.root.children.length === 1 && (this.root = this.root.children[0]), t && (await this.addOverlayContentToTreeIfExists("vaadin-popover[opened]"), await this.addOverlayContentToTreeIfExists("vaadin-dialog[opened]")), this.hillaCustomComponentData = await this.waitForHillaCustomComponentResponseData();
			}
		}
		getChildren(e) {
			return this.nodeUuidNodeMapFlat.get(e)?.children ?? [];
		}
		get allNodesFlat() {
			return Array.from(this.nodeUuidNodeMapFlat.values());
		}
		getNodeOfElement(e) {
			if (e) return this.allNodesFlat.find((t) => t.element === e);
		}
		async handleRouteContainers(e, t) {
			let n = C(e);
			if (!n && u(e)) {
				let n = f(e);
				if (n && n.nextElementSibling) return await this.addToTree(n.nextElementSibling, t), !0;
			}
			if (n && e.localName === "react-router-outlet") {
				for (let n of Array.from(e.children)) {
					let e = m(n);
					e && await this.addToTree(e, t);
				}
				return !0;
			}
			return !1;
		}
		includeReactNode(e) {
			return a(e) === "PreconfiguredAuthProvider" || a(e) === "RouterProvider" ? !1 : h(e) || g(e);
		}
		async includeFlowNode(e) {
			if (i(e)) return !1;
			let t = l(e);
			return t && this.nodeUuidNodeMapFlat.has(q(t)) ? !1 : this.isInitializedInProjectSources(e);
		}
		async isInitializedInProjectSources(e) {
			let t = l(e);
			if (!t) return !1;
			let { nodeId: n, uiId: r } = t;
			if (!this.flowNodesInSource[r]) {
				let e = await c("copilot-get-component-source-info", { uiId: r }, (e) => e.data);
				e.error && O("Failed to get component source info", e.error), e.suggestRestart && M({
					type: d.WARNING,
					message: "Route view deleted",
					details: A(),
					dismissId: "view-deleted-restart-required",
					delay: 3e4
				}), this.flowCustomComponentData[r] = e.customComponentResponse, this.flowNodesInSource[r] = new Set(e.nodeIdsInProject), this.flowNodeLanguages[r] = e.nodeSourceLanguages ?? {}, this.componentDragDropApiInfosMap[r] = e.dragDropApiInfos;
			}
			return this.flowNodesInSource[r].has(n);
		}
		async addToTree(e, t) {
			if (this.isAborted()) return !1;
			let n = await this.handleRouteContainers(e, t);
			if (n) return n;
			let r = C(e), i;
			if (!r) this.includeReactNode(e) && (i = this.generateNodeFromFiber(e, t));
			else if (e.hasAttribute("data-copilot-optimistic")) i = this.generateNodeFromOptimisticElement(e, t);
			else if (e.hasAttribute("data-copilot-optimistic-implicit-component")) i = this.generateNodeFromImplicitFlowElement(e, t);
			else if (await this.includeFlowNode(e)) {
				let n = this.generateNodeFromFlow(e, t);
				if (!n) return !1;
				this._hasFlowComponent = !0, i = n;
			}
			if (t) i && (i.parent = t, t.children ||= [], t.children.push(i));
			else {
				if (!i) {
					if (!(e instanceof Element) && s(e)) return M({
						type: d.WARNING,
						message: "Copilot is partly usable",
						details: `${a(e)} should be a function component to make Copilot work properly`,
						dismissId: "react_route_component_is_class"
					}), !1;
					if (i = r ? this.generateNodeFromFlow(e) : this.generateNodeFromFiber(e), !i) return O("Unable to add node", /* @__PURE__ */ Error("Tree root node is undefined")), !1;
					i.abstractRootNode = !0;
				}
				this.root = i;
			}
			if (i && this.nodeUuidNodeMapFlat.set(i.uuid, i), r && e.hasAttribute("data-copilot-custom-component-preview")) return i !== void 0;
			let o = i ?? t, c = r ? Array.from(e.children) : p(e);
			for (let e of c) await this.addToTree(e, o);
			return i !== void 0;
		}
		generateNodeFromFiber(e, t) {
			let n = h(e) ? f(e) : void 0, r = t?.children.length ?? 0, i = this, o;
			if (!(n && (o = w(n), o === "parent"))) return {
				node: e,
				parent: t,
				element: n,
				depth: t && t.depth + 1 || 0,
				children: [],
				siblingIndex: r,
				isFlowComponent: !1,
				isReactComponent: !0,
				isLitTemplate: !1,
				zeroSize: n ? T(n) : void 0,
				get uuid() {
					if (X.has(e)) return X.get(e);
					if (e.alternate && X.has(e.alternate)) return X.get(e.alternate);
					let t = W();
					return X.set(e, t), t;
				},
				get name() {
					return x(a(e));
				},
				get identifier() {
					return S(n);
				},
				get nameAndIdentifier() {
					return Y(this.name, this.identifier);
				},
				get previousSibling() {
					if (r !== 0) return t?.children[r - 1];
				},
				get nextSibling() {
					if (!(t === void 0 || r === t.children.length - 1)) return t.children[r + 1];
				},
				get path() {
					return J(this);
				},
				get customComponentData() {
					if (i.hillaCustomComponentData[this.uuid]) return i.hillaCustomComponentData[this.uuid];
				},
				get selfHiddenElement() {
					return o === "self";
				}
			};
		}
		generateNodeFromFlow(e, t) {
			let r = l(e);
			if (!r) return;
			let i = w(e);
			if (!r.hiddenByServer && i === "parent") return;
			let a = t?.children.length ?? 0, o = this.flowCustomComponentData, s = this.componentDragDropApiInfosMap, c = this.flowNodeLanguages;
			return {
				node: r,
				get sourceLanguage() {
					return c[r.uiId]?.[r.nodeId];
				},
				parent: t,
				element: e,
				depth: t && t.depth + 1 || 0,
				children: [],
				siblingIndex: a,
				get uuid() {
					return q(r);
				},
				isFlowComponent: !0,
				isReactComponent: !1,
				get isLitTemplate() {
					return !!this.customComponentData?.litTemplate;
				},
				zeroSize: e ? T(e) : void 0,
				get name() {
					return n(r) ?? x(r.element.localName);
				},
				get identifier() {
					return S(e);
				},
				get nameAndIdentifier() {
					return Y(this.name, this.identifier);
				},
				get previousSibling() {
					if (a !== 0) return t?.children[a - 1];
				},
				get nextSibling() {
					if (!(t === void 0 || a === t.children.length - 1)) return t.children[a + 1];
				},
				get path() {
					return J(this);
				},
				get customComponentData() {
					if (o[r.uiId]) return o[r.uiId].allComponentsInfoForCustomComponentSupport[r.nodeId];
				},
				get componentDragDropApiInfo() {
					if (!s[r.uiId]) return;
					let e = s[r.uiId];
					if (e[r.nodeId]) return e[r.nodeId];
				},
				get selfHiddenElement() {
					return i === "self";
				}
			};
		}
		generateNodeFromOptimisticElement(e, t) {
			let n = t?.children.length ?? 0, r = e.getAttribute(b);
			return r || (r = W(), e.setAttribute(b, r)), {
				node: {
					originated: "unknown",
					operationId: "unknown",
					optimisticComponentId: r
				},
				parent: t,
				element: e,
				depth: t && t.depth + 1 || 0,
				children: [],
				siblingIndex: n,
				get uuid() {
					let t = Z.get(e);
					return t || (t = `optimistic:${W()}`, Z.set(e, t)), t;
				},
				isFlowComponent: !1,
				isReactComponent: !1,
				isOptimistic: !0,
				isLitTemplate: !1,
				zeroSize: T(e),
				get name() {
					return e.getAttribute("data-copilot-custom-component-preview-name") ?? x(e.localName);
				},
				get identifier() {
					return S(e);
				},
				get nameAndIdentifier() {
					return Y(this.name, this.identifier);
				},
				get previousSibling() {
					return n === 0 ? void 0 : t?.children[n - 1];
				},
				get nextSibling() {
					return t === void 0 || n === t.children.length - 1 ? void 0 : t.children[n + 1];
				},
				get path() {
					return J(this);
				},
				get customComponentData() {
					let t = e.getAttribute(y);
					if (t) return {
						type: "IN_PROJECT",
						activeLevel: t,
						javaClassName: t,
						defaultConstructorPresence: !0,
						customComponentFilePath: "",
						createLocationPath: null,
						implicitCreateLocationPath: null,
						implicitCreateClassName: null,
						implicitlyCreated: !1,
						createdClassName: t,
						createLocationMethodName: null,
						childOfCustomComponent: !1,
						routeView: !1,
						litTemplate: !1
					};
				}
			};
		}
		generateNodeFromImplicitFlowElement(e, t) {
			let n = t?.children.length ?? 0;
			return {
				node: {
					nodeId: -1,
					uiId: -1,
					element: e,
					hiddenByServer: !1,
					styles: {}
				},
				parent: t,
				element: e,
				depth: t && t.depth + 1 || 0,
				children: [],
				siblingIndex: n,
				get uuid() {
					let t = Q.get(e);
					return t || (t = `implicit:${W()}`, Q.set(e, t)), t;
				},
				isFlowComponent: !0,
				isReactComponent: !1,
				isOptimistic: !0,
				isLitTemplate: !1,
				zeroSize: T(e),
				get name() {
					return x(e.localName);
				},
				get identifier() {
					return S(e);
				},
				get nameAndIdentifier() {
					return Y(this.name, this.identifier);
				},
				get previousSibling() {
					return n === 0 ? void 0 : t?.children[n - 1];
				},
				get nextSibling() {
					return t === void 0 || n === t.children.length - 1 ? void 0 : t.children[n + 1];
				},
				get path() {
					return J(this);
				},
				get customComponentData() {
					return {
						createLocationPath: null,
						implicitCreateLocationPath: null,
						implicitCreateClassName: null,
						implicitlyCreated: !0,
						createdClassName: null,
						createLocationMethodName: null,
						childOfCustomComponent: !1,
						routeView: !1,
						litTemplate: !1
					};
				}
			};
		}
		async addOverlayContentToTreeIfExists(e) {
			let t = document.body.querySelector(e);
			if (!t) return;
			let n = !0;
			if (!this.getNodeOfElement(t)) {
				let e = v(m(t));
				n = await this.addToTree(e ?? t, this.root);
			}
			if (n) for (let e of Array.from(t.children)) await this.addToTree(e, this.getNodeOfElement(t));
		}
		hasFlowComponents() {
			return this._hasFlowComponent;
		}
		findNodeByUuid(e) {
			if (e) return this.nodeUuidNodeMapFlat.get(e);
		}
		getElementByNodeUuid(e) {
			return this.findNodeByUuid(e)?.element;
		}
		findByTreePath(e) {
			if (e) return this.allNodesFlat.find((t) => t.path === e);
		}
		isAborted() {
			return this.aborted;
		}
		abort() {
			this.aborted = !0;
		}
		get customComponentDataLoaded() {
			return Object.keys(this.hillaCustomComponentData).length !== 0 || Object.keys(this.flowCustomComponentData).length !== 0;
		}
	};
}));
//#endregion
export { W as i, re as n, K as r, $ as t };
