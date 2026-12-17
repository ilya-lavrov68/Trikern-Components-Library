import { lazy, Suspense, useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import {
  RiGithubFill,
  RiMenuLine,
  RiMoonLine,
  RiSearchLine,
  RiSunLine,
} from "@remixicon/react"
import { Button } from "@trikern/ui/components/button"
import { Separator } from "@trikern/ui/components/separator"
import { useTheme } from "@/components/theme-provider"

const MobileNav = lazy(() =>
  import("@/components/mobile-nav").then((module) => ({
    default: module.MobileNav,
  }))
)

const SiteSearchDialog = lazy(() =>
  import("@/components/site-search-dialog").then((module) => ({
    default: module.SiteSearchDialog,
  }))
)

const navItems = [
  { label: "Документация", to: "/docs" },
  { label: "Компоненты", to: "/components" },
  { label: "Blocks", to: "/blocks" },
  { label: "Charts", to: "/charts" },
  { label: "Темы", to: "/themes" },
]

const base = import.meta.env.BASE_URL
const asset = (path: string) => `${base}${path.replace(/^\//, "")}`

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  return Boolean(
    target.closest("input, textarea, select, [contenteditable='true']")
  )
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMobileLayout, setIsMobileLayout] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches
  )
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)")
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobileLayout(event.matches)
      if (!event.matches) setMobileMenuOpen(false)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return

      const key = event.key.toLowerCase()
      if (((event.metaKey || event.ctrlKey) && key === "k") || key === "/") {
        event.preventDefault()
        setMobileMenuOpen(false)
        setSearchOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", handleShortcut)
    return () => document.removeEventListener("keydown", handleShortcut)
  }, [])

  const search = () => {
    setMobileMenuOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="site-container flex h-14 items-center gap-4 sm:h-16">
          {isMobileLayout && (
            <Suspense
              fallback={
                <Button
                  variant="ghost"
                  className="h-9 items-center justify-start gap-2.5 px-0 hover:bg-transparent"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Открыть меню"
                >
                  <RiMenuLine aria-hidden="true" className="size-4" />
                  Меню
                </Button>
              }
            >
              <MobileNav
                items={navItems}
                open={mobileMenuOpen}
                onOpenChange={setMobileMenuOpen}
                onSearch={search}
              />
            </Suspense>
          )}

          <Link
            to="/"
            aria-label="Trikern UI — на главную"
            className="shrink-0"
          >
            <img
              src={asset("logos/WebsiteHeaderLogo.svg")}
              alt="Trikern UI"
              className="h-8 w-auto max-w-[118px] object-contain sm:h-10 sm:max-w-[154px]"
            />
          </Link>

          <nav
            aria-label="Основная навигация"
            className="hidden min-w-0 items-center gap-0 lg:flex"
          >
            {navItems.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `inline-flex h-9 shrink-0 items-center rounded-md px-2.5 text-sm transition-colors ${isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 md:flex-1 md:justify-end">
            <Button
              variant="outline"
              className="hidden h-9 w-full justify-start rounded-lg border-none bg-muted px-3 text-left text-sm font-normal text-muted-foreground shadow-none transition-colors hover:bg-muted/70 hover:text-foreground md:flex md:w-44 lg:w-56"
              onClick={search}
              aria-label="Поиск по документации"
            >
              <RiSearchLine aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">Поиск...</span>
              <kbd className="ml-auto shrink-0 rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘ K
              </kbd>
            </Button>
            <Separator
              orientation="vertical"
              className="ml-1 hidden h-4 lg:block"
            />
            <a
              href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              aria-label="Репозиторий Trikern UI на GitHub"
              title="GitHub"
            >
              <RiGithubFill aria-hidden="true" className="size-4" />
            </a>
            <Separator orientation="vertical" className="h-4" />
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
          </div>
        </div>
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <SiteSearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
