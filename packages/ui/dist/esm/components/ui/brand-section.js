"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
import { BrandShader } from "./brand-shader.js";
const BrandSection = React.forwardRef(function BrandSection({ glass = true, bare = false, intro = true, className, children, ...props }, forwardedRef) {
    const shaderRef = React.useRef(null);
    return (_jsxs("section", { ref: forwardedRef, "data-slot": "brand-section", className: cn("relative isolate overflow-hidden", className), ...props, children: [_jsx(BrandShader, { ref: shaderRef, className: "z-0", introOnMount: intro }), !bare && (_jsx("div", { "data-slot": "brand-section-content", className: cn("relative z-10", glass &&
                    "mx-auto my-10 w-[min(92%,72rem)] rounded-[var(--radius-panel)] border border-white/10 bg-black/35 p-6 backdrop-blur-xl sm:p-10"), children: children }))] }));
});
/** Императивный ре-фаеринг: `<BrandSection emphasisOnClick>` не нужен — используйте ref на BrandShader. */
export { BrandSection };
//# sourceMappingURL=brand-section.js.map