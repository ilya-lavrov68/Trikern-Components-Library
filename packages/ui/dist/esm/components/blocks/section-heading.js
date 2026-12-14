import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
const SectionHeading = React.forwardRef(function SectionHeading({ className, eyebrow, title, description, actions, align = "start", size = "section", ...props }, ref) {
    const centered = align === "center";
    return (_jsxs("div", { ref: ref, "data-slot": "section-heading", className: cn("flex flex-col gap-4", centered
            ? "items-center text-center"
            : "sm:flex-row sm:items-end sm:justify-between sm:gap-8", className), ...props, children: [_jsxs("div", { className: cn("flex flex-col gap-2", centered && "items-center"), children: [eyebrow && (_jsx("span", { className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: eyebrow })), _jsx("h2", { className: cn("font-heading font-extrabold tracking-tight text-balance text-foreground", size === "section" ? "text-h2" : "text-h3"), children: title }), description && (_jsx("p", { className: cn("text-muted-foreground", size === "section" ? "text-lead" : "text-base", centered ? "max-w-2xl" : "max-w-xl"), children: description }))] }), actions && (_jsx("div", { className: cn("flex flex-wrap items-center gap-3", !centered && "sm:shrink-0"), children: actions }))] }));
});
export { SectionHeading };