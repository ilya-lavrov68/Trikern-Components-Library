"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
/**
 * ColorPalette — витрина токенов.
 * Реагирует на переключение светлой/тёмной темы (MutationObserver на .dark).
 */
const SCALE = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const SEMANTIC = [
    { name: "background", fg: "foreground" },
    { name: "primary", fg: "primary-foreground" },
    { name: "secondary", fg: "secondary-foreground" },
    { name: "accent", fg: "accent-foreground" },
    { name: "muted", fg: "muted-foreground" },
    { name: "destructive", fg: "destructive-foreground" },
    { name: "success", fg: "success-foreground" },
    { name: "warning", fg: "warning-foreground" },
    { name: "info", fg: "info-foreground" },
];
function readVar(name) {
    if (typeof window === "undefined")
        return "";
    return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
}
function useThemeVersion() {
    const [version, setVersion] = React.useState(0);
    React.useEffect(() => {
        const observer = new MutationObserver(() => setVersion((v) => v + 1));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
        return () => observer.disconnect();
    }, []);
    return version;
}
function Swatch({ token, fgToken, label }) {
    const version = useThemeVersion();
    const [value, setValue] = React.useState("");
    React.useEffect(() => {
        setValue(readVar(token));
    }, [token, version]);
    const swatchStyle = {
        background: `var(--${token})`,
        color: fgToken ? `var(--${fgToken})` : undefined,
    };
    return (_jsxs("div", { "data-slot": "swatch", className: "overflow-hidden rounded-lg border border-border", children: [_jsx("div", { className: "flex h-16 items-end p-2 text-micro font-medium", style: swatchStyle, children: fgToken ? "Aa" : null }), _jsxs("div", { className: "space-y-0.5 bg-card p-2", children: [_jsx("p", { className: "text-micro font-medium", children: label ?? token }), _jsx("p", { className: "font-mono text-[10px] text-muted-foreground", children: value || "—" })] })] }));
}
function ColorPalette({ className }) {
    return (_jsxs("section", { "data-slot": "color-palette", className: cn("space-y-8", className), children: [_jsxs("div", { className: "space-y-3", children: [_jsx("h3", { className: "font-heading text-h3 font-extrabold tracking-tight", children: "Brand scale" }), _jsx("div", { className: "grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11", children: SCALE.map((step) => (_jsx(Swatch, { token: `brand-${step}`, label: String(step) }, step))) })] }), _jsxs("div", { className: "space-y-3", children: [_jsx("h3", { className: "font-heading text-h3 font-extrabold tracking-tight", children: "Semantic" }), _jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5", children: SEMANTIC.map((c) => (_jsx(Swatch, { token: c.name, fgToken: c.fg }, c.name))) })] })] }));
}
export { ColorPalette, Swatch };