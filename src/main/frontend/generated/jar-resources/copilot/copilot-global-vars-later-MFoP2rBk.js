import { n as e } from "./chunk-DiqZc92J.js";
import { G as t, I as n, K as r, L as i, M as a, N as o, bt as s, c, ct as l, d as u, i as d, it as f, k as p, l as m, n as h, q as g, rt as ee, t as _, tt as v, u as y, vt as b, yt as x } from "./icons-BHa5y0eM.js";
import { f as S, h as C } from "./consts-BsP-JCic.js";
import { l as w, v as T } from "./dom-utils-BuRFQilz.js";
import { i as E, n as D, r as O, t as te } from "./copilot-runtime-overrides-4LYVbQOv.js";
import { n as k, t as A } from "./copilot-tree-impl-BPEAc0Qu.js";
import { a as j, i as M } from "./copilot-ui-state-DYy5QWda.js";
import { i as N, n as P } from "./copilot-server-communicator-impl-D_ZuLNt0.js";
import { i as F, o as I } from "./copilot-error-handler-Ch4HvbLf.js";
//#region frontend/copilot/show-in-ide.ts
function L(e, t) {
	R(e) ? (c("show-in-ide", {
		attach: t ?? !1,
		goToCustomComponentFile: !0
	}), u(`${S}show-in-ide`, {
		javaClassName: e.className,
		fileName: e.absoluteFilePath
	})) : o(e) ? (c("show-in-ide", { attach: t ?? !1 }), u(`${S}show-in-ide`, {
		...p(e),
		attach: t ?? !1
	})) : (m("show-in-ide"), u(`${S}show-in-ide`, e));
}
function R(e) {
	return e === void 0 ? !1 : e.className === void 0 ? e.absoluteFilePath !== void 0 : !0;
}
function z(e) {
	if (!e.isReactComponent) return;
	let n = r(e.node);
	if (n) return n;
	let i = t(e.node);
	if (i) return i;
	let a = e.children.sort((e, t) => e.siblingIndex - t.siblingIndex).find((e) => e.isReactComponent && z(e) !== void 0);
	if (!a) throw Error(`Could not find the source of ${e.nameAndIdentifier}`);
	return r(a.node);
}
var B = e((() => {
	a(), g(), C(), j(), y(), d(), M.on("show-in-ide", (e) => {
		let t = e.detail.node;
		if (e.detail.source) {
			L(e.detail.source);
			return;
		}
		if (e.detail.javaSource) {
			L(e.detail.javaSource);
			return;
		}
		if (!t) return;
		if (t.isFlowComponent) {
			L(t.node, e.detail.attach);
			return;
		}
		let n = z(t);
		n && L(n);
	});
}));
//#endregion
//#region frontend/copilot/empty-app-initializer.ts
function V(e) {
	let t = document.createElement("div");
	document.body.innerHTML = "", document.body.appendChild(t), ee(e, t);
}
function H() {
	V(l`<div class="flex flex-col gap-4 h-screen items-center justify-center">
      <vaadin-icon class="animate-spin" .svg=${_.progressActivity}></vaadin-icon>
      <h3 class="m-0">The files have been created</h3>
      <p class="m-0">Restart the server to load the new view</p>
      <p class="m-0"><small>The page will refresh automatically when the server is ready.</small></p>
    </div>`);
}
async function U() {
	let e = 1e3, t = 12e4, n = Date.now(), r = async () => {
		try {
			return (await fetch(globalThis.location.href, { method: "HEAD" })).ok;
		} catch {
			return !1;
		}
	}, i = !1;
	for (; Date.now() - n < t;) {
		if (!await r()) {
			i = !0;
			break;
		}
		await new Promise((t) => {
			setTimeout(t, e);
		});
	}
	for (; Date.now() - n < t;) {
		if (await r() && i) {
			sessionStorage.removeItem(q), globalThis.location.reload();
			return;
		}
		await new Promise((t) => {
			setTimeout(t, e);
		});
	}
}
function W(e) {
	V(l`<div class="flex flex-col gap-4 h-screen items-center justify-center">
      <vaadin-icon class="animate-spin" .svg=${_.progressActivity}></vaadin-icon>
      <h3 class="m-0">Creating your ${e === "flow" ? "Flow" : "Hilla"} view...</h3>
    </div>`), i("copilot-init-app", { framework: e }, async (e) => {
		if (e.data.success) sessionStorage.setItem(q, "true"), H(), U();
		else {
			let t = e.data.reason;
			F(t);
		}
	});
}
function G() {
	V(l`<div class="m-8">
      <h3>No views found</h3>
      <p>To get started, you can</p>
      <ul>
        <li>
          <a
            href="#"
            @click=${(e) => {
		e.preventDefault(), W("flow");
	}}
            >Create a Flow view using Copilot</a
          >
        </li>
        <li>
          Create a view manually in your IDE, see
          <a target="_blank" href="https://vaadin.com/docs/latest/tutorial">the tutorial</a>
        </li>
      </ul>
      <p>Learn more at <a target="_blank" href="https://vaadin.com/docs">https://vaadin.com/docs</a>.</p>
    </div>`);
}
function K() {
	sessionStorage.getItem(q) ? (H(), U()) : G();
}
var q, J = e((() => {
	n(), I(), h(), v(), q = "vaadin.copilot.viewCreated";
})), Y, X = e((() => {
	j(), Y = class {
		constructor(e) {
			this._currentTree = e;
		}
		get root() {
			return this.currentTree.root;
		}
		get allNodesFlat() {
			return this.currentTree.allNodesFlat;
		}
		getNodeOfElement(e) {
			return this.currentTree.getNodeOfElement(e);
		}
		getChildren(e) {
			return this.currentTree.getChildren(e);
		}
		hasFlowComponents() {
			return this.currentTree.hasFlowComponents();
		}
		findNodeByUuid(e) {
			return this.currentTree.findNodeByUuid(e);
		}
		getElementByNodeUuid(e) {
			return this.currentTree.getElementByNodeUuid(e);
		}
		findByTreePath(e) {
			return this.currentTree.findByTreePath(e);
		}
		get currentTree() {
			return this._currentTree;
		}
		set currentTree(e) {
			let t = this._currentTree;
			this._currentTree = e, M.emit("copilot-tree-created", {
				prev: t,
				curr: e
			});
		}
		get customComponentDataLoaded() {
			return this._currentTree.customComponentDataLoaded;
		}
	};
})), Z = e((() => {
	j(), M.on("navigate", (e) => {
		let t = new URL(e.detail.path, document.baseURI), n = new CustomEvent("vaadin-router-go", {
			detail: t,
			cancelable: !0
		});
		if (!window.dispatchEvent(n)) return;
		let r = { ...window.history.state ?? {} };
		typeof r.idx == "number" && (r.idx += 1);
		let i = `${t.pathname}${t.search}${t.hash}`;
		window.history.pushState(r, "", i), window.dispatchEvent(new PopStateEvent("popstate", { state: r }));
	});
}));
//#endregion
//#region frontend/copilot/shared/copilot-storage-utils.ts
function ne(e) {
	let t = window.Vaadin.copilot.tree;
	return e.map((e) => {
		let n = null, { nodeUuid: r, treePath: i, childIndex: a } = e;
		if (r) {
			let e = t.findNodeByUuid(r);
			e && (n = e);
		}
		return n ||= t.findByTreePath(i) ?? null, n && a !== void 0 && n.children.length > a ? n.children[a] : n;
	}).filter((e) => e !== null);
}
var re = e((() => {})), Q, ie = e((() => {
	v(), h(), b(), te(), E(), re(), w(), Q = class e {
		constructor() {
			this.drillDownComponentStack = [], this.drillDownReferences = [], this.restoredDrillDownUuids = /* @__PURE__ */ new Set(), x(this, { drillDownComponentStack: s.shallow });
		}
		getCustomComponentIcon(e) {
			let t = this.getIconTag(e);
			return t === void 0 ? f : _[t];
		}
		getIconTag(e) {
			let t = this.getCustomComponentInfo(e)?.type;
			if (t === "IN_PROJECT") return "thermostatCarbon";
			if (t === "EXTERNAL") return "deployedCube";
		}
		getCustomComponentInfo(t) {
			if (t.customComponentData && e.isCustomComponentInstanceInfo(t.customComponentData)) return t.customComponentData;
		}
		isCustomComponent(e) {
			return this.getCustomComponentInfo(e) !== void 0;
		}
		isVisibleAndSelectable(e) {
			if (e.isOptimistic || !this.getTree().customComponentDataLoaded) return !0;
			let t = this.getActiveDrillDownContext();
			if (!e.customComponentData) return e.isReactComponent && !e.parent && e.name === "App" && !t;
			if (e.uuid === t?.uuid) return !0;
			let n = this.getActiveDrillDownData(), r = e.customComponentData;
			if (!n?.filePath) {
				if (r) return !r.childOfCustomComponent;
			} else if (e.customComponentData) return this.checkNodeIsInDrillDownContext(r, n);
			else return !1;
			return !0;
		}
		pushDrillDownContext(e) {
			if (D.drillDownContext.value !== void 0 || e.isOptimistic || this.drillDownComponentStack.length > 0 && this.drillDownComponentStack[this.drillDownComponentStack.length - 1].uuid === e.uuid) return;
			let t = this.getActiveDrillDownReferenceIndex();
			this.drillDownReferences = this.drillDownReferences.slice(0, t + 1), this.drillDownReferences.push({
				nodeUuid: e.uuid,
				treePath: e.path
			}), this.restoredDrillDownUuids.add(e.uuid), this.drillDownComponentStack.push(e), this.persistIntoStorage(), T(e);
		}
		isDrillDownContext(e) {
			return this.getActiveDrillDownContext()?.uuid === e.uuid;
		}
		get effectiveDrillDownComponentStack() {
			return D.drillDownContext.value ?? this.drillDownComponentStack;
		}
		getActiveDrillDownContext() {
			if (this.effectiveDrillDownComponentStack.length !== 0) return this.resolveCurrentTreeNode(this.effectiveDrillDownComponentStack[this.effectiveDrillDownComponentStack.length - 1]);
		}
		clearDrillDownContext() {
			D.drillDownContext.value === void 0 && (this.drillDownComponentStack = [], this.drillDownReferences = [], this.restoredDrillDownUuids.clear(), this.persistIntoStorage());
		}
		popDrillDownContext() {
			if (D.drillDownContext.value !== void 0) return;
			let e = this.getActiveDrillDownReferenceIndex();
			this.drillDownReferences = this.drillDownReferences.slice(0, e === -1 ? Math.max(0, this.drillDownReferences.length - 1) : e);
			let t = new Set(this.drillDownReferences.map((e) => e.nodeUuid));
			this.drillDownComponentStack = this.drillDownComponentStack.filter((e) => t.has(e.uuid)), this.filterOutNonConnectedElementsFromDrillDownContextStack(), this.persistIntoStorage();
		}
		hasParentDrillDownContext() {
			let e = D.drillDownContext.value;
			return e === void 0 ? this.getActiveDrillDownReferenceIndex() > 0 : e.length > 1;
		}
		getParentDrillDownContext() {
			if (!this.hasParentDrillDownContext()) return;
			let e = D.drillDownContext.value;
			if (e !== void 0) return this.resolveCurrentTreeNode(e[e.length - 2]);
			let t = this.drillDownReferences[this.getActiveDrillDownReferenceIndex() - 1], n = this.drillDownComponentStack.find((e) => e.uuid === t.nodeUuid), r = n ? this.resolveCurrentTreeNode(n) : this.getTree().findNodeByUuid(t.nodeUuid);
			return r && (!r.element || r.element.isConnected) ? r : void 0;
		}
		getActiveDrillDownReferenceIndex() {
			let e = this.drillDownComponentStack[this.drillDownComponentStack.length - 1];
			return e ? this.drillDownReferences.findIndex((t) => t.nodeUuid === e.uuid) : -1;
		}
		isChildInDrillContext(e) {
			if (e.isOptimistic) return !0;
			let t = e.customComponentData;
			if (!t) return !0;
			let n = this.getActiveDrillDownData();
			return n ? this.checkNodeIsInDrillDownContext(t, n) : !1;
		}
		getActiveDrillDownData() {
			let e = this.getActiveDrillDownContext();
			if (e === void 0) return;
			let t = this.getCustomComponentInfo(e);
			if (!t?.javaClassName && !t?.reactMethodName) return;
			let n = e.node;
			return {
				className: t.javaClassName,
				methodName: t.reactMethodName,
				nodeId: n.nodeId,
				uiId: n.uiId,
				filePath: t.customComponentFilePath ?? void 0
			};
		}
		checkNodeIsInDrillDownContext(e, t) {
			if (e.createLocationMethodName && t.methodName) return e.createLocationMethodName === t.methodName && t.filePath === e.createLocationPath;
			let n = t.filePath === e.createLocationPath && t.className === e.createdClassName, r = e.implicitlyCreated && t.filePath === e.implicitCreateLocationPath && t.className === e.implicitCreateClassName;
			return n || r;
		}
		persistIntoStorage() {
			O.saveDrillDownContextReference(this.drillDownReferences);
		}
		restoreDrillDownFromStorage() {
			if (D.drillDownContext.value !== void 0) return;
			let t = this.getTree(), n = window.location.pathname, r = t.allNodesFlat.find((e) => e.customComponentData?.routeView), i = O.getDrillDownContextReference();
			i === void 0 && this.drillDownLocation !== void 0 && this.drillDownLocation !== n && r?.uuid === this.drillDownRouteViewUuid && this.drillDownRouteViewUuid !== void 0 && this.drillDownComponentStack.every((e) => {
				let n = t.findNodeByUuid(e.uuid);
				return n && (!n.element || n.element.isConnected);
			}) && (i = this.drillDownReferences), i === void 0 && r?.customComponentData && e.isCustomComponentInstanceInfo(r.customComponentData) && (i = [{
				nodeUuid: r.uuid,
				treePath: r.path
			}]);
			let a = [], o = [], s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
			for (let e of i ?? []) {
				let n = ne([e])[0], r = n && t.findNodeByUuid(n.uuid), i = r && (!r.element || r.element.isConnected) ? r : void 0, l = i?.uuid ?? e.nodeUuid;
				!l || c.has(l) || (c.add(l), i ? (s.add(l), o.push(i), a.push({
					nodeUuid: l,
					treePath: i.path
				})) : this.restoredDrillDownUuids.has(l) ? (s.add(l), a.push({ nodeUuid: l })) : a.push({
					...e,
					nodeUuid: l
				}));
			}
			this.drillDownReferences = a, this.drillDownComponentStack = o, this.restoredDrillDownUuids = s, this.drillDownLocation = n, this.drillDownRouteViewUuid = r?.uuid, O.saveDrillDownContextReference(i === void 0 ? void 0 : a);
			let l = this.getActiveDrillDownContext();
			l && T(l);
		}
		areInternalsVisible(e) {
			if (!this.getCustomComponentInfo(e)) return !0;
			let t = this.getActiveDrillDownData(), n;
			return t && t.filePath && (n = t.filePath), n ? this.checkChildrenCreateLocationToDisplayInternals(e.children, n) : !1;
		}
		checkChildrenCreateLocationToDisplayInternals(e, t) {
			for (let n of e) {
				let e = n.customComponentData;
				if (e && e.createLocationPath === t || this.checkChildrenCreateLocationToDisplayInternals(n.children, t)) return !0;
			}
			return !1;
		}
		getDescendantsCreatedInActiveDrillDownContextFlatten(t) {
			if (t.customComponentData && e.isCustomComponentInstanceInfo(t.customComponentData)) {
				let e = this.getActiveDrillDownData(), n;
				if (e && e.filePath ? n = e.filePath : this.getRouteViewPath() && (n = this.getRouteViewPath()), n) return this.getChildrenInPathFlattenRecursively(t, n);
			}
			return [];
		}
		traverseAncestorToFindFirstDrillDownContext(t) {
			let n = t;
			if (!t.customComponentData) return null;
			for (; n;) {
				if (n.customComponentData && e.isCustomComponentInstanceInfo(n.customComponentData)) {
					let e = n.customComponentData, r = {
						className: e.javaClassName,
						methodName: e.reactMethodName,
						filePath: e.customComponentFilePath ?? void 0
					};
					if (this.checkNodeIsInDrillDownContext(t.customComponentData, r)) return n;
				}
				n = n.parent;
			}
			return null;
		}
		getChildrenInPathFlattenRecursively(e, t) {
			let n = e.children, r = [];
			for (let e of n) {
				let n = e.customComponentData;
				n && n.createLocationPath === t && r.push(e), r.push(...this.getChildrenInPathFlattenRecursively(e, t));
			}
			return r;
		}
		getTree() {
			return window.Vaadin.copilot.tree;
		}
		getRouteViewPath() {
			let e = this.getTree().allNodesFlat.find((e) => e.customComponentData?.routeView === !0);
			if (e) return e.customComponentData?.createLocationPath ?? void 0;
		}
		resolveCurrentTreeNode(e) {
			return this.getTree().findNodeByUuid(e.uuid) ?? this.getTree().findByTreePath(e.path) ?? e;
		}
		filterOutNonConnectedElementsFromDrillDownContextStack() {
			this.drillDownComponentStack = this.drillDownComponentStack.filter((e) => {
				let t = this.resolveCurrentTreeNode(e);
				return t.element === void 0 ? !0 : t.element.isConnected;
			});
		}
		static isCustomComponentInstanceInfo(e) {
			return "type" in e && "activeLevel" in e;
		}
	};
})), $;
//#endregion
e((() => {
	B(), P(), J(), X(), Z(), k(), ie(), window.Vaadin.copilot.comm = N, $ = new A(), window.Vaadin.copilot.tree = new Y($), window.Vaadin.copilot.customComponentHandler = new Q(), window.Vaadin.copilot.initEmptyApp = W, window.Vaadin.copilot.noRoutesInProject = K;
}))();
