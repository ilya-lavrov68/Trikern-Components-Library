import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * LogoCloud — полоса логотипов клиентов.
 *
 * ── Что решает ───────────────────────────────────────────────────────────
 *
 * У логотипов нет общей геометрии: один широкий, другой квадратный, третий
 * с текстом под знаком. Если ставить их как есть, полоса выглядит рваной,
 * а разный размер читается как «этот клиент важнее». Поэтому логотипы
 * приводятся к одной высоте, а не к одному размеру.
 *
 * Логотипы приглушены и цвет не берут: они не соревнуются с заголовком.
 * Наведение поднимает до полной непрозрачности — так видно, что это
 * ссылки, а не декорация.
 *
 * ── Почему `items`, а не `children` ──────────────────────────────────────
 *
 * Одинаковые слоты получают одинаковое выравнивание. Разные узлы в
 * children пришлось бы выравнивать на месте, и на каждой странице полоса
 * выглядела бы по-своему.
 */
interface LogoItem {
  name: string
  src?: string
  href?: string
  /** Логотип-знак без текста: рендерится как есть, без подписи снизу. */
  mark?: React.ReactNode
}

interface LogoCloudProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Подпись над полосой. */
  label?: React.ReactNode
  items: LogoItem[]
  /** Колонок на широком экране. На узком всегда 2–3, иначе логотипы мельчают. */
  columns?: 3 | 4 | 5 | 6
}

const COLS: Record<NonNullable<LogoCloudProps["columns"]>, string> = {
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
  6: "grid-cols-3 sm:grid-cols-4 md:grid-cols-6",
}

const LogoCloud = React.forwardRef<HTMLDivElement, LogoCloudProps>(function LogoCloud(
  { className, label, items, columns = 5, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="logo-cloud"
      className={cn("flex w-full flex-col items-center gap-8", className)}
      {...props}
    >
      {label && (
        <p
          data-slot="logo-cloud-label"
          className="font-ui text-base text-muted-foreground"
        >
          {label}
        </p>
      )}

      <ul className={cn("grid w-full items-center gap-x-8 gap-y-8", COLS[columns])}>
        {items.map((item) => {
          const content = (
            <span className="flex h-10 items-center justify-center">
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.name}
                  // Высота одна для всех, ширина свободна: широкий логотип
                  // не сплющивается в квадрат.
                  className="h-7 w-auto max-w-[8rem] object-contain"
                  loading="lazy"
                />
              ) : (
                <span className="font-heading text-h3 font-bold tracking-tight text-foreground">
                  {item.mark ?? item.name}
                </span>
              )}
            </span>
          )

          return (
            <li key={item.name} className="flex justify-center">
              {item.href ? (
                // Ссылка — сама плашка: цель нажатия 40px по высоте, а не
                // строка текста, в которую трудно попасть пальцем.
                <a
                  href={item.href}
                  aria-label={item.name}
                  className={cn(
                    "rounded-[var(--radius-control)] px-2 text-muted-foreground",
                    "transition-[opacity,color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                    "opacity-60 hover:opacity-100 hover:text-foreground active:text-foreground active:opacity-80",
                    "outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                  )}
                >
                  {content}
                </a>
              ) : (
                <span className="opacity-60">{content}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
})

export { LogoCloud }
export type { LogoCloudProps, LogoItem }
