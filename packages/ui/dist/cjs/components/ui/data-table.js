"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataTable = DataTable;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const react_table_1 = require("@tanstack/react-table");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
const input_1 = require("./input.js");
const table_1 = require("./table.js");
function DataTable({ columns, data, searchKey, searchPlaceholder = "Поиск…", pageSize = 10, className, }) {
    const [sorting, setSorting] = React.useState([]);
    const [columnFilters, setColumnFilters] = React.useState([]);
    const [columnVisibility, setColumnVisibility] = React.useState({});
    const [rowSelection, setRowSelection] = React.useState({});
    const table = (0, react_table_1.useReactTable)({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: (0, react_table_1.getCoreRowModel)(),
        getPaginationRowModel: (0, react_table_1.getPaginationRowModel)(),
        getSortedRowModel: (0, react_table_1.getSortedRowModel)(),
        getFilteredRowModel: (0, react_table_1.getFilteredRowModel)(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        initialState: { pagination: { pageSize } },
        state: { sorting, columnFilters, columnVisibility, rowSelection },
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("space-y-3", className), children: [searchKey && ((0, jsx_runtime_1.jsx)(input_1.Input, { placeholder: searchPlaceholder, value: table.getColumn(searchKey)?.getFilterValue() ?? "", onChange: (event) => table.getColumn(searchKey)?.setFilterValue(event.target.value), className: "max-w-sm", "aria-label": searchPlaceholder })), (0, jsx_runtime_1.jsx)("div", { className: "rounded-[var(--radius-card)] border", children: (0, jsx_runtime_1.jsxs)(table_1.Table, { children: [(0, jsx_runtime_1.jsx)(table_1.TableHeader, { children: table.getHeaderGroups().map((headerGroup) => ((0, jsx_runtime_1.jsx)(table_1.TableRow, { children: headerGroup.headers.map((header) => ((0, jsx_runtime_1.jsx)(table_1.TableHead, { children: header.isPlaceholder ? null : ((0, jsx_runtime_1.jsxs)("button", { type: "button", className: (0, utils_1.cn)("inline-flex items-center gap-1", header.column.getCanSort() && "cursor-pointer select-none hover:text-foreground"), onClick: header.column.getToggleSortingHandler(), "aria-label": header.column.getCanSort() ? "Сортировать" : undefined, children: [(0, react_table_1.flexRender)(header.column.columnDef.header, header.getContext()), header.column.getCanSort() && ((0, jsx_runtime_1.jsx)(lucide_react_1.ArrowUpDown, { className: (0, utils_1.cn)("size-3.5", header.column.getIsSorted() ? "text-foreground" : "opacity-40"), "aria-hidden": true }))] })) }, header.id))) }, headerGroup.id))) }), (0, jsx_runtime_1.jsx)(table_1.TableBody, { children: table.getRowModel().rows?.length ? (table.getRowModel().rows.map((row) => ((0, jsx_runtime_1.jsx)(table_1.TableRow, { "data-state": row.getIsSelected() && "selected", children: row.getVisibleCells().map((cell) => ((0, jsx_runtime_1.jsx)(table_1.TableCell, { children: (0, react_table_1.flexRender)(cell.column.columnDef.cell, cell.getContext()) }, cell.id))) }, row.id)))) : ((0, jsx_runtime_1.jsx)(table_1.TableRow, { children: (0, jsx_runtime_1.jsx)(table_1.TableCell, { colSpan: columns.length, className: "h-24 text-center text-muted-foreground", children: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" }) })) })] }) }), (0, jsx_runtime_1.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, jsx_runtime_1.jsxs)("p", { className: "text-xs text-muted-foreground", children: ["\u0412\u044B\u0431\u0440\u0430\u043D\u043E ", table.getFilteredSelectedRowModel().rows.length, " \u0438\u0437 ", table.getFilteredRowModel().rows.length] }), (0, jsx_runtime_1.jsxs)("div", { className: "flex items-center gap-2", children: [(0, jsx_runtime_1.jsxs)("span", { className: "text-xs text-muted-foreground", children: ["\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ", table.getState().pagination.pageIndex + 1, " \u0438\u0437 ", Math.max(1, table.getPageCount())] }), (0, jsx_runtime_1.jsx)(button_1.Button, { variant: "outline", size: "icon", onClick: () => table.previousPage(), disabled: !table.getCanPreviousPage(), "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronLeft, { className: "size-4" }) }), (0, jsx_runtime_1.jsx)(button_1.Button, { variant: "outline", size: "icon", onClick: () => table.nextPage(), disabled: !table.getCanNextPage(), "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronRight, { className: "size-4" }) })] })] })] }));
}
//# sourceMappingURL=data-table.js.map