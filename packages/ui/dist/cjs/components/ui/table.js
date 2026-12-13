"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = Table;
exports.TableBody = TableBody;
exports.TableCaption = TableCaption;
exports.TableCell = TableCell;
exports.TableEmpty = TableEmpty;
exports.TableFooter = TableFooter;
exports.TableHead = TableHead;
exports.TableHeader = TableHeader;
exports.TableLoading = TableLoading;
exports.TableRow = TableRow;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const skeleton_1 = require("./skeleton.js");
/**
 * Table — семантичная таблица с брендовыми стилями.
 *
 *   <Table>
 *     <TableHeader>
 *       <TableRow><TableHead>Имя</TableHead><TableHead>Роль</TableHead></TableRow>
 *     </TableHeader>
 *     <TableBody>
 *       <TableRow><TableCell>Анна</TableCell><TableCell>Дизайнер</TableCell></TableRow>
 *     </TableBody>
 *   </Table>
 *
 * Состояния рисуются компонентами-хелперами:
 *   <TableLoading columns={3} rows={4} />  — скелетон-строки;
 *   <TableEmpty colSpan={3} />             — пустое состояние с действием.
 *
 * Горизонтальная прокрутка: обёртка Table сама создаёт overflow-x-auto,
 * поэтому широкие таблицы не ломают узкие экраны.
 * Сортировка/выбор строк намеренно не встроены — это уровень данных пользователя.
 */
function Table({ className, containerClassName, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "table-container", className: (0, utils_1.cn)("relative w-full overflow-x-auto", containerClassName), children: (0, jsx_runtime_1.jsx)("table", { "data-slot": "table", className: (0, utils_1.cn)("w-full border-collapse text-base", className), ...props }) }));
}
function TableHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("thead", { "data-slot": "table-header", className: (0, utils_1.cn)("[&_tr]:border-b", className), ...props });
}
function TableBody({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("tbody", { "data-slot": "table-body", className: (0, utils_1.cn)("[&_tr:last-child]:border-0", className), ...props });
}
function TableFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("tfoot", { "data-slot": "table-footer", className: (0, utils_1.cn)("border-t bg-secondary/50 font-medium [&>tr]:last:border-b-0", className), ...props }));
}
function TableRow({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("tr", { "data-slot": "table-row", className: (0, utils_1.cn)(
        // Подсветка строки под курсором — instant: при переборе строк
        // задержка читается как «таблица тормозит».
        "border-b border-border transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "hover:bg-secondary/40 data-[state=selected]:bg-accent", className), ...props }));
}
function TableHead({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("th", { "data-slot": "table-head", className: (0, utils_1.cn)("h-10 px-3 text-left align-middle text-micro font-bold tracking-wide text-muted-foreground uppercase whitespace-nowrap", "[&:has([role=checkbox])]:pr-0", className), ...props }));
}
function TableCell({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("td", { "data-slot": "table-cell", className: (0, utils_1.cn)("px-3 py-3 align-middle [&:has([role=checkbox])]:pr-0", className), ...props }));
}
function TableCaption({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("caption", { "data-slot": "table-caption", className: (0, utils_1.cn)("mt-3 text-micro text-muted-foreground", className), ...props }));
}
/**
 * TableLoading — скелетон-строки вместо данных.
 * Заголовки остаются настоящими: колонки не «прыгают» при загрузке.
 * Обёртку стоит помечать aria-busy (это делает SkeletonGroup).
 */
function TableLoading({ columns = 4, rows = 3, className }) {
    return ((0, jsx_runtime_1.jsx)(TableBody, { className: className, children: Array.from({ length: rows }).map((_, rowIndex) => ((0, jsx_runtime_1.jsx)(TableRow, { "aria-hidden": "true", children: Array.from({ length: columns }).map((__, colIndex) => ((0, jsx_runtime_1.jsx)(TableCell, { children: (0, jsx_runtime_1.jsx)(skeleton_1.Skeleton, { className: (0, utils_1.cn)("h-4", colIndex === 0 ? "w-3/4" : "w-1/2") }) }, colIndex))) }, rowIndex))) }));
}
/**
 * TableEmpty — пустое состояние на всю ширину таблицы.
 * children — необязательное действие (кнопка «Создать»).
 */
function TableEmpty({ colSpan, title = "Ничего не найдено", description, icon, children, className, }) {
    return ((0, jsx_runtime_1.jsx)(TableBody, { children: (0, jsx_runtime_1.jsx)(TableRow, { className: "hover:bg-transparent", children: (0, jsx_runtime_1.jsx)(TableCell, { colSpan: colSpan, className: (0, utils_1.cn)("py-12", className), children: (0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col items-center gap-2 text-center", children: [(0, jsx_runtime_1.jsx)("span", { className: "text-muted-foreground [&_svg]:size-8", "aria-hidden": "true", children: icon ?? (0, jsx_runtime_1.jsx)(lucide_react_1.Inbox, {}) }), (0, jsx_runtime_1.jsx)("p", { className: "font-bold text-foreground", children: title }), description ? (0, jsx_runtime_1.jsx)("p", { className: "max-w-sm text-base text-muted-foreground", children: description }) : null, children ? (0, jsx_runtime_1.jsx)("div", { className: "mt-2", children: children }) : null] }) }) }) }));
}