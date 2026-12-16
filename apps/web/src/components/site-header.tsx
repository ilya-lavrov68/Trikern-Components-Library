import { lazy, Suspense, useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import {
  RiBarChartLine,
  RiBookOpenLine,
  RiGithubFill,
  RiLayoutGridLine,
  RiMoonLine,
  RiPaletteLine,
  RiSearchLine,
  RiStackLine,
  RiSunLine,
} from "@remixicon/react"
import { Button } from "@trikern/ui/components/button"
import { useTheme } from "@/components/theme-provider"

const SiteSearchDialog = lazy(() =>
  import("@/components/site-search-dialog").then((module) => ({
    default: module.SiteSearchDialog,
  }))
)

const navItems = [
  { label: "Документация", to: "/docs", icon: RiBookOpenLine },
  { label: "Компоненты", to: "/components", icon: RiStackLine },
  { label: "Blocks", to: "/blocks", icon: RiLayoutGridLine },
  { label: "Charts", to: "/charts", icon: RiBarChartLine },
  { label: "Темы", to: "/themes", icon: RiPaletteLine },
]

const base = import.meta.env.BASE_URL
const asset = (path: string) => `${base}${path.replace(/^\//, "")}`

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-sm transition-colors ${
      isActive
        ? "bg-muted text-foreground"
        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
    }`

  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="site-container flex h-16 items-center gap-5">
          <NavLink
            to="/"
            aria-label="Trikern UI — на главную"
            className="shrink-0"
          >
            <img
              src={asset("logos/WebsiteHeaderLogo.svg")}
              alt="Trikern UI"
              className="h-10 w-auto max-w-[154px] object-contain"
            />
          </NavLink>

          <nav
            aria-label="Основная навигация"
            className="hidden min-w-0 items-center gap-1 lg:flex"
          >
            {navItems.map(({ label, to, icon: Icon }) => (
              <NavLink key={to} to={to} className={navClass}>
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 min-w-9 items-center gap-2 rounded-md border bg-background px-2.5 text-sm text-muted-foreground shadow-xs transition-colors hover:bg-muted/70 hover:text-foreground sm:min-w-[196px] sm:justify-between"
              aria-label="Открыть поиск"
            >
              <span className="inline-flex items-center gap-2">
                <RiSearchLine aria-hidden="true" className="size-4" />
                <span className="hidden sm:inline">Поиск по документации…</span>
              </span>
              <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                ⌘ K
              </kbd>
            </button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={
                theme === "dark"
                  ? "Включить светлую тему"
                  : "Включить тёмную тему"
              }
              title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            >
              {theme === "dark" ? (
                <RiSunLine aria-hidden="true" />
              ) : (
                <RiMoonLine aria-hidden="true" />
              )}
            </Button>
            <a
              href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              aria-label="Репозиторий Trikern UI на GitHub"
            >
              <RiGithubFill aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
        <nav
          aria-label="Навигация на мобильных устройствах"
          className="site-container flex gap-1 overflow-x-auto pb-2 lg:hidden"
        >
          {navItems.map(({ label, to }) => (
            <NavLink key={to} to={to} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <SiteSearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
