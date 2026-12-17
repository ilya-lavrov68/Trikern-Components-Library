import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { NavLink } from "react-router-dom"
import {
  RiBarChartLine,
  RiBookOpenLine,
  RiCloseLine,
  RiGithubFill,
  RiLayoutGridLine,
  RiMenuLine,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setMobileMenuOpen(false)
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [mobileMenuOpen])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-sm transition-colors ${
      isActive
        ? "bg-muted text-foreground"
        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
    }`

  const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors ${
      isActive
        ? "bg-muted font-medium text-foreground"
        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
    }`

  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="site-container flex h-14 items-center gap-2 sm:h-16 sm:gap-5">
          <NavLink
            to="/"
            aria-label="Trikern UI — на главную"
            className="shrink-0"
          >
            <img
              src={asset("logos/WebsiteHeaderLogo.svg")}
              alt="Trikern UI"
              className="h-8 w-auto max-w-[118px] object-contain sm:h-10 sm:max-w-[154px]"
            />
          </NavLink>

          <nav
            aria-label="Основная навигация"
            className="hidden min-w-0 items-center gap-1 xl:flex"
          >
            {navItems.map(({ label, to, icon: Icon }) => (
              <NavLink key={to} to={to} className={navClass}>
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                setSearchOpen(true)
              }}
              className="inline-flex size-9 items-center justify-center gap-2 rounded-md border bg-background px-2.5 text-sm text-muted-foreground shadow-xs transition-colors hover:bg-muted/70 hover:text-foreground sm:min-w-[196px] sm:justify-between"
              aria-label="Открыть поиск"
            >
              <span className="inline-flex items-center gap-2">
                <RiSearchLine aria-hidden="true" className="size-4 shrink-0" />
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
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon-sm"
              className="xl:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-navigation"
            >
              {mobileMenuOpen ? (
                <RiCloseLine aria-hidden="true" />
              ) : (
                <RiMenuLine aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        <nav
          id="mobile-primary-navigation"
          aria-label="Навигация"
          hidden={!mobileMenuOpen}
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b bg-background shadow-sm sm:max-h-[calc(100dvh-4rem)] xl:hidden"
        >
          <div className="site-container grid gap-1 py-3">
            {navItems.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={mobileNavClass}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Закрыть меню"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-x-0 top-14 z-30 cursor-default bg-background/70 backdrop-blur-[2px] sm:top-16 xl:hidden"
          style={{ bottom: 0 }}
        />
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SiteSearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
