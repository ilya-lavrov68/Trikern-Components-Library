"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandSection = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const brand_shader_1 = require("./brand-shader.js");
const BrandSection = React.forwardRef(function BrandSection({ glass = true, bare = false, intro = true, className, children, ...props }, forwardedRef) {
    const shaderRef = React.useRef(null);
    return ((0, jsx_runtime_1.jsxs)("section", { ref: forwardedRef, "data-slot": "brand-section", className: (0, utils_1.cn)("relative isolate overflow-hidden", className), ...props, children: [(0, jsx_runtime_1.jsx)(brand_shader_1.BrandShader, { ref: shaderRef, className: "z-0", introOnMount: intro }), !bare && ((0, jsx_runtime_1.jsx)("div", { "data-slot": "brand-section-content", className: (0, utils_1.cn)("relative z-10", glass &&
                    "mx-auto my-10 w-[min(92%,72rem)] rounded-[var(--radius-panel)] border border-white/10 bg-black/35 p-6 backdrop-blur-xl sm:p-10"), children: children }))] }));
});
exports.BrandSection = BrandSection;
//# sourceMappingURL=brand-section.js.map