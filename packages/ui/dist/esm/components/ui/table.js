import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Inbox } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Skeleton } from "./skeleton.js";
const DensityContext = React.createContext("normal");
/** Высоты и вертикальные паддинги для трёх режимов. */
const densityStyles = {
    // Разница в 8px на глаз не читается — нужен шаг около 16px.
    compact: { head: "h-8 px-2.5", cell: "px-2.5 py-1" },
    normal: { head: "h-11 px-3", cell: "px-3 py-3" },
    relaxed: { head: "h-14 px-4", cell: "px-4 py-5" },
};
function Table({ className, containerClassName, density = "normal", stickyHeader = false, ...props }) {
    return (_jsx(DensityContext.Provider, { value: density, children: _jsx("div", { "data-slot": "table-container", "data-dense": density, "data-sticky": stickyHeader || undefined, className: cn("relative w-full overflow-x-auto", containerClassName), children: _jsx("table", { "data-slot": "table", className: cn("w-full border-collapse text-base", className), ...props }) }) }));
}
function TableHeader({ className, ...props }) {
    return (_jsx("thead", { "data-slot": "table-header", className: cn("[&_tr]:border-b", 
        // Фон обязателен и должен лежать на th: sticky работает на thead,
        // но строки идут под ним, и без своего фона они просвечивают
        // сквозь шапку — текст накладывается.
        "[[data-sticky]_&]:sticky [[data-sticky]_&]:top-0 [[data-sticky]_&]:z-10", "[[data-sticky]_&>tr]:bg-card", "[[data-sticky]_&_th]:bg-card", className), ...props }));
}
function TableBody({ className, ...props }) {
    return _jsx("tbody", { "data-slot": "table-body", className: cn("[&_tr:last-child]:border-0", className), ...props });
}
function TableFooter({ className, ...props }) {
    return (_jsx("tfoot", { "data-slot": "table-footer", className: cn("border-t bg-secondary/50 font-medium [&>tr]:last:border-b-0", className), ...props }));
}
function TableRow({ className, ...props }) {
    return (_jsx("tr", { "data-slot": "table-row", className: cn(
        // Подсветка строки под курсором — instant: при переборе строк
        // задержка читается как «таблица тормозит».
        "border-b border-border transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "hover:bg-secondary/40 data-[state=selected]:bg-accent", className), ...props }));
}
function TableHead({ className, ...props }) {
    const density = React.useContext(DensityContext);
    return (_jsx("th", { "data-slot": "table-head", className: cn(densityStyles[density].head, "text-left align-middle text-micro font-bold tracking-wide text-muted-foreground uppercase whitespace-nowrap", "[&:has([role=checkbox])]:pr-0", className), ...props }));
}
function TableCell({ className, ...props }) {
    const density = React.useContext(DensityContext);
    return (_jsx("td", { "data-slot": "table-cell", className: cn(densityStyles[density].cell, "align-middle [&:has([role=checkbox])]:pr-0", className), ...props }));
}
function TableCaption({ className, ...props }) {
    return (_jsx("caption", { "data-slot": "table-caption", className: cn("mt-3 text-micro text-muted-foreground", className), ...props }));
}
/**
 * TableLoading — скелетон-строки вместо данных.
 * Заголовки остаются настоящими: колонки не «прыгают» при загрузке.
 * Обёртку стоит помечать aria-busy (это делает SkeletonGroup).
 */
function TableLoading({ columns = 4, rows = 3, className }) {
    return (_jsx(TableBody, { className: className, children: Array.from({ length: rows }).map((_, rowIndex) => (_jsx(TableRow, { "aria-hidden": "true", children: Array.from({ length: columns }).map((__, colIndex) => (_jsx(TableCell, { children: _jsx(Skeleton, { className: cn("h-4", colIndex === 0 ? "w-3/4" : "w-1/2") }) }, colIndex))) }, rowIndex))) }));
}
/**
 * TableEmpty — пустое состояние на всю ширину таблицы.
 * children — необязательное действие (кнопка «Создать»).
 */
function TableEmpty({ colSpan, title = "Ничего не найдено", description, icon, children, className, }) {
    return (_jsx(TableBody, { children: _jsx(TableRow, { className: "hover:bg-transparent", children: _jsx(TableCell, { colSpan: colSpan, className: cn("py-12", className), children: _jsxs("div", { className: "flex flex-col items-center gap-2 text-center", children: [_jsx("span", { className: "text-muted-foreground [&_svg]:size-8", "aria-hidden": "true", children: icon ?? _jsx(Inbox, {}) }), _jsx("p", { className: "font-bold text-foreground", children: title }), description ? _jsx("p", { className: "max-w-sm text-base text-muted-foreground", children: description }) : null, children ? _jsx("div", { className: "mt-2", children: children }) : null] }) }) }) }));
}
export { Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoading, TableRow, };