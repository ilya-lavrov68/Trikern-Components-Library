import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * SectionHeading — заголовок секции отдельным блоком.
 *
 * ── Зачем, если то же умеет Section ─────────────────────────────────────
 *
 * Section держит ритм страницы и шапку в ней. Но блоки собирают и внутри
 * готовых страниц: галерея, каталог, дашборд — там нужен заголовок без
 * секции. Копировать разметку заголовка по десяти местам значит получить
 * десять разных кеглей и десять разных отступов.
 *
 * ── Одна мысль ───────────────────────────────────────────────────────────
 *
 * Заголовок и вводный абзац — вместе или никак. Заголовок без подписи
 * читается как ярлык, подпись без заголовка — как случайный текст. Так что
 * `description` необязателен, но если он есть, отступ между ним и
 * заголовком задан здесь, а не на каждом месте вызова.
 */
interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Кнопки или ссылка справа. */
  actions?: React.ReactNode
  align?: "start" | "center"
  /** Размер заголовка: секция страницы или подраздела внутри карточки. */
  size?: "section" | "subsection"
}

const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(function SectionHeading(
  { className, eyebrow, title, description, actions, align = "start", size = "section", ...props },
  ref,
) {
  const centered = align === "center"

  return (
    <div
      ref={ref}
      data-slot="section-heading"
      className={cn(
        "flex flex-col gap-4",
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between sm:gap-8",
        className,
      )}
      {...props}
    >
      <div className={cn("flex flex-col gap-2", centered && "items-center")}>
        {eyebrow && (
          <span className="font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase">
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "font-heading font-extrabold tracking-tight text-balance text-foreground",
            size === "section" ? "text-h2" : "text-h3",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-muted-foreground",
              size === "section" ? "text-lead" : "text-base",
              centered ? "max-w-2xl" : "max-w-xl",
            )}
          >
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className={cn("flex flex-wrap items-center gap-3", !centered && "sm:shrink-0")}>
          {actions}
        </div>
      )}
    </div>
  )
})

export { SectionHeading }
export type { SectionHeadingProps }
