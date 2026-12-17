import { NavLink } from "react-router-dom"
import { Button } from "@trikern/ui/components/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@trikern/ui/components/popover"
import { cn } from "@trikern/ui/lib/utils"

type NavigationItem = {
  label: string
  to: string
}

type MobileNavProps = {
  items: NavigationItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
}

export function MobileNav({
  items,
  open,
  onOpenChange,
  className,
}: MobileNavProps) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "touch-manipulation items-center justify-start gap-2.5 p-0",
              className
            )}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          />
        }
      >
        <span className="relative flex h-8 w-4 items-center justify-center">
          <span className="relative size-4">
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100",
                open ? "top-[0.4rem] -rotate-45" : "top-1"
              )}
            />
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100",
                open ? "top-[0.4rem] rotate-45" : "top-2.5"
              )}
            />
          </span>
          <span className="sr-only">Переключить меню</span>
        </span>
        <span className="flex h-8 items-center text-lg leading-none font-medium">
          Меню
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        alignOffset={-16}
        sideOffset={14}
        className="no-scrollbar h-(--available-height) w-(--available-width) max-w-(--available-width) overflow-y-auto rounded-none border-none bg-background/90 p-0 shadow-none ring-0 backdrop-blur duration-100 lg:hidden data-open:animate-none"
      >
        <div className="flex flex-col gap-12 overflow-auto px-6 py-6">
          <div className="flex flex-col gap-4">
            <div className="text-sm font-medium text-muted-foreground">
              Меню
            </div>
            <nav aria-label="Разделы сайта" className="flex flex-col gap-3">
              {items.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => onOpenChange(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2 text-2xl font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
