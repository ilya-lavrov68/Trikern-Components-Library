import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Navbar — шапка страницы.
 *
 * Материал — тот же, что у шапки X: стекло, а не «фон с прозрачностью».
 * Кромка снизу — 2px приглушённого серого, потому что тонкая линия на
 * размытом фоне читается как рамка, а не как край стекла.
 *
 * ── Почему sticky, а не fixed ────────────────────────────────────────────
 *
 * fixed вынимает шапку из потока, и первый блок страницы уезжает под неё:
 * приходится компенсировать отступом, который потом забывают обновить при
 * смене высоты шапки. sticky остаётся в потоке и не ломает первый экран.
 *
 * ── Что можно менять, не ломая соседей ───────────────────────────────────
 *
 * left / right / center — слоты, а не наборы пропсов под логотип и ссылки.
 * Блок не знает, что такое «логотип»: он держит три зоны и раскладывает их.
 * Меняешь пункты меню — не трогаешь разметку; убираешь центр — правая зона
 * прижимается к краю.
 */
interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /** Слева: логотип и название. */
  left?: React.ReactNode
  /** По центру: навигация. На узком экране скрывается — для неё есть sheet. */
  center?: React.ReactNode
  /** Справа: действия, вход, тема. */
  right?: React.ReactNode
  /** Пункты для мобильного меню: рендерятся в раскрывающейся панели. */
  items?: Array<{ label: string; href: string; current?: boolean }>
  /** Прилипает к верху. Выключить — если шапка нужна только в потоке. */
  sticky?: boolean
  /**
   * Прозрачная поверх содержимого (герой с градиентом). Без стекла:
   * на градиенте размытие не читается, а кромка спорит с композицией.
   */
  transparent?: boolean
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(function Navbar(
  { className, left, center, right, items, sticky = true, transparent = false, ...props },
  ref,
) {
  const [open, setOpen] = React.useState(false)
  const panelId = React.useId()

  return (
    <header
      ref={ref}
      data-slot="navbar"
      className={cn(
        "z-40 w-full",
        sticky && "sticky top-0",
        transparent ? "bg-transparent" : "surface-glass-bar",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
        <div data-slot="navbar-left" className="flex min-w-0 items-center gap-2.5">
          {left}
        </div>

        {center && (
          <nav
            data-slot="navbar-center"
            aria-label="Основная навигация"
            className="hidden items-center gap-1 md:flex"
          >
            {center}
          </nav>
        )}

        <div data-slot="navbar-right" className="ml-auto flex items-center gap-2">
          {right}
          {items && items.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              className={cn(
                "grid size-9 cursor-pointer place-items-center rounded-[var(--radius-control)]",
                "border border-border text-foreground md:hidden",
                "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                "hover:bg-[color-mix(in_oklab,var(--muted)_70%,transparent)]",
                "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45",
              )}
            >
              {/* Две полоски вместо иконки: 12px ширины, поворот на 45°
                  превращает их в крестик без подмены SVG. */}
              <span aria-hidden className="relative block h-3 w-3.5">
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-full rounded-full bg-current",
                    "transition-transform duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                    open ? "top-1.5 rotate-45" : "top-0.5",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-full rounded-full bg-current",
                    "transition-transform duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                    open ? "top-1.5 -rotate-45" : "top-2.5",
                  )}
                />
              </span>
            </button>
          )}
        </div>
      </div>

      {items && items.length > 0 && (
        <div
          id={panelId}
          data-slot="navbar-panel"
          hidden={!open}
          className="border-t border-border px-5 pb-4 pt-2 md:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center rounded-[var(--radius-control)] px-3",
                  "font-ui text-base font-medium",
                  "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                  "hover:bg-[color-mix(in_oklab,var(--muted)_70%,transparent)]",
                  "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45",
                  item.current ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
})

/**
 * NavLink — пункт навигации в шапке.
 *
 * Текущая страница отмечается aria-current, а не классом: скринридер
 * должен знать, где он, а не только глаз. Подчёркивание — на текущем
 * пункте, а не на наведении: наведение уже показывает сама поверхность.
 */
interface NavLinkProps extends React.ComponentProps<"a"> {
  current?: boolean
}

function NavLink({ className, current, ...props }: NavLinkProps) {
  return (
    <a
      data-slot="nav-link"
      aria-current={current ? "page" : undefined}
      className={cn(
        "relative inline-flex h-9 items-center rounded-[var(--radius-control)] px-3",
        "font-ui text-base font-medium",
        "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45",
        current
          ? "text-foreground after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary"
          : "text-muted-foreground hover:text-foreground hover:bg-[color-mix(in_oklab,var(--muted)_60%,transparent)]",
        className,
      )}
      {...props}
    />
  )
}

export { Navbar, NavLink }
export type { NavbarProps, NavLinkProps }
