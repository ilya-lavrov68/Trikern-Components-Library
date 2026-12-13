import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { buttonVariants } from "./button.js";
/**
 * Pagination — переход между страницами списка.
 *
 *   <Pagination>
 *     <PaginationContent>
 *       <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
 *       <PaginationItem><PaginationLink href="?page=1">1</PaginationLink></PaginationItem>
 *       <PaginationItem><PaginationEllipsis /></PaginationItem>
 *       <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
 *     </PaginationContent>
 *   </Pagination>
 *
 * Это <nav> со ссылками, а не кнопки: страницы имеют URL, их можно открыть
 * в новой вкладке и переслать. Кнопки-«переключатели» ломают это и мешают
 * поисковику обойти список.
 *
 * Текущая страница помечается aria-current="page" — визуально и для
 * скринридера. Если страниц сотни, показывайте 5 вокруг текущей и
 * многоточие; для ленты лучше кнопка «Загрузить ещё» — не теряет контекст.
 */
function Pagination({ className, ...props }) {
    return (_jsx("nav", { role: "navigation", "aria-label": "\u041F\u0430\u0433\u0438\u043D\u0430\u0446\u0438\u044F", "data-slot": "pagination", className: cn("mx-auto flex w-full justify-center", className), ...props }));
}
function PaginationContent({ className, ...props }) {
    return _jsx("ul", { "data-slot": "pagination-content", className: cn("flex flex-row items-center gap-1", className), ...props });
}
function PaginationItem({ ...props }) {
    return _jsx("li", { "data-slot": "pagination-item", ...props });
}
function PaginationLink({ className, isActive, size = "md", ...props }) {
    return (_jsx("a", { "aria-current": isActive ? "page" : undefined, "data-slot": "pagination-link", "data-active": isActive, className: cn(
        // Ссылка страницы — это кнопка: движение приходит из buttonVariants
        // (duration-[var(--motion-fast)]), отдельной шкалы не заводим.
        buttonVariants({ variant: isActive ? "default" : "ghost", size: size === "icon" ? "icon" : "md" }), className), ...props }));
}
function PaginationPrevious({ className, ...props }) {
    return (_jsxs(PaginationLink, { "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", className: cn("gap-1 px-2.5 sm:pl-2.5", className), ...props, children: [_jsx(ChevronLeft, { className: "size-4" }), _jsx("span", { className: "hidden sm:block", children: "\u041D\u0430\u0437\u0430\u0434" })] }));
}
function PaginationNext({ className, ...props }) {
    return (_jsxs(PaginationLink, { "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", className: cn("gap-1 px-2.5 sm:pr-2.5", className), ...props, children: [_jsx("span", { className: "hidden sm:block", children: "\u0412\u043F\u0435\u0440\u0451\u0434" }), _jsx(ChevronRight, { className: "size-4" })] }));
}
function PaginationEllipsis({ className, ...props }) {
    return (_jsxs("span", { "aria-hidden": true, "data-slot": "pagination-ellipsis", className: cn("flex size-9 items-center justify-center", className), ...props, children: [_jsx(MoreHorizontal, { className: "size-4" }), _jsx("span", { className: "sr-only", children: "\u0415\u0449\u0451 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" })] }));
}
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, };