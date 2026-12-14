import * as React from "react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"

/**
 * Hero — первый экран.
 *
 * ── Что держит hero, кроме заголовка ─────────────────────────────────────
 *
 * Одна мысль и одно действие. Второй CTA — только если он действительно
 * второй по важности, а не «на всякий случай»: две равные кнопки делят
 * внимание пополам, и hero перестаёт вести куда-либо.
 *
 * ── Слоты, а не пропсы под каждый элемент ────────────────────────────────
 *
 * title / description / actions / media — готовые узлы. Блок не решает, что
 * такое кнопка: он держит ритм и раскладку, а вызывающий кладёт в слоты
 * Button и Badge из этой же библиотеки. Так hero подчиняется тем же
 * правилам кромки и радиуса, что и остальная страница, и не отращивает
 * собственную мини-систему из span'ов.
 *
 * ── media ────────────────────────────────────────────────────────────────
 *
 * Картинка или скриншот справа. На узком экране уходит под текст, а не
 * сжимается в треть ширины: сжатый скриншот нечитаем. `media` принимает
 * готовый узел, чтобы блок не решал за вас, картинка это или видео.
 */
interface HeroProps extends Omit<React.ComponentProps<"section">, "title"> {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  /** Вводный абзац. Одна-две строки: больше — это уже статья. */
  description?: React.ReactNode
  /** Кнопки. Первая — главная. */
  actions?: React.ReactNode
  /** Картинка или скриншот справа. */
  media?: React.ReactNode
  /** Справа от текста или под ним во всю ширину. */
  layout?: "split" | "centered"
  /** Подпись под кнопками: мелкий текст доверия (оплата, отмена, лимиты). */
  note?: React.ReactNode
}

const Hero = React.forwardRef<HTMLElement, HeroProps>(function Hero(
  { className, eyebrow, title, description, actions, media, note, layout = "centered", children, ...props },
  ref,
) {
  const centered = layout === "centered"

  const copy = (
    <div
      data-slot="hero-copy"
      className={cn("flex flex-col gap-5", centered ? "items-center text-center" : "items-start")}
    >
      {eyebrow && (
        <Badge data-slot="hero-eyebrow" variant="outline" className="gap-2 bg-card py-1">
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </Badge>
      )}

      <h1
        data-slot="hero-title"
        className={cn(
          "font-heading text-h1 font-extrabold tracking-tight text-balance text-foreground",
          "md:text-display",
          centered && "max-w-3xl",
        )}
      >
        {title}
      </h1>

      {description && (
        <p
          data-slot="hero-description"
          className={cn("text-lead text-muted-foreground text-pretty", centered && "max-w-2xl")}
        >
          {description}
        </p>
      )}

      {actions && (
        <div data-slot="hero-actions" className="mt-1 flex flex-wrap items-center justify-center gap-3">
          {actions}
        </div>
      )}

      {note && (
        <p data-slot="hero-note" className="text-micro text-muted-foreground">
          {note}
        </p>
      )}
    </div>
  )

  const mediaSlot = media && (
    <div
      data-slot="hero-media"
      className={cn(
        "overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card",
        centered && "w-full",
      )}
    >
      {media}
    </div>
  )

  return (
    <section
      ref={ref}
      data-slot="hero"
      data-layout={layout}
      className={cn("w-full py-[var(--space-16)] md:py-20", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {layout === "split" ? (
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            {copy}
            {mediaSlot}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-12">
            {copy}
            {mediaSlot}
          </div>
        )}
        {children}
      </div>
    </section>
  )
})

export { Hero }
export type { HeroProps }
