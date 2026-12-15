import * as React from "react"
import { InboxIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Skeleton } from "./skeleton"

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
 *   compact  36px — плотные списки, дашборды
 *   normal   44px — по умолчанию, формы и справочники
 *   relaxed  56px — свободный ритм и строки с несколькими значениями
 *
 * Залипающая шапка. `stickyHeader` держит заголовок при прокрутке: на
 * длинной таблице без него к пятой строке непонятно, что в колонке.
 * Требует ограниченной высоты контейнера — предупреждаем об этом в коде.
 *
 * Числа. Ячейки с классом tabular-nums выравниваются по разряду; в таблицах
 * это важно, потому что пропорциональные цифры ломают колонку.
 */

type TableDensity = "compact" | "normal" | "relaxed"

const DensityContext = React.createContext<TableDensity>("normal")

/** Высоты и вертикальные паддинги для трёх режимов. */
const densityStyles: Record<TableDensity, { head: string; cell: string }> = {
  // Шапка и содержимое строки одной плотности имеют одну высоту.
  // У строки 1px hairline учитывается отдельно, не как вертикальный padding.
  // Раньше normal/relaxed были на 4/8px выше своих заголовков.
  compact: { head: "h-9 px-2.5", cell: "px-2.5 py-1.5" },
  normal: { head: "h-11 px-3", cell: "px-3 py-2.5" },
  relaxed: { head: "h-14 px-4", cell: "px-4 py-4" },
}
function Table({
  className,
  containerClassName,
  density = "normal",
  stickyHeader = false,
  ...props
}: React.ComponentProps<"table"> & {
  containerClassName?: string
  /** Плотность строк: compact 36 / normal 44 / relaxed 56. */
  density?: TableDensity
  /** Держать шапку при прокрутке (нужен ограниченный max-height контейнера). */
  stickyHeader?: boolean
}) {
  return (
    <DensityContext.Provider value={density}>
      <div
        data-slot="table-container"
        data-dense={density}
        data-sticky={stickyHeader || undefined}
        className={cn("relative w-full overflow-x-auto", containerClassName)}
      >
        <table
          data-slot="table"
          className={cn("w-full border-collapse text-base", className)}
          {...props}
        />
      </div>
    </DensityContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b [&_tr]:border-border",
        // Фон обязателен и должен лежать на th: sticky работает на thead,
        // но строки идут под ним, и без своего фона они просвечивают
        // сквозь шапку — текст накладывается.
        "[[data-sticky]_&]:sticky [[data-sticky]_&]:top-0 [[data-sticky]_&]:z-10",
        "[[data-sticky]_&>tr]:bg-card",
        "[[data-sticky]_&_th]:bg-card",
        className,
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-border bg-secondary/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        // Подсветка строки под курсором — instant: при переборе строк
        // задержка читается как «таблица тормозит».
        "border-b border-border transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "hover:bg-secondary/40 data-[state=selected]:bg-primary/10",
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  const density = React.useContext(DensityContext)
  return (
    <th
      data-slot="table-head"
      className={cn(
        densityStyles[density].head,
        "text-left align-middle text-micro font-medium text-muted-foreground whitespace-nowrap",
        "[&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  const density = React.useContext(DensityContext)
  return (
    <td
      data-slot="table-cell"
      className={cn(densityStyles[density].cell, "align-middle [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption data-slot="table-caption" className={cn("mt-3 text-micro text-muted-foreground", className)} {...props} />
  )
}

/**
 * TableLoading — скелетон-строки вместо данных.
 * Заголовки остаются настоящими: колонки не «прыгают» при загрузке.
 * Обёртку стоит помечать aria-busy (это делает SkeletonGroup).
 */
function TableLoading({ columns = 4, rows = 3, className }: { columns?: number; rows?: number; className?: string }) {
  return (
    <TableBody className={className}>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={rowIndex} aria-hidden="true">
          {Array.from({ length: columns }).map((__, colIndex) => (
            <TableCell key={colIndex}>
              <Skeleton className={cn("h-4", colIndex === 0 ? "w-3/4" : "w-1/2")} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  )
}

/**
 * TableEmpty — пустое состояние на всю ширину таблицы.
 * children — необязательное действие (кнопка «Создать»).
 */
function TableEmpty({
  colSpan,
  title = "Ничего не найдено",
  description,
  icon,
  children,
  className,
}: {
  colSpan: number
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <TableBody>
      <TableRow className="hover:bg-transparent">
        <TableCell colSpan={colSpan} className={cn("py-12", className)}>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-muted-foreground [&_svg]:size-8" aria-hidden="true">
              {icon ?? <InboxIcon />}
            </span>
            <p className="font-bold text-foreground">{title}</p>
            {description ? <p className="max-w-sm text-base text-muted-foreground">{description}</p> : null}
            {children ? <div className="mt-2">{children}</div> : null}
          </div>
        </TableCell>
      </TableRow>
    </TableBody>
  )
}

export {
  Table,
  type TableDensity,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableLoading,
  TableRow,
}
