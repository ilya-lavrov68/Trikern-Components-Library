import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * CTA — призыв к действию в конце страницы.
 *
 * ── Чем отличается от Hero ───────────────────────────────────────────────
 *
 * Hero открывает и объясняет, CTA закрывает и просит. Поэтому у CTA нет
 * картинки: экран уже прокручен, человек знает продукт, ему нужно одно
 * действие и одна причина его сделать. Плашка, а не пустое поле: блок
 * должен читаться как отдельный объект, а не как ещё одна секция текста.
 *
 * ── Плашка ───────────────────────────────────────────────────────────────
 *
 * Акцентная — только намеренно. Один сильный блок на странице; если
 * поставить CTA на каждой секции, ни один не выделится. `tone="quiet"`
 * для спокойного варианта в конце длинной формы.
 */
interface CTAProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  /** Кнопки. Первая — главная. */
  actions?: React.ReactNode
  /** Подпись под кнопками: отмена, стоимость, что угодно мелкое. */
  note?: React.ReactNode
  tone?: "accent" | "quiet"
}

const CTA = React.forwardRef<HTMLElement, CTAProps>(function CTA(
  { className, title, description, actions, note, tone = "accent", children, ...props },
  ref,
) {
  const accent = tone === "accent"

  return (
    <section
      ref={ref}
      data-slot="cta"
      data-tone={tone}
      className={cn("w-full py-[var(--space-12)]", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div
          data-slot="cta-panel"
          className={cn(
            "flex flex-col items-center gap-5 rounded-[var(--radius-panel)] px-6 py-12 text-center sm:px-12",
            // Акцент: заливка герой-цветом, текст по primary-foreground.
            // Не градиент: градиент на большой плашке даёт полосы, а
            // ровная заливка держит контраст предсказуемым (проверяется
            // тестом на ≥ 4.5).
            accent ? "bg-primary text-primary-foreground" : "border border-border bg-card",
          )}
        >
          <h2
            data-slot="cta-title"
            className={cn(
              "font-heading text-h2 font-extrabold tracking-tight text-balance",
              accent ? "text-primary-foreground" : "text-foreground",
            )}
          >
            {title}
          </h2>

          {description && (
            <p
              data-slot="cta-description"
              className={cn(
                "max-w-xl text-lead",
                accent
                  ? // На акценте приглушённый текст не читается: смешиваем
                    // с основным цветом текста, а не берём muted-foreground,
                    // который рассчитан на фон страницы.
                    "text-[color-mix(in_oklab,var(--primary-foreground)_80%,transparent)]"
                  : "text-muted-foreground",
              )}
            >
              {description}
            </p>
          )}

          {actions && (
            <div data-slot="cta-actions" className="mt-1 flex flex-wrap items-center justify-center gap-3">
              {actions}
            </div>
          )}

          {note && (
            <p
              data-slot="cta-note"
              className={cn(
                "text-micro",
                accent
                  ? "text-[color-mix(in_oklab,var(--primary-foreground)_70%,transparent)]"
                  : "text-muted-foreground",
              )}
            >
              {note}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
})

export { CTA }
export type { CTAProps }
