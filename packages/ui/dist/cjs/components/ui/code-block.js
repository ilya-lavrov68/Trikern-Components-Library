"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeBlock = CodeBlock;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
function CodeBlock({ code, language, filename, children, className, ...props }) {
    const [copied, setCopied] = React.useState(false);
    const copy = React.useCallback(async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
        catch {
            setCopied(false);
        }
    }, [code]);
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "code-block", className: (0, utils_1.cn)("relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className), ...props, children: [(filename || language) && ((0, jsx_runtime_1.jsxs)("div", { className: "flex items-center justify-between gap-2 border-b px-3 py-1.5 text-micro text-muted-foreground", children: [(0, jsx_runtime_1.jsx)("span", { className: "truncate font-mono", children: filename ?? language }), filename && language && (0, jsx_runtime_1.jsx)("span", { className: "shrink-0", children: language })] })), (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: copy, "aria-label": copied ? "Скопировано" : "Скопировать код", className: "absolute top-1.5 right-1.5 rounded-[var(--radius-item)] p-1.5 text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: copied ? (0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: "size-3.5" }) : (0, jsx_runtime_1.jsx)(lucide_react_1.Copy, { className: "size-3.5" }) }), (0, jsx_runtime_1.jsx)("pre", { className: "overflow-x-auto p-4 text-small leading-relaxed", children: (0, jsx_runtime_1.jsx)("code", { className: "font-mono", children: children ?? code }) }), (0, jsx_runtime_1.jsx)("span", { "aria-live": "polite", className: "sr-only", children: copied ? "Код скопирован" : "" })] }));
}