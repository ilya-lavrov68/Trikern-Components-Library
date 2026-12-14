import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Section — каркас страницы. Первый блок библиотеки и единственный,
 * от которого зависят отступы всех остальных.
 *
 * ── Зачем отдельный блок под это ──────────────────────────────────────────
 *
 * Блоки собираются стопкой: Hero → LogoCloud → Cards → CTA → Footer.
 * Если каждый задаёт свои поля сам, на стыке двух блоков получается
 * 48 + 64 = 112px, а у следующей пары — 80. Ритм страницы начинает
 * зависеть от того, какие блоки случайно оказались рядом, и правка одного
 * роняет соседей. Поэтому вертикальный ритм держит Section, а блоки
 * внутри отвечают только за своё внутреннее пространство.
 *
 * ── Padding, а не margin ─────────────────────────────────────────────────
 *
 * У вертикальных margin соседей поля схлопываются: два блока по 48px дают
 * на стыке 48, а не 96. Предсказать итог можно, только зная, что стоит
 * рядом. Padding складывается честно и не зависит от соседей.
 *
 * ── Шкала ────────────────────────────────────────────────────────────────
 *
 * Отступы берутся из --space-*, а не из произвольных чисел: шаг 4px,
 * и страница не набирает «почти сорок восемь».
 *
 *   compact   32px   плотные экраны: настройки, дашборды
 *   normal    48px   по умолчанию
 *   spacious  64px   посадочные, где воздух — часть композиции
 */

const SPACING = {
  none: "py-0",
  compact: "py-[var(--space-8)]",
  normal: "py-[var(--space-12)]",
  spacious: "py-[var(--space-16)]",
} as const

/** Тон поверхности — разделитель секций, а не украшение. */
const SURFACE = {
  transparent: "",
  quiet: "bg-[color-mix(in_oklab,var(--muted)_45%,var(--background))]",
  card: "bg-card",
} as const

/**
 * Ширина полотна. Роль, а не число: «уже для текста», «весь экран».
 *   narrow   768px  длинный текст и формы, где важна длина строки
 *   default 1024px  обычный контент: карточки, сетки, таблицы
 *   wide    1280px  плотные сетки из четырёх и больше колонок
 *   full      нет   блок сам управляет шириной
 */
const CONTAINER = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-none",
} as const

interface SectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Надзаголовок: короткая рубрика над основным текстом. */
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  /** Подзаголовок под заголовком. */
  description?: React.ReactNode
  /** Кнопки: справа от заголовка на широком экране, под ним на узком. */
  actions?: React.ReactNode
  spacing?: keyof typeof SPACING
  surface?: keyof typeof SURFACE
  container?: keyof typeof CONTAINER
  /** Выравнивание шапки: слева — обычная секция, по центру — герой. */
  align?: "start" | "center"
  /** Шапка сверху или слева от содержимого. */
  layout?: "stack" | "aside"
}

const Section = React.forwardRef<HTMLElement, SectionProps>(function Section(
  {
    className,
    spacing = "normal",
    surface = "transparent",
    eyebrow,
    title,
    description,
    actions,
    container = "default",
    align = "start",
    layout = "stack",
    children,
    ...props
  },
  ref,
) {
  const centered = align === "center" && layout === "stack"

  const header = (
    <header
      data-slot="section-header"
      className={cn(
        "flex gap-x-8 gap-y-4",
        // aside: шапка — левая колонка на широком экране, строка сверху
        // на узком. Так читается длинная секция, где описание объясняет
        // то, что справа, а не предваряет его.
        layout === "aside"
          ? "flex-col lg:w-80 lg:shrink-0"
          : centered
            ? "flex-col items-center text-center"
            : "flex-col sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cn("flex flex-col gap-2", layout === "stack" && "min-w-0")}>
        {eyebrow && (
          <span
            data-slot="section-eyebrow"
            className="font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase"
          >
            {eyebrow}
          </span>
        )}
        {title && (
          <h2
            data-slot="section-title"
            className="font-heading text-h2 font-extrabold tracking-tight text-balance text-foreground"
          >
            {title}
          </h2>
        )}
        {description && (
          <p
            data-slot="section-description"
            className={cn("text-lead text-muted-foreground", layout === "stack" && "max-w-2xl")}
          >
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div
          data-slot="section-actions"
          className={cn(
            "flex flex-wrap items-center gap-3",
            layout === "stack" && !centered && "sm:shrink-0",
          )}
        >
          {actions}
        </div>
      )}
    </header>
  )

  const hasHeader = Boolean(eyebrow || title || description || actions)

  return (
    <section
      ref={ref}
      data-slot="section"
      data-spacing={spacing}
      className={cn(SPACING[spacing], SURFACE[surface], "w-full", className)}
      {...props}
    >
      {/* Горизонтальные поля в px, а не в процентах: на телефоне контент
          не прилипает к краю, на мониторе ширина держится полотном. */}
      <div className={cn("mx-auto w-full px-5 sm:px-8", CONTAINER[container])}>
        {layout === "aside" ? (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {hasHeader && header}
            <div className="flex min-w-0 flex-1 flex-col gap-6">{children}</div>
          </div>
        ) : (
          <>
            {hasHeader && <div className={cn(children && "pb-8")}>{header}</div>}
            {children && <div className="flex flex-col gap-6">{children}</div>}
          </>
        )}
      </div>
    </section>
  )
})

export { Section, SPACING as sectionSpacing, SURFACE as sectionSurface, CONTAINER as sectionContainer }
export type { SectionProps }
