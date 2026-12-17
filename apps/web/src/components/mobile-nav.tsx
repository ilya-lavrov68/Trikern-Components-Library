import { NavLink } from "react-router-dom"
import { RiSearchLine } from "@remixicon/react"
import { Button } from "@trikern/ui/components/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@trikern/ui/components/popover"

type NavigationItem = {
  label: string
  to: string
}

type MobileNavProps = {
  items: NavigationItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: () => void
}

export function MobileNav({
  items,
  open,
  onOpenChange,
  onSearch,
}: MobileNavProps) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            className="h-9 items-center justify-start gap-2.5 px-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 active:bg-transparent lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          />
        }
      >
        <span
          aria-hidden="true"
          className="relative flex h-8 w-4 items-center justify-center"
        >
          <span
            className={`absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100 ${open ? "top-[0.4rem] -rotate-45" : "top-1"}`}
          />
          <span
            className={`absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100 ${open ? "top-[0.4rem] rotate-45" : "top-2.5"}`}
          />
        </span>
        <span className="flex h-8 items-center text-sm font-medium">Меню</span>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        alignOffset={-16}
        sideOffset={14}
        className="h-[calc(100dvh-4.375rem)] w-screen max-w-none overflow-y-auto overscroll-contain rounded-none border-0 bg-background/90 p-0 shadow-none ring-0 backdrop-blur duration-100 sm:h-[calc(100dvh-4.875rem)] lg:hidden data-open:animate-none"
      >
        <div className="flex min-h-full flex-col gap-10 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium text-muted-foreground">
              Быстрый доступ
            </p>
            <button
              type="button"
              onClick={() => {
                onOpenChange(false)
                onSearch()
              }}
              className="flex h-11 items-center gap-3 rounded-md border bg-background px-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
            >
              <RiSearchLine aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">
                Поиск по документации…
              </span>
              <kbd className="shrink-0 rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                ⌘ K
              </kbd>
            </button>
          </div>
          <nav aria-label="Разделы сайта" className="flex flex-col gap-4">
            <p className="text-sm font-medium text-muted-foreground">Разделы</p>
            <div className="flex flex-col gap-3">
              {items.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => onOpenChange(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 text-2xl font-medium transition-colors ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </nav>
          <p className="mt-auto border-t pt-4 text-xs text-muted-foreground">
            Trikern UI · React-компоненты с открытым исходным кодом
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
