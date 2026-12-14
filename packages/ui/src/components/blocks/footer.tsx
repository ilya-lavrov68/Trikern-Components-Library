import * as React from "react"

import { cn } from "../../lib/utils"
import { Separator } from "../ui/separator"

/**
 * Footer — подвал страницы.
 *
 * ── Что здесь решено, а не скопировано ───────────────────────────────────
 *
 * Колонки — данные, а не разметка. Проп `columns` — массив групп со своими
 * ссылками; чтобы добавить раздел, дописывают объект, а не блок JSX с
 * классами сетки. Сетка раскладывается сама и не разъезжается, когда
 * колонок стало на одну больше.
 *
 * Низ подвала (copyright, правовые ссылки, соцсети) отделён линией и
 * приглушён: это уже не навигация, а реквизиты. Разница в цвете делает
 * работу дешёвой — eye не ищет ссылку там, где её нет.
 */
interface FooterColumn {
  title: string
  links: Array<{ label: string; href: string }>
}

interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Логотип и описание слева. */
  brand?: React.ReactNode
  /** Группы ссылок. */
  columns?: FooterColumn[]
  /** Низ: копирайт, правовые ссылки, соцсети. */
  bottom?: React.ReactNode
  /** Верхняя граница. Выключить, если подвал стоит на отличающемся фоне. */
  divider?: boolean
}

const Footer = React.forwardRef<HTMLElement, FooterProps>(function Footer(
  { className, brand, columns, bottom, divider = true, children, ...props },
  ref,
) {
  return (
    <footer
      ref={ref}
      data-slot="footer"
      className={cn(
        "w-full",
        divider && "border-t border-border",
        "py-[var(--space-12)]",
        className,
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-16">
          {brand && (
            <div data-slot="footer-brand" className="flex max-w-sm flex-col gap-3">
              {brand}
            </div>
          )}

          {columns && columns.length > 0 && (
            <div
              data-slot="footer-columns"
              className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 md:gap-x-12"
            >
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
                  <h3 className="font-ui text-base font-medium text-foreground">
                    {column.title}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className={cn(
                            "text-base text-muted-foreground",
                            "transition-[color,opacity] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                            "hover:text-foreground active:text-foreground active:opacity-80 active:duration-[var(--motion-instant)]",
                            "rounded-[var(--radius-micro)] outline-none",
                            "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                          )}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          )}
        </div>

        {children}

        {bottom && (
          <>
            {/* Линия низа — Separator, а не border-t: она и есть граница
                между навигацией и реквизитами, и семантически это
                разделитель, а не кромка блока. */}
            <Separator className={cn("mt-10", !divider && "opacity-60")} />
            <div
              data-slot="footer-bottom"
              className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              {bottom}
            </div>
          </>
        )}
      </div>
    </footer>
  )
})

export { Footer }
export type { FooterProps, FooterColumn }
