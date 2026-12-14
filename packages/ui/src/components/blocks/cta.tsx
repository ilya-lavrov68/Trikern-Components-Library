import * as React from "react"

import { cn } from "../../lib/utils"
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card"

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
        {/* h2 внутри Card, а не h2 + своя плашка: кромку, радиус и фон
            даёт Card, как и везде на странице. accent — это data-атрибут,
            а не второй набор классов поверхности. */}
        <Card
          data-slot="cta-panel"
          data-tone={tone}
          className={cn(
            "items-center gap-5 text-center",
            accent && "border-primary bg-primary text-primary-foreground",
          )}
        >
          <CardHeader className="items-center gap-2 px-6 pt-12">
            {/* Не CardTitle: он рендерит h3, а CTA — секция страницы и
                вправе ставить h2. Кегль и трекинг берём те же. */}
            <h2
              data-slot="cta-title"
              className="font-heading text-h2 leading-tight font-semibold tracking-tight text-balance"
            >
              {title}
            </h2>
            {description && (
              <CardDescription
                data-slot="cta-description"
                className={cn(
                  "max-w-xl text-lead",
                  accent
                    ? // На акценте muted-foreground рассчитан на фон страницы
                      // и не читается: смешиваем с цветом текста на акценте.
                      "text-[color-mix(in_oklab,var(--primary-foreground)_80%,transparent)]"
                    : "text-muted-foreground",
                )}
              >
                {description}
              </CardDescription>
            )}
          </CardHeader>

          <CardContent className="flex flex-col items-center gap-3 px-6 pb-12">
            {actions && (
              <div data-slot="cta-actions" className="flex flex-wrap items-center justify-center gap-3">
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
          </CardContent>
        </Card>
        {children}
      </div>
    </section>
  )
})

export { CTA }
export type { CTAProps }
