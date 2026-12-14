import * as React from "react"

import { cn } from "../../lib/utils"
import { AspectRatio } from "../ui/aspect-ratio"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardMedia, CardTitle } from "../ui/card"

/**
 * ProductCard — товар или объект в каталоге.
 *
 * ── Отличие от Card ──────────────────────────────────────────────────────
 *
 * Card — поверхность для произвольного контента. ProductCard — та же
 * поверхность, но с предсказуемым содержимым: картинка, название, цена,
 * статус. Поэтому она не рисует свою кромку и радиус, а берёт Card: в
 * каталоге рядом с карточкой товара может стоять обычная Card, и они
 * должны совпадать по геометрии, а не отличаться на пиксель.
 *
 * Что здесь решено, а не скопировано:
 *
 *   картинка       фиксированное соотношение 4:3 через AspectRatio: сетка
 *                  не прыгает, пока грузятся изображения разной высоты
 *   цена           крупно, старая — зачёркнута и приглушена, цифры
 *                  табличные, чтобы столбец цен читался
 *   статус         «Нет в наличии» / «Хит» — бейджем, а не цветом текста
 *   вся карточка   одна ссылка: клик по любому месту ведёт на товар,
 *                  вложенных ссылок внутри нет
 *
 * ── Доступность ──────────────────────────────────────────────────────────
 *
 * Когда вся карточка — ссылка, имя у неё должно быть осмысленным. Поэтому
 * ссылка получает aria-label из названия, а не становится «ссылкой без
 * текста», которую скринридер читает как URL.
 */
interface ProductCardProps extends Omit<React.ComponentProps<typeof Card>, "onClick" | "title"> {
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
  const interactive = Boolean(href || onSelect) && !soldOut

  const card = (
    <Card
      data-slot="product-card"
      className={cn(
        "group h-full gap-4 overflow-hidden p-0",
        "transition-[border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        interactive && "group-hover:border-[color-mix(in_oklab,var(--border)_55%,var(--foreground))] group-active:border-[color-mix(in_oklab,var(--border)_40%,var(--foreground))] group-active:duration-[var(--motion-instant)]",
        soldOut && "opacity-75",
        className,
      )}
    >
      {/* CardMedia убирает поля карточки: картинка идёт от края до края.
          Соотношение сторон держит высоту, object-cover — композицию:
          иначе вертикальная фотография сплющивается в блин. */}
      <CardMedia className="relative bg-muted">
        <AspectRatio ratio={4 / 3}>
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
        </AspectRatio>

        {badge && (
          <Badge
            data-slot="product-badge"
            variant={soldOut ? "secondary" : "default"}
            className="absolute left-3 top-3"
          >
            {badge}
          </Badge>
        )}
      </CardMedia>

      <CardHeader className="gap-1 px-4">
        <CardTitle className="font-ui text-base font-semibold">{title}</CardTitle>
        {description && <p className="line-clamp-2 text-micro text-muted-foreground">{description}</p>}
      </CardHeader>

      <CardFooter className="mt-auto items-baseline gap-2 px-4 pb-4">
        <span className="font-ui text-h3 font-semibold text-foreground tabular-nums">{price}</span>
        {oldPrice && (
          <span className="text-micro text-muted-foreground line-through tabular-nums">{oldPrice}</span>
        )}
      </CardFooter>
    </Card>
  )

  const shell = "block outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"

  // Вся карточка — одна цель: вложенные ссылки внутри карточки-ссылки
  // делают клик неоднозначным и ломают клавиатурную навигацию.
  if (href && !soldOut) {
    return (
      <div ref={ref} {...props}>
        <a href={href} aria-label={String(title)} className={cn(shell, "h-full")}>
          {card}
        </a>
      </div>
    )
  }

  if (onSelect && !soldOut) {
    return (
      <div ref={ref} {...props}>
        <button type="button" onClick={onSelect} className={cn(shell, "h-full w-full text-left")}>
          {card}
        </button>
      </div>
    )
  }

  return (
    <div ref={ref} {...props}>
      {card}
    </div>
  )
})

export { ProductCard }
export type { ProductCardProps }
