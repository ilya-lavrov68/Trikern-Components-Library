"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SectionHeading = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const SectionHeading = React.forwardRef(function SectionHeading({ className, eyebrow, title, description, actions, align = "start", size = "section", ...props }, ref) {
    const centered = align === "center";
    return ((0, jsx_runtime_1.jsxs)("div", { ref: ref, "data-slot": "section-heading", className: (0, utils_1.cn)("flex flex-col gap-4", centered
            ? "items-center text-center"
            : "sm:flex-row sm:items-end sm:justify-between sm:gap-8", className), ...props, children: [(0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("flex flex-col gap-2", centered && "items-center"), children: [eyebrow && ((0, jsx_runtime_1.jsx)("span", { className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: eyebrow })), (0, jsx_runtime_1.jsx)("h2", { className: (0, utils_1.cn)("font-heading font-extrabold tracking-tight text-balance text-foreground", size === "section" ? "text-h2" : "text-h3"), children: title }), description && ((0, jsx_runtime_1.jsx)("p", { className: (0, utils_1.cn)("text-muted-foreground", size === "section" ? "text-lead" : "text-base", centered ? "max-w-2xl" : "max-w-xl"), children: description }))] }), actions && ((0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("flex flex-wrap items-center gap-3", !centered && "sm:shrink-0"), children: actions }))] }));
});
exports.SectionHeading = SectionHeading;