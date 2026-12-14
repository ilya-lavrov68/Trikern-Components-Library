import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
const CTA = React.forwardRef(function CTA({ className, title, description, actions, note, tone = "accent", children, ...props }, ref) {
    const accent = tone === "accent";
    return (_jsx("section", { ref: ref, "data-slot": "cta", "data-tone": tone, className: cn("w-full py-[var(--space-12)]", className), ...props, children: _jsxs("div", { className: "mx-auto w-full max-w-5xl px-5 sm:px-8", children: [_jsxs("div", { "data-slot": "cta-panel", className: cn("flex flex-col items-center gap-5 rounded-[var(--radius-panel)] px-6 py-12 text-center sm:px-12", 
                    // Акцент: заливка герой-цветом, текст по primary-foreground.
                    // Не градиент: градиент на большой плашке даёт полосы, а
                    // ровная заливка держит контраст предсказуемым (проверяется
                    // тестом на ≥ 4.5).
                    accent ? "bg-primary text-primary-foreground" : "border border-border bg-card"), children: [_jsx("h2", { "data-slot": "cta-title", className: cn("font-heading text-h2 font-extrabold tracking-tight text-balance", accent ? "text-primary-foreground" : "text-foreground"), children: title }), description && (_jsx("p", { "data-slot": "cta-description", className: cn("max-w-xl text-lead", accent
                                ? // На акценте приглушённый текст не читается: смешиваем
                                    // с основным цветом текста, а не берём muted-foreground,
                                    // который рассчитан на фон страницы.
                                    "text-[color-mix(in_oklab,var(--primary-foreground)_80%,transparent)]"
                                : "text-muted-foreground"), children: description })), actions && (_jsx("div", { "data-slot": "cta-actions", className: "mt-1 flex flex-wrap items-center justify-center gap-3", children: actions })), note && (_jsx("p", { "data-slot": "cta-note", className: cn("text-micro", accent
                                ? "text-[color-mix(in_oklab,var(--primary-foreground)_70%,transparent)]"
                                : "text-muted-foreground"), children: note }))] }), children] }) }));
});
export { CTA };