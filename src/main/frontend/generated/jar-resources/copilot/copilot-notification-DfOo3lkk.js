import { n as e } from "./chunk-DiqZc92J.js";
import { a as t, i as n, n as r, r as i } from "./copilot-ui-state-DYy5QWda.js";
import { n as a, t as o } from "./copilot-stored-machine-state-DS3t0BPl.js";
//#region frontend/copilot/shared/copilot-notification.ts
function s(e) {
	r.notifications.includes(e) && (e.dontShowAgain && e.dismissId && l(e.dismissId), r.removeNotification(e), n.emit("notification-dismissed", e));
}
function c(e) {
	return a.isNotificationDismissed(e);
}
function l(e) {
	c(e) || a.addDismissedNotification(e);
}
function u(e) {
	return !(e.dismissId && (c(e.dismissId) || r.notifications.find((t) => t.dismissId === e.dismissId)));
}
function d(e) {
	if (u(e)) return f(e);
}
function f(e) {
	let t = h;
	h += 1;
	let i = {
		...e,
		id: t,
		dontShowAgain: !1,
		animatingIn: !0,
		animatingOut: !1
	};
	return r.setNotifications([...r.notifications, i]), requestAnimationFrame(() => {
		i.animatingIn = !1, r.setNotifications([...r.notifications]);
	}), (e.delay || !e.link && !e.dismissId) && (i.autoDismiss = p((e) => {
		i.animatingOut || !r.notifications.includes(i) || (i.autoDismissed = !e, s(i));
	}, e.delay ?? m)), n.emit("notification-shown", e), i;
}
function p(e, t) {
	let n = t, r = Date.now(), i = !1, a = () => e(i), o = setTimeout(a, n), s = 0;
	return {
		pause() {
			i = !0, s += 1, o !== void 0 && (clearTimeout(o), o = void 0, n -= Date.now() - r);
		},
		resume() {
			s = Math.max(0, s - 1), s === 0 && o === void 0 && (r = Date.now(), o = setTimeout(a, Math.max(0, n)));
		}
	};
}
var m, h, g = e((() => {
	t(), o(), i(), m = 5e3, h = 1;
}));
//#endregion
export { g as n, d as r, s as t };
