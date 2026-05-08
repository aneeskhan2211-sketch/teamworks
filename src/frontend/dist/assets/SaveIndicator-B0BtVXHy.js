import { c as createLucideIcon, j as jsxRuntimeExports, A as APP_COLORS } from "./index-DOQ1pHde.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
const STATUS_COLORS = {
  error: APP_COLORS.tasks,
  // oklch red
  saved: APP_COLORS.sheets,
  // oklch green
  saving: "var(--muted-foreground)"
};
function SaveIndicator({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[80px] flex items-center justify-end flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "text-[11px] font-medium transition-opacity duration-200 ease",
      style: {
        opacity: status === "idle" ? 0 : 1,
        color: status === "idle" ? void 0 : STATUS_COLORS[status]
      },
      children: status === "saving" ? "Saving…" : status === "saved" ? "Saved" : status === "error" ? "Error" : ""
    }
  ) });
}
export {
  ArrowLeft as A,
  SaveIndicator as S
};
