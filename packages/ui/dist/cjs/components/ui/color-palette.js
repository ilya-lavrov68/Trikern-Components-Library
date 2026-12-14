"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ColorPalette = ColorPalette;
exports.Swatch = Swatch;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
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
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "swatch", className: "overflow-hidden rounded-lg border border-border", children: [(0, jsx_runtime_1.jsx)("div", { className: "flex h-16 items-end p-2 text-micro font-medium", style: swatchStyle, children: fgToken ? "Aa" : null }), (0, jsx_runtime_1.jsxs)("div", { className: "space-y-0.5 bg-card p-2", children: [(0, jsx_runtime_1.jsx)("p", { className: "text-micro font-medium", children: label ?? token }), (0, jsx_runtime_1.jsx)("p", { className: "font-mono text-[10px] text-muted-foreground", children: value || "—" })] })] }));
}
function ColorPalette({ className }) {
    return ((0, jsx_runtime_1.jsxs)("section", { "data-slot": "color-palette", className: (0, utils_1.cn)("space-y-8", className), children: [(0, jsx_runtime_1.jsxs)("div", { className: "space-y-3", children: [(0, jsx_runtime_1.jsx)("h3", { className: "font-heading text-h3 font-extrabold tracking-tight", children: "Brand scale" }), (0, jsx_runtime_1.jsx)("div", { className: "grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11", children: SCALE.map((step) => ((0, jsx_runtime_1.jsx)(Swatch, { token: `brand-${step}`, label: String(step) }, step))) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "space-y-3", children: [(0, jsx_runtime_1.jsx)("h3", { className: "font-heading text-h3 font-extrabold tracking-tight", children: "Semantic" }), (0, jsx_runtime_1.jsx)("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5", children: SEMANTIC.map((c) => ((0, jsx_runtime_1.jsx)(Swatch, { token: c.name, fgToken: c.fg }, c.name))) })] })] }));
}