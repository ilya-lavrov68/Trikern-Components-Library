import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Breadcrumb — путь до текущей страницы.
 *
 *   <Breadcrumb>
 *     <BreadcrumbList>
 *       <BreadcrumbItem><BreadcrumbLink href="/">Главная</BreadcrumbLink></BreadcrumbItem>
 *       <BreadcrumbSeparator />
 *       <BreadcrumbItem><BreadcrumbPage>Настройки</BreadcrumbPage></BreadcrumbItem>
 *     </BreadcrumbList>
 *   </Breadcrumb>
 *
 * Последний элемент — BreadcrumbPage — помечается aria-current="page" и не
 * становится ссылкой: кликать по текущей странице незачем.
 * На узком экране средние элементы схлопываются в BreadcrumbEllipsis.
 * Разделитель заменяется через prop separator у Breadcrumb.
 * Для SEO разметку дополняют Schema.org BreadcrumbList — визуально ничего
 * не меняется, поисковик видит иерархию.
 */
function Breadcrumb({ ...props }) {
    return _jsx("nav", { "data-slot": "breadcrumb", "aria-label": "breadcrumb", ...props });
}
function BreadcrumbList({ className, ...props }) {
    return (_jsx("ol", { "data-slot": "breadcrumb-list", className: cn("flex flex-wrap items-center gap-1.5 break-words text-base text-muted-foreground sm:gap-2.5", className), ...props }));
}
function BreadcrumbItem({ className, ...props }) {
    return _jsx("li", { "data-slot": "breadcrumb-item", className: cn("inline-flex items-center gap-1.5", className), ...props });
}
function BreadcrumbLink({ className, asChild, ...props }) {
    const Comp = asChild ? Slot : "a";
    return (_jsx(Comp, { "data-slot": "breadcrumb-link", className: cn("transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:text-foreground", className), ...props }));
}
function BreadcrumbPage({ className, ...props }) {
    return (_jsx("span", { "data-slot": "breadcrumb-page", role: "link", "aria-current": "page", "aria-disabled": "true", className: cn("font-normal text-foreground", className), ...props }));
}
function BreadcrumbSeparator({ children, className, ...props }) {
    return (_jsx("li", { "data-slot": "breadcrumb-separator", role: "presentation", "aria-hidden": "true", className: cn("[&>svg]:size-3.5", className), ...props, children: children ?? _jsx(ChevronRight, {}) }));
}
function BreadcrumbEllipsis({ className, ...props }) {
    return (_jsxs("span", { "data-slot": "breadcrumb-ellipsis", role: "presentation", "aria-hidden": "true", className: cn("flex size-9 items-center justify-center", className), ...props, children: [_jsx(MoreHorizontal, { className: "size-4" }), _jsx("span", { className: "sr-only", children: "\u0415\u0449\u0451" })] }));
}
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, };