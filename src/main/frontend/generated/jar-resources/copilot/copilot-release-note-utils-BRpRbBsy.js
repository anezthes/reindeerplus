import { n as e } from "./chunk-DiqZc92J.js";
import { vt as t, yt as n } from "./icons-BHa5y0eM.js";
import { n as r, r as i } from "./copilot-ui-state-DYy5QWda.js";
import { n as a, t as o } from "./copilot-stored-machine-state-DS3t0BPl.js";
//#region frontend/copilot/shared/copilot-all-components-state.ts
var s, c, l = e((() => {
	t(), s = class {
		constructor() {
			this.status = "idle", this.allComponentsViewExists = !1, this.error = !1, n(this);
		}
		setStatus(e) {
			this.status = e;
		}
		setAllComponentsViewExists(e) {
			this.allComponentsViewExists = e;
		}
		setError(e, t) {
			this.error = e, this.errorMessage = t;
		}
	}, c = new s();
}));
//#endregion
//#region frontend/copilot/copilot-release-note-utils.ts
function u() {
	let e = r.projectVersionReleaseNoteInfo;
	return e === null || !e.mostRecentVersion || !e.url || a.getMostRecentReleaseNoteDismissed() ? null : e;
}
function d() {
	let e = u();
	if (e === null) return !1;
	let t = e.notificationId;
	return t === void 0 || !r.notifications.some((e) => e.id === t);
}
function f() {
	return d() && u()?.notificationAutoDismissed === !0;
}
var p = e((() => {
	i(), o();
}));
//#endregion
export { c as a, d as i, p as n, l as o, f as r, u as t };
