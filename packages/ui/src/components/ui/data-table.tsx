"use client"

import * as React from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { SortVerticalIcon, AltArrowLeftIcon, AltArrowRightIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Button } from "./button"
import { Input } from "./input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"

/**
 * DataTable — таблица с сортировкой, фильтром и постранично.
 *
 *   const columns: ColumnDef<User>[] = [
 *     { accessorKey: "name", header: "Имя" },
 *     { accessorKey: "email", header: "Почта" },
 *   ]
 *   <DataTable columns={columns} data={users} searchKey="name" />
 *
 * На @tanstack/react-table. Зачем он, если есть Table: Table — разметка,
 * DataTable — логика (сортировка по клику на заголовок, фильтр строк,
 * состояние страницы). Всё это не хранится в DOM, а считается в JS, поэтому
 * работает с любыми данными.
 *
 * searchKey — по какому полю искать в поле над таблицей. Для серверной
 * пагинации/фильтрации передавайте rowCount и pageCount из API и
 * управляйте состоянием снаружи (state + onSortingChange), иначе таблица
 * будет фильтровать только загруженную страницу.
 */
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  searchKey?: string
  searchPlaceholder?: string
  pageSize?: number
  className?: string
}

function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = "Поиск…",
  pageSize = 10,
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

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
  })

  return (
    <div className={cn("min-w-0 space-y-3", className)}>
      {searchKey && (
        <Input
          placeholder={searchPlaceholder}
          value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn(searchKey)?.setFilterValue(event.target.value)}
          className="max-w-sm"
          aria-label={searchPlaceholder}
        />
      )}

      <div className="rounded-[var(--radius-card)] border border-border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  // aria-sort на ячейке — правильный способ сообщить
                  // состояние сортировки: скринридер читает «Имя, по
                  // возрастанию» вместе с заголовком. Раньше состояние
                  // было видно только по иконке.
                  const sorted = header.column.getIsSorted()
                  const label = header.column.columnDef.header
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        header.column.getCanSort()
                          ? sorted === "asc"
                            ? "ascending"
                            : sorted === "desc"
                              ? "descending"
                              : "none"
                          : undefined
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          className={cn(
                            // h-8: цель 24px — минимум, 32px — рабочий размер.
                            // Раньше кнопка была 18px: в неё трудно попасть,
                            // а на тач-экране невозможно.
                            "inline-flex h-8 items-center gap-1 rounded-[var(--radius-micro)]",
                            "outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                            header.column.getCanSort() &&
                              "cursor-pointer select-none hover:text-foreground",
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          // Имя включает колонку: три одинаковых
                          // «Сортировать» скринридер не различит.
                          aria-label={
                            header.column.getCanSort()
                              ? `Сортировать: ${typeof label === "string" ? label : header.column.id}`
                              : undefined
                          }
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <SortVerticalIcon
                              className={cn(
                                "size-3.5",
                                sorted ? "text-foreground" : "opacity-40",
                              )}
                              aria-hidden
                            />
                          )}
                        </button>
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  Ничего не найдено
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <p className="min-w-0 text-micro text-muted-foreground">
          Выбрано {table.getFilteredSelectedRowModel().rows.length} из {table.getFilteredRowModel().rows.length}
        </p>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:justify-end">
          <span className="min-w-0 text-micro text-muted-foreground">
            Страница {table.getState().pagination.pageIndex + 1} из {Math.max(1, table.getPageCount())}
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="Предыдущая страница"
            >
              <AltArrowLeftIcon className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Следующая страница"
            >
              <AltArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { DataTable }
export type { DataTableProps }
