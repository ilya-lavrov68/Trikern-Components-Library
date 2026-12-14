import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
const ProductCard = React.forwardRef(function ProductCard({ className, title, price, oldPrice, image, imageAlt, description, href, onSelect, badge, soldOut = false, ...props }, ref) {
    const interactive = Boolean(href || onSelect);
    const inner = (_jsxs(_Fragment, { children: [_jsxs("div", { className: "relative aspect-[4/3] w-full overflow-hidden bg-muted", children: [image ? (_jsx("img", { src: image, alt: imageAlt ?? "", className: cn("size-full object-cover", "transition-[scale] duration-[var(--motion-base)] ease-[var(--ease-brand)]", interactive && "group-hover:scale-[1.02]", soldOut && "opacity-50 grayscale"), loading: "lazy" })) : (_jsx("div", { className: "grid size-full place-items-center text-micro text-muted-foreground", children: imageAlt ?? "Нет изображения" })), badge && (_jsx("span", { "data-slot": "product-badge", className: cn("absolute left-3 top-3 inline-flex items-center rounded-[var(--radius-pill)] px-2.5 py-0.5", "font-ui text-micro font-medium", soldOut ? "bg-muted text-muted-foreground" : "bg-card text-foreground", "border border-border"), children: badge }))] }), _jsxs("div", { className: "flex flex-1 flex-col gap-1.5 p-4", children: [_jsx("h3", { className: "font-ui text-base font-semibold text-foreground", children: title }), description && (_jsx("p", { className: "line-clamp-2 text-micro text-muted-foreground", children: description })), _jsxs("p", { className: "mt-auto flex items-baseline gap-2 pt-2", children: [_jsx("span", { className: "font-ui text-h3 font-semibold text-foreground tabular-nums", children: price }), oldPrice && (_jsx("span", { className: "text-micro text-muted-foreground line-through tabular-nums", children: oldPrice }))] })] })] }));
    const shell = cn("group flex flex-col overflow-hidden rounded-[var(--radius-item)] border border-border bg-card", "transition-[border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", interactive && !soldOut && "cursor-pointer hover:border-[color-mix(in_oklab,var(--border)_55%,var(--foreground))]", "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45", soldOut && "opacity-75", className);
    // Вся карточка — одна ссылка: вложенные ссылки внутри карточки-ссылки
    // делают цель клика неоднозначной и ломают клавиатурную навигацию.
    if (href && !soldOut) {
        return (_jsx("div", { ref: ref, "data-slot": "product-card", ...props, children: _jsx("a", { href: href, "aria-label": `${title}`, className: cn(shell, "h-full"), children: inner }) }));
    }
    if (onSelect && !soldOut) {
        return (_jsx("div", { ref: ref, "data-slot": "product-card", ...props, children: _jsx("button", { type: "button", onClick: onSelect, className: cn(shell, "h-full text-left"), children: inner }) }));
    }
    return (_jsx("div", { ref: ref, "data-slot": "product-card", className: shell, ...props, children: inner }));
});
export { ProductCard };