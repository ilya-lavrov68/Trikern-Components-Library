"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PricingCard = void 0;
exports.PricingGrid = PricingGrid;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("../ui/button.js");
const PricingCard = React.forwardRef(function PricingCard({ className, name, price, period, description, features, action = "Выбрать", onAction, featured = false, badge, priceNote, footnote, ...props }, ref) {
    return ((0, jsx_runtime_1.jsxs)("div", { ref: ref, "data-slot": "pricing-card", "data-featured": featured || undefined, className: (0, utils_1.cn)(
        // h-full: карточки в одном ряду одной высоты, кнопки на одной линии
        "flex h-full flex-col gap-6 rounded-[var(--radius-panel)] border bg-card p-6", featured ? "border-primary" : "border-border", className), ...props, children: [(0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col gap-4", children: [(0, jsx_runtime_1.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [(0, jsx_runtime_1.jsx)("h3", { className: "font-heading text-h3 font-bold tracking-tight text-foreground", children: name }), badge && ((0, jsx_runtime_1.jsx)("span", { "data-slot": "pricing-badge", className: (0, utils_1.cn)("inline-flex items-center rounded-[var(--radius-pill)] px-2.5 py-0.5", "font-ui text-micro font-medium", featured ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"), children: badge }))] }), description && (0, jsx_runtime_1.jsx)("p", { className: "text-base text-muted-foreground", children: description }), (0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col gap-1", children: [(0, jsx_runtime_1.jsxs)("p", { className: "flex items-baseline gap-1.5", children: [(0, jsx_runtime_1.jsx)("span", { className: "font-heading text-h1 font-extrabold tracking-tight text-foreground tabular-nums", children: price }), period && (0, jsx_runtime_1.jsx)("span", { className: "font-ui text-base text-muted-foreground", children: period })] }), priceNote && (0, jsx_runtime_1.jsx)("p", { className: "text-micro text-muted-foreground", children: priceNote })] })] }), features && features.length > 0 && ((0, jsx_runtime_1.jsx)("ul", { "data-slot": "pricing-features", className: "flex flex-col gap-2.5", children: features.map((feature) => {
                    const included = feature.included !== false;
                    return ((0, jsx_runtime_1.jsxs)("li", { className: (0, utils_1.cn)("flex items-start gap-2.5 text-base", included ? "text-foreground" : "text-muted-foreground"), children: [(0, jsx_runtime_1.jsx)("span", { "aria-hidden": true, className: (0, utils_1.cn)("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full text-nano font-bold", included ? "bg-primary/12 text-primary" : "bg-muted text-muted-foreground"), children: included ? "✓" : "−" }), (0, jsx_runtime_1.jsx)("span", { className: (0, utils_1.cn)(!included && "line-through decoration-border"), children: feature.label })] }, String(feature.label)));
                }) })), (0, jsx_runtime_1.jsxs)("div", { className: "mt-auto flex flex-col gap-3", children: [(0, jsx_runtime_1.jsx)(button_1.Button, { variant: featured ? "default" : "outline", className: "w-full", onClick: onAction, "aria-label": `${action}: ${name}`, children: action }), (0, jsx_runtime_1.jsx)("p", { className: "min-h-5 text-center text-micro text-muted-foreground", children: footnote ?? "\u00a0" })] })] }));
});
exports.PricingCard = PricingCard;
const GRID = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
};
function PricingGrid({ className, columns = 3, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "pricing-grid", className: (0, utils_1.cn)("grid grid-cols-1 items-stretch gap-6", GRID[columns], className), ...props }));
}