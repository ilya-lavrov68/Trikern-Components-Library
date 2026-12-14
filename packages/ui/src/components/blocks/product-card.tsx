import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * ProductCard — товар или объект в каталоге.
 *
 * ── Отличие от Card ──────────────────────────────────────────────────────
 *
 * Card — поверхность для произвольного контента. ProductCard — карточка,
 * у которой всё содержимое предсказуемо: картинка, название, цена, статус.
 * Поэтому она берёт на себя то, что иначе повторяют в каждом каталоге:
 *
 *   картинка       фиксированное соотношение сторон (4:3): сетка не
 *                  прыгает, пока грузятся изображения разной высоты
 *   цена           крупно, старая цена — зачёркнута и приглушена
 *   статус         «Нет в наличии» / «Хит» — бейджем, а не цветом текста
 *   вся карточка   одна ссылка: клик по любому месту ведёт на товар,
 *                  а вложенные ссылки внутри не нужны
 *
 * ── Доступность ──────────────────────────────────────────────────────────
 *
 * Когда вся карточка — ссылка, имя у неё должно быть осмысленным. Поэтому
 * ссылка получает aria-label из названия, а не становится «ссылкой без
 * текста», которую скринридер читает как URL.
 */
interface ProductCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick" | "title"> {
  title: React.ReactNode
  price: React.ReactNode
  /** Старая цена: показывается зачёркнутой. */
  oldPrice?: React.ReactNode
  image?: string
  imageAlt?: string
  /** Короткое описание под названием. */
  description?: React.ReactNode
  /** Ссылка на товар. Вся карточка кликабельна. */
  href?: string
  onSelect?: () => void
  /** Статус: «Хит», «Нет в наличии». */
  badge?: React.ReactNode
  /** Товар недоступен: карточка приглушена, нажатие не срабатывает. */
  soldOut?: boolean
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(function ProductCard(
  {
    className,
    title,
    price,
    oldPrice,
    image,
    imageAlt,
    description,
    href,
    onSelect,
    badge,
    soldOut = false,
    ...props
  },
  ref,
) {
  const interactive = Boolean(href || onSelect)

  const inner = (
    <>
      {/* Соотношение сторон держит сетку. object-cover обрезает по центру:
          иначе вертикальная фотография сплющивается в блин. */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? ""}
            className={cn(
              "size-full object-cover",
              "transition-[scale] duration-[var(--motion-base)] ease-[var(--ease-brand)]",
              interactive && "group-hover:scale-[1.02]",
              soldOut && "opacity-50 grayscale",
            )}
            loading="lazy"
          />
        ) : (
          <div className="grid size-full place-items-center text-micro text-muted-foreground">
            {imageAlt ?? "Нет изображения"}
          </div>
        )}

        {badge && (
          <span
            data-slot="product-badge"
            className={cn(
              "absolute left-3 top-3 inline-flex items-center rounded-[var(--radius-pill)] px-2.5 py-0.5",
              "font-ui text-micro font-medium",
              soldOut ? "bg-muted text-muted-foreground" : "bg-card text-foreground",
              "border border-border",
            )}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-ui text-base font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="line-clamp-2 text-micro text-muted-foreground">{description}</p>
        )}

        <p className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="font-ui text-h3 font-semibold text-foreground tabular-nums">{price}</span>
          {oldPrice && (
            <span className="text-micro text-muted-foreground line-through tabular-nums">{oldPrice}</span>
          )}
        </p>
      </div>
    </>
  )

  const shell = cn(
    "group flex flex-col overflow-hidden rounded-[var(--radius-item)] border border-border bg-card",
    "transition-[border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    interactive && !soldOut && "cursor-pointer hover:border-[color-mix(in_oklab,var(--border)_55%,var(--foreground))]",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45",
    soldOut && "opacity-75",
    className,
  )

  // Вся карточка — одна ссылка: вложенные ссылки внутри карточки-ссылки
  // делают цель клика неоднозначной и ломают клавиатурную навигацию.
  if (href && !soldOut) {
    return (
      <div ref={ref} data-slot="product-card" {...props}>
        <a href={href} aria-label={`${title}`} className={cn(shell, "h-full")}>
          {inner}
        </a>
      </div>
    )
  }

  if (onSelect && !soldOut) {
    return (
      <div ref={ref} data-slot="product-card" {...props}>
        <button type="button" onClick={onSelect} className={cn(shell, "h-full text-left")}>
          {inner}
        </button>
      </div>
    )
  }

  return (
    <div ref={ref} data-slot="product-card" className={shell} {...props}>
      {inner}
    </div>
  )
})

export { ProductCard }
export type { ProductCardProps }
