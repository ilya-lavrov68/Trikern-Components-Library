"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
    return (_jsxs("div", { "data-slot": "code-block", className: cn("relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className), ...props, children: [(filename || language) && (_jsxs("div", { className: "flex items-center justify-between gap-2 border-b px-3 py-1.5 text-micro text-muted-foreground", children: [_jsx("span", { className: "truncate font-mono", children: filename ?? language }), filename && language && _jsx("span", { className: "shrink-0", children: language })] })), _jsx("button", { type: "button", onClick: copy, "aria-label": copied ? "Скопировано" : "Скопировать код", className: "absolute top-1.5 right-1.5 rounded-[var(--radius-item)] p-1.5 text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: copied ? _jsx(Check, { className: "size-3.5" }) : _jsx(Copy, { className: "size-3.5" }) }), _jsx("pre", { className: "overflow-x-auto p-4 text-small leading-relaxed", children: _jsx("code", { className: "font-mono", children: children ?? code }) }), _jsx("span", { "aria-live": "polite", className: "sr-only", children: copied ? "Код скопирован" : "" })] }));
}
export { CodeBlock };