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
 *
 * ── Чем отличается от shadcn ──────────────────────────────────────────────
 *
 * Плотность. У shadcn одна высота строки (40px) — этого мало: в списке из
 * 20 строк она рыхлая, а в дашборде на 200 строк занимает три экрана.
 * Здесь три режима, и высота задаётся один раз на таблицу, а не в каждой
 * ячейке:
 *
 *   compact  32px — длинные списки, дашборды
 *   normal   44px — по умолчанию, формы и справочники
 *   relaxed  56px — карточки-строки, где в ячейке две строки
 *
 * Залипающая шапка. `stickyHeader` держит заголовок при прокрутке: на
 * длинной таблице без него к пятой строке непонятно, что в колонке.
 * Требует ограниченной высоты контейнера — предупреждаем об этом в коде.
 *
 * Числа. Ячейки с классом tabular-nums выравниваются по разряду; в таблицах
 * это важно, потому что пропорциональные цифры ломают колонку.
 */
type TableDensity = "compact" | "normal" | "relaxed";
declare function Table({ className, containerClassName, density, stickyHeader, ...props }: React.ComponentProps<"table"> & {
    containerClassName?: string;
    /** Плотность строк: compact 32 / normal 44 / relaxed 56. */
    density?: TableDensity;
    /** Держать шапку при прокрутке (нужен ограниченный max-height контейнера). */
    stickyHeader?: boolean;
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
export { Table, type TableDensity, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoading, TableRow, };
