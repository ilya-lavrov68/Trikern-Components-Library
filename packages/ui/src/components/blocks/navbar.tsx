import * as React from "react"
import { Menu } from "lucide-react"

import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"

/**
 * Navbar — шапка страницы.
 *
 * Материал — тот же, что у шапки X: стекло, а не «фон с прозрачностью».
 * Кромка — 1px приглушённого серого: невидимость края задаётся цветом, а
 * не толщиной линии. Утолщение кромки читается как рамка.
 *
 * ── Почему sticky, а не fixed ────────────────────────────────────────────
 *
 * fixed вынимает шапку из потока, и первый блок страницы уезжает под неё:
 * приходится компенсировать отступом, который потом забывают обновить при
 * смене высоты шапки. sticky остаётся в потоке и не ломает первый экран.
 *
 * ── Что можно менять, не ломая соседей ───────────────────────────────────
 *
 * left / center / right — слоты, а не наборы пропсов под логотип и ссылки.
 * Блок не знает, что такое «логотип»: он держит три зоны и раскладывает их.
 * Меняешь пункты меню — не трогаешь разметку; убираешь центр — правая зона
 * прижимается к краю.
 *
 * ── Мобильное меню ───────────────────────────────────────────────────────
 *
 * Это Sheet, а не раскрывающийся div: панель выезжает поверх страницы,
 * ловит фокус, закрывается по Escape и возвращает фокус на кнопку. Раньше
 * меню было <div> внутри шапки — оно толкало контент вниз и не удерживало
 * фокус, то есть вело себя не как оверлей, которым является.
 */
interface NavbarItem {
  label: string
  href: string
  current?: boolean
}

interface NavbarProps extends React.ComponentProps<"header"> {
  /** Слева: логотип и название. */
  left?: React.ReactNode
  /** По центру: навигация. На узком экране скрывается — для неё есть sheet. */
  center?: React.ReactNode
  /** Справа: действия, вход, тема. */
  right?: React.ReactNode
  /** Пункты для мобильного меню. */
  items?: NavbarItem[]
  /** Прилипает к верху. Выключить — если шапка нужна только в потоке. */
  sticky?: boolean
  /**
   * Прозрачная поверх содержимого (герой с градиентом). Без стекла:
   * на градиенте размытие не читается, а кромка спорит с композицией.
   */
  transparent?: boolean
  /** Заголовок мобильной панели. По умолчанию — скрыт от глаз, но не от скринридера. */
  menuLabel?: string
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(function Navbar(
  {
    className,
    left,
    center,
    right,
    items,
    sticky = true,
    transparent = false,
    menuLabel = "Меню",
    ...props
  },
  ref,
) {
  const hasMenu = Boolean(items && items.length > 0)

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
          {hasMenu && (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="size-9 md:hidden" aria-label="Открыть меню">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" size="compact">
                <SheetHeader>
                  <SheetTitle>{menuLabel}</SheetTitle>
                </SheetHeader>
                <SheetBody>
                  <nav aria-label="Мобильная навигация" className="flex flex-col">
                    {items!.map((item, index) => (
                      <React.Fragment key={item.href}>
                        {index > 0 && <Separator />}
                        <a
                          href={item.href}
                          aria-current={item.current ? "page" : undefined}
                          className={cn(
                            "flex h-11 items-center rounded-[var(--radius-control)] px-3",
                            "font-ui text-base font-medium",
                            "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                            "hover:bg-muted active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:duration-[var(--motion-instant)]",
                            "outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                            item.current ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {item.label}
                        </a>
                      </React.Fragment>
                    ))}
                  </nav>
                </SheetBody>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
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
        "outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        current
          ? "text-foreground after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:text-foreground active:duration-[var(--motion-instant)]",
        className,
      )}
      {...props}
    />
  )
}

export { Navbar, NavLink }
export type { NavbarProps, NavbarItem, NavLinkProps }
