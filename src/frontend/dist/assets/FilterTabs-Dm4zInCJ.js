import { j as jsxRuntimeExports } from "./index-DOQ1pHde.js";
function FilterTabs({
  tabs,
  active,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 overflow-x-auto", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onChange(tab),
      className: `px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors duration-150 border ${active === tab ? "bg-primary text-primary-foreground border-primary" : "text-muted-foreground border-border hover:text-foreground hover:bg-accent"}`,
      "data-ocid": "filter.tab",
      children: tab
    },
    tab
  )) });
}
export {
  FilterTabs as F
};
