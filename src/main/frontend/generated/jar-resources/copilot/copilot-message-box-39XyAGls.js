import { n as e } from "./chunk-DiqZc92J.js";
import { ct as t, n, t as r, tt as i } from "./icons-BHa5y0eM.js";
//#region frontend/copilot/shared/copilot-message-box.ts
function a(e, n, r, i) {
	let { bg: a, iconClass: s, icon: c } = o[e], l = i?.icon ?? c, u = i?.iconExtraClass ? `${s} ${i.iconExtraClass}` : s;
	return t`
    <div class="${`${a} flex gap-2 pe-3 ps-2 py-2 rounded-md text-sm${r ? ` ${r}` : ""}`}">
      <vaadin-icon class="${u}" .svg="${l}"></vaadin-icon>
      ${typeof n == "string" ? t`<span class="message-box-content">${n}</span>` : n}
    </div>
  `;
}
var o, s = e((() => {
	i(), n(), o = {
		info: {
			bg: "bg-blue-3 dark:bg-blue-6",
			iconClass: "text-blue-11",
			icon: r.info
		},
		warning: {
			bg: "bg-amber-3 dark:bg-amber-6",
			iconClass: "text-amber-11",
			icon: r.warning
		},
		error: {
			bg: "bg-ruby-3 dark:bg-ruby-6",
			iconClass: "text-ruby-11",
			icon: r.error
		},
		success: {
			bg: "bg-teal-3 dark:bg-teal-6",
			iconClass: "text-teal-11",
			icon: r.check
		},
		loading: {
			bg: "bg-gray-3 dark:bg-gray-6",
			iconClass: "animate-spin",
			icon: r.progressActivity
		}
	};
}));
//#endregion
export { a as n, s as t };
