import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * SectionHeading — заголовок секции отдельным блоком.
 *
 * ── Где граница с Section ────────────────────────────────────────────────
 *
 * Section держит ритм страницы и умеет ту же шапку внутри себя. Этот
 * компонент нужен там, где секции нет: внутри уже готовой страницы —
 * галереи, каталога, дашборда. Копировать разметку заголовка по десяти
 * местам значит получить десять кеглей и десять отступов.
 *
 * Поэтому здесь ОДНА ответственность: выравнивание и ритм группы
 * «метка — заголовок — описание — действия». Кегль, цвет и переносы
 * берутся те же, что в Section, чтобы шапка, собранная руками, не
 * отличалась от шапки секции.
 *
 * ── Одна мысль ───────────────────────────────────────────────────────────
 *
 * Заголовок и вводный абзац — вместе или никак. `description` необязателен,
 * но отступ между ним и заголовком задан здесь, а не на каждом вызове.
 */
interface SectionHeadingProps extends Omit<React.ComponentProps<"div">, "title"> {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Кнопки или ссылка справа. */
  actions?: React.ReactNode
  align?: "start" | "center"
  /** Размер заголовка: секция страницы или подраздел внутри карточки. */
  size?: "section" | "subsection"
}

const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(function SectionHeading(
  { className, eyebrow, title, description, actions, align = "start", size = "section", ...props },
  ref,
) {
  const centered = align === "center"
  const section = size === "section"

  return (
    <div
      ref={ref}
      data-slot="section-heading"
      data-align={align}
      data-size={size}
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between sm:gap-8",
        className,
      )}
      {...props}
    >
      <div className={cn("flex min-w-0 flex-col gap-2", centered && "items-center")}>
        {eyebrow && (
          <span className="font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase">
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "font-heading font-extrabold tracking-tight text-balance text-foreground",
            section ? "text-h2" : "text-h3",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-muted-foreground text-pretty",
              section ? "text-lead" : "text-base",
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
