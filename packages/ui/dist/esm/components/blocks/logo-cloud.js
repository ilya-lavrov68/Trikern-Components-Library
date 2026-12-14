import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
const COLS = {
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
    6: "grid-cols-3 sm:grid-cols-4 md:grid-cols-6",
};
const LogoCloud = React.forwardRef(function LogoCloud({ className, label, items, columns = 5, ...props }, ref) {
    return (_jsxs("div", { ref: ref, "data-slot": "logo-cloud", className: cn("flex w-full flex-col items-center gap-8", className), ...props, children: [label && (_jsx("p", { "data-slot": "logo-cloud-label", className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: label })), _jsx("ul", { className: cn("grid w-full items-center gap-x-8 gap-y-8", COLS[columns]), children: items.map((item) => {
                    const content = (_jsx("span", { className: "flex h-10 items-center justify-center", children: item.src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        _jsx("img", { src: item.src, alt: item.name, 
                            // Высота одна для всех, ширина свободна: широкий логотип
                            // не сплющивается в квадрат.
                            className: "h-7 w-auto max-w-[8rem] object-contain", loading: "lazy" })) : (_jsx("span", { className: "font-heading text-h3 font-bold tracking-tight text-foreground", children: item.mark ?? item.name })) }));
                    return (_jsx("li", { className: "flex justify-center", children: item.href ? (_jsx("a", { href: item.href, "aria-label": item.name, className: cn("rounded-[var(--radius-control)] text-muted-foreground", "transition-[opacity,color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "opacity-60 hover:opacity-100 hover:text-foreground", "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45"), children: content })) : (_jsx("span", { className: "opacity-60", children: content })) }, item.name));
                }) })] }));
});
export { LogoCloud };