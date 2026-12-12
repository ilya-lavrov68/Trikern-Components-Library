import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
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
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    searchKey?: string;
    searchPlaceholder?: string;
    pageSize?: number;
    className?: string;
}
declare function DataTable<TData, TValue>({ columns, data, searchKey, searchPlaceholder, pageSize, className, }: DataTableProps<TData, TValue>): React.JSX.Element;
export { DataTable };
export type { DataTableProps };
//# sourceMappingURL=data-table.d.ts.map