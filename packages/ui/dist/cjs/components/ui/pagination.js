"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pagination = Pagination;
exports.PaginationContent = PaginationContent;
exports.PaginationEllipsis = PaginationEllipsis;
exports.PaginationItem = PaginationItem;
exports.PaginationLink = PaginationLink;
exports.PaginationNext = PaginationNext;
exports.PaginationPrevious = PaginationPrevious;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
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
    return ((0, jsx_runtime_1.jsx)("nav", { role: "navigation", "aria-label": "\u041F\u0430\u0433\u0438\u043D\u0430\u0446\u0438\u044F", "data-slot": "pagination", className: (0, utils_1.cn)("mx-auto flex w-full justify-center", className), ...props }));
}
function PaginationContent({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("ul", { "data-slot": "pagination-content", className: (0, utils_1.cn)("flex flex-row items-center gap-1", className), ...props });
}
function PaginationItem({ ...props }) {
    return (0, jsx_runtime_1.jsx)("li", { "data-slot": "pagination-item", ...props });
}
function PaginationLink({ className, isActive, size = "md", ...props }) {
    return ((0, jsx_runtime_1.jsx)("a", { "aria-current": isActive ? "page" : undefined, "data-slot": "pagination-link", "data-active": isActive, className: (0, utils_1.cn)(
        // Ссылка страницы — это кнопка: движение приходит из buttonVariants
        // (duration-[var(--motion-fast)]), отдельной шкалы не заводим.
        (0, button_1.buttonVariants)({ variant: isActive ? "default" : "ghost", size: size === "icon" ? "icon" : "md" }), className), ...props }));
}
function PaginationPrevious({ className, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(PaginationLink, { "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", className: (0, utils_1.cn)("gap-1 px-2.5 sm:pl-2.5", className), ...props, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.ChevronLeft, { className: "size-4" }), (0, jsx_runtime_1.jsx)("span", { className: "hidden sm:block", children: "\u041D\u0430\u0437\u0430\u0434" })] }));
}
function PaginationNext({ className, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(PaginationLink, { "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", className: (0, utils_1.cn)("gap-1 px-2.5 sm:pr-2.5", className), ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: "hidden sm:block", children: "\u0412\u043F\u0435\u0440\u0451\u0434" }), (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronRight, { className: "size-4" })] }));
}
function PaginationEllipsis({ className, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("span", { "aria-hidden": true, "data-slot": "pagination-ellipsis", className: (0, utils_1.cn)("flex size-9 items-center justify-center", className), ...props, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.MoreHorizontal, { className: "size-4" }), (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: "\u0415\u0449\u0451 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" })] }));
}