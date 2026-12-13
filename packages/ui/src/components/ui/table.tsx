import * as React from "react"
import { Inbox } from "lucide-react"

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
 */
function Table({ className, containerClassName, ...props }: React.ComponentProps<"table"> & { containerClassName?: string }) {
  return (
    <div data-slot="table-container" className={cn("relative w-full overflow-x-auto", containerClassName)}>
      <table
        data-slot="table"
        className={cn("w-full border-collapse text-base", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-secondary/50 font-medium [&>tr]:last:border-b-0", className)}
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
        "hover:bg-secondary/40 data-[state=selected]:bg-accent",
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-3 text-left align-middle text-micro font-bold tracking-wide text-muted-foreground uppercase whitespace-nowrap",
        "[&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-3 py-3 align-middle [&:has([role=checkbox])]:pr-0", className)}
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
              {icon ?? <Inbox />}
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
