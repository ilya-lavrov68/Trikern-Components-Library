"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogoCloud = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const COLS = {
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
    6: "grid-cols-3 sm:grid-cols-4 md:grid-cols-6",
};
const LogoCloud = React.forwardRef(function LogoCloud({ className, label, items, columns = 5, ...props }, ref) {
    return ((0, jsx_runtime_1.jsxs)("div", { ref: ref, "data-slot": "logo-cloud", className: (0, utils_1.cn)("flex w-full flex-col items-center gap-8", className), ...props, children: [label && ((0, jsx_runtime_1.jsx)("p", { "data-slot": "logo-cloud-label", className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: label })), (0, jsx_runtime_1.jsx)("ul", { className: (0, utils_1.cn)("grid w-full items-center gap-x-8 gap-y-8", COLS[columns]), children: items.map((item) => {
                    const content = ((0, jsx_runtime_1.jsx)("span", { className: "flex h-10 items-center justify-center", children: item.src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        (0, jsx_runtime_1.jsx)("img", { src: item.src, alt: item.name, 
                            // Высота одна для всех, ширина свободна: широкий логотип
                            // не сплющивается в квадрат.
                            className: "h-7 w-auto max-w-[8rem] object-contain", loading: "lazy" })) : ((0, jsx_runtime_1.jsx)("span", { className: "font-heading text-h3 font-bold tracking-tight text-foreground", children: item.mark ?? item.name })) }));
                    return ((0, jsx_runtime_1.jsx)("li", { className: "flex justify-center", children: item.href ? ((0, jsx_runtime_1.jsx)("a", { href: item.href, "aria-label": item.name, className: (0, utils_1.cn)("rounded-[var(--radius-control)] text-muted-foreground", "transition-[opacity,color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "opacity-60 hover:opacity-100 hover:text-foreground", "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45"), children: content })) : ((0, jsx_runtime_1.jsx)("span", { className: "opacity-60", children: content })) }, item.name));
                }) })] }));
});
exports.LogoCloud = LogoCloud;