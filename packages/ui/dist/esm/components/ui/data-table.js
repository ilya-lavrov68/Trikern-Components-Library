"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, } from "@tanstack/react-table";
import { ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table.js";
function DataTable({ columns, data, searchKey, searchPlaceholder = "Поиск…", pageSize = 10, className, }) {
    const [sorting, setSorting] = React.useState([]);
    const [columnFilters, setColumnFilters] = React.useState([]);
    const [columnVisibility, setColumnVisibility] = React.useState({});
    const [rowSelection, setRowSelection] = React.useState({});
    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        initialState: { pagination: { pageSize } },
        state: { sorting, columnFilters, columnVisibility, rowSelection },
    });
    return (_jsxs("div", { className: cn("space-y-3", className), children: [searchKey && (_jsx(Input, { placeholder: searchPlaceholder, value: table.getColumn(searchKey)?.getFilterValue() ?? "", onChange: (event) => table.getColumn(searchKey)?.setFilterValue(event.target.value), className: "max-w-sm", "aria-label": searchPlaceholder })), _jsx("div", { className: "rounded-[var(--radius-card)] border", children: _jsxs(Table, { children: [_jsx(TableHeader, { children: table.getHeaderGroups().map((headerGroup) => (_jsx(TableRow, { children: headerGroup.headers.map((header) => (_jsx(TableHead, { children: header.isPlaceholder ? null : (_jsxs("button", { type: "button", className: cn("inline-flex items-center gap-1", header.column.getCanSort() && "cursor-pointer select-none hover:text-foreground"), onClick: header.column.getToggleSortingHandler(), "aria-label": header.column.getCanSort() ? "Сортировать" : undefined, children: [flexRender(header.column.columnDef.header, header.getContext()), header.column.getCanSort() && (_jsx(ArrowUpDown, { className: cn("size-3.5", header.column.getIsSorted() ? "text-foreground" : "opacity-40"), "aria-hidden": true }))] })) }, header.id))) }, headerGroup.id))) }), _jsx(TableBody, { children: table.getRowModel().rows?.length ? (table.getRowModel().rows.map((row) => (_jsx(TableRow, { "data-state": row.getIsSelected() && "selected", children: row.getVisibleCells().map((cell) => (_jsx(TableCell, { children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id))) }, row.id)))) : (_jsx(TableRow, { children: _jsx(TableCell, { colSpan: columns.length, className: "h-24 text-center text-muted-foreground", children: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" }) })) })] }) }), _jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsxs("p", { className: "text-xs text-muted-foreground", children: ["\u0412\u044B\u0431\u0440\u0430\u043D\u043E ", table.getFilteredSelectedRowModel().rows.length, " \u0438\u0437 ", table.getFilteredRowModel().rows.length] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("span", { className: "text-xs text-muted-foreground", children: ["\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ", table.getState().pagination.pageIndex + 1, " \u0438\u0437 ", Math.max(1, table.getPageCount())] }), _jsx(Button, { variant: "outline", size: "icon", onClick: () => table.previousPage(), disabled: !table.getCanPreviousPage(), "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", children: _jsx(ChevronLeft, { className: "size-4" }) }), _jsx(Button, { variant: "outline", size: "icon", onClick: () => table.nextPage(), disabled: !table.getCanNextPage(), "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", children: _jsx(ChevronRight, { className: "size-4" }) })] })] })] }));
}
export { DataTable };
//# sourceMappingURL=data-table.js.map