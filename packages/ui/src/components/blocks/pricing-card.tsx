import * as React from "react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"

/**
 * PricingCard — тариф.
 *
 * ── Как устроен ──────────────────────────────────────────────────────────
 *
 * Это не самостоятельная поверхность, а «содержимое тарифа, положенное в
 * Card». Кромка, радиус, фон, отступы и растягивание по высоте ряда — уже
 * в Card; здесь только то, что относится именно к тарифу: цена, список
 * возможностей, кнопка. Поэтому карточка тарифа и обычная карточка на
 * одной странице не разъезжаются по радиусу и кромке — их рисует один и
 * тот же примитив.
 *
 * ── Равная высота ────────────────────────────────────────────────────────
 *
 * `h-full` у Card + `items-stretch` у PricingGrid: карточки в ряду одной
 * высоты, кнопки на одной линии. Выделенный тариф не делают крупнее —
 * он выделяется цветом кромки и бейджем, геометрия ряда не ломается.
 *
 * ── Цена ─────────────────────────────────────────────────────────────────
 *
 * Одна цифра крупно, период мелко рядом. «От 990 ₽/мес» — это уже про
 * условия, ему место в `priceNote`: главное число должно сравниваться
 * между тарифами взглядом.
 */
interface PricingFeature {
  label: React.ReactNode
  /** Нет в тарифе: строка остаётся, но приглушена и с минусом. */
  included?: boolean
}

interface PricingCardProps extends React.ComponentProps<typeof Card> {
  name: string
  /** Главная цифра. Строкой, а не числом: «Бесплатно» — тоже цена. */
  price: React.ReactNode
  /** Период или ритм оплаты: /мес, в год. */
  period?: string
  description?: React.ReactNode
  features?: PricingFeature[]
  /** Содержимое кнопки. */
  action?: React.ReactNode
  onAction?: () => void
  /** Тариф рекомендован: акцентная кромка, бейдж, primary-кнопка. */
  featured?: boolean
  /** Подпись у названия: «Популярный», «Для команд». */
  badge?: React.ReactNode
  /** Мелкий текст под ценой: «при оплате за год». */
  priceNote?: React.ReactNode
  /** Блок под кнопкой: гарантия, лимит, оговорка. */
  footnote?: React.ReactNode
}

const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(function PricingCard(
  {
    className,
    name,
    price,
    period,
    description,
    features,
    action = "Выбрать",
    onAction,
    featured = false,
    badge,
    priceNote,
    footnote,
    ...props
  },
  ref,
) {
  return (
    <Card
      ref={ref}
      data-slot="pricing-card"
      data-featured={featured || undefined}
      // border-primary, а не variant="featured": у featured кольцо ring-4,
      // и два выделенных тарифа рядом дают двойную линию между ними.
      className={cn("h-full", featured && "border-primary", className)}
      {...props}
    >
      <CardHeader>
        <CardTitle className="text-h3">{name}</CardTitle>
        <CardAction>
          {badge && (
            <Badge data-slot="pricing-badge" variant={featured ? "default" : "secondary"}>
              {badge}
            </Badge>
          )}
        </CardAction>
        {description && <CardDescription className="text-base">{description}</CardDescription>}
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="flex items-baseline gap-1.5">
            <span className="font-heading text-h1 font-extrabold tracking-tight text-foreground tabular-nums">
              {price}
            </span>
            {period && <span className="font-ui text-base text-muted-foreground">{period}</span>}
          </p>
          {priceNote && <p className="text-micro text-muted-foreground">{priceNote}</p>}
        </div>

        {features && features.length > 0 && (
          <ul data-slot="pricing-features" className="flex flex-col gap-2.5">
            {features.map((feature) => {
              const included = feature.included !== false
              return (
                <li
                  key={String(feature.label)}
                  className={cn(
                    "flex items-start gap-2.5 text-base",
                    included ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {/* Признак включённости — не только цвет: цвет теряется
                      при дальтонизме и на печати, форма — нет. */}
                  {/* Символ, а не цветная плашка: цвет теряется при
                      дальтонизме и на печати, форма — нет. Но кружок
                      вокруг галочки — декор, который ничего не сообщает;
                      знак сам по себе читается, поэтому оставлен только он. */}
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 w-4 shrink-0 text-nano font-bold",
                      included ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {included ? "✓" : "−"}
                  </span>
                  <span className={cn(!included && "line-through decoration-border")}>
                    {feature.label}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>

      <CardFooter className="mt-auto flex-col items-stretch gap-3">
        <Button
          variant={featured ? "default" : "outline"}
          className="w-full"
          onClick={onAction}
          aria-label={`${typeof action === "string" ? action : "Выбрать тариф"}: ${name}`}
        >
          {action}
        </Button>
        {/* Место под сноску резервируется всегда: иначе карточка с
            подписью ниже соседей и кнопки встают на разные линии. */}
        <p className="min-h-5 text-center text-micro text-muted-foreground">{footnote ?? "\u00a0"}</p>
      </CardFooter>
    </Card>
  )
})

/**
 * PricingGrid — ряд тарифов.
 *
 * Отдельный компонент, а не «просто оберните в grid»: именно он держит
 * равную высоту (items-stretch) и одинаковые промежутки. Собранный на
 * месте грид рано или поздно получит items-center, и карточки разъедутся.
 */
interface PricingGridProps extends React.ComponentProps<"div"> {
  columns?: 2 | 3 | 4
}

const GRID: Record<NonNullable<PricingGridProps["columns"]>, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
}

function PricingGrid({ className, columns = 3, ...props }: PricingGridProps) {
  return (
    <div
      data-slot="pricing-grid"
      className={cn("grid grid-cols-1 items-stretch gap-6", GRID[columns], className)}
      {...props}
    />
  )
}

export { PricingCard, PricingGrid }
export type { PricingCardProps, PricingGridProps, PricingFeature }
