import * as React from "react";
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
declare function Table({ className, containerClassName, ...props }: React.ComponentProps<"table"> & {
    containerClassName?: string;
}): React.JSX.Element;
declare function TableHeader({ className, ...props }: React.ComponentProps<"thead">): React.JSX.Element;
declare function TableBody({ className, ...props }: React.ComponentProps<"tbody">): React.JSX.Element;
declare function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">): React.JSX.Element;
declare function TableRow({ className, ...props }: React.ComponentProps<"tr">): React.JSX.Element;
declare function TableHead({ className, ...props }: React.ComponentProps<"th">): React.JSX.Element;
declare function TableCell({ className, ...props }: React.ComponentProps<"td">): React.JSX.Element;
declare function TableCaption({ className, ...props }: React.ComponentProps<"caption">): React.JSX.Element;
/**
 * TableLoading — скелетон-строки вместо данных.
 * Заголовки остаются настоящими: колонки не «прыгают» при загрузке.
 * Обёртку стоит помечать aria-busy (это делает SkeletonGroup).
 */
declare function TableLoading({ columns, rows, className }: {
    columns?: number;
    rows?: number;
    className?: string;
}): React.JSX.Element;
/**
 * TableEmpty — пустое состояние на всю ширину таблицы.
 * children — необязательное действие (кнопка «Создать»).
 */
declare function TableEmpty({ colSpan, title, description, icon, children, className, }: {
    colSpan: number;
    title?: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export { Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoading, TableRow, };
//# sourceMappingURL=table.d.ts.map