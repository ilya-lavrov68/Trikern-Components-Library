import { lazy, Suspense, useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Github, Moon, Search, Sun } from "lucide-react"
import { Button } from "@trikern/ui/components/button"
import { Separator } from "@trikern/ui/components/separator"
import { cn } from "@trikern/ui/lib/utils"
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
const logoUrl = `${base}logos/WebsiteHeaderLogo.svg`

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
  )
}

function HeaderDivider({ className }: { className?: string }) {
  return (
    <Separator orientation="vertical" className={cn("mx-1 h-4", className)} />
  )
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()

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

  const openSearch = () => {
    setMobileMenuOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="site-container flex h-14 items-center gap-4">
          <Suspense
            fallback={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Открыть меню"
              >
                <span className="flex flex-col gap-1">
                  <span className="h-px w-4 bg-current" />
                  <span className="h-px w-4 bg-current" />
                </span>
              </Button>
            }
          >
            <MobileNav
              items={navItems}
              open={mobileMenuOpen}
              onOpenChange={setMobileMenuOpen}
              className="flex lg:hidden"
            />
          </Suspense>

          <Link
            to="/"
            aria-label="Trikern UI — на главную"
            className="flex shrink-0 items-center"
          >
            <img src={logoUrl} alt="Trikern UI" className="h-8 w-auto" />
          </Link>

          <nav
            aria-label="Основная навигация"
            className="hidden min-w-0 items-center gap-0 lg:flex"
          >
            {navItems.map(({ label, to }) => (
              <Button
                key={to}
                render={
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      cn("rounded-lg", isActive && "bg-muted text-foreground")
                    }
                  />
                }
                variant="ghost"
                size="sm"
                className="px-2.5"
              >
                {label}
              </Button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="hidden w-56 justify-between rounded-lg px-2.5 text-muted-foreground md:inline-flex"
              onClick={openSearch}
              aria-label="Поиск по документации"
            >
              <span className="inline-flex items-center gap-2">
                <Search aria-hidden="true" className="size-4" />
                Поиск по сайту…
              </span>
              <kbd className="pointer-events-none inline-flex h-5 items-center gap-1 rounded border bg-background px-1.5 font-sans text-[10px] font-medium text-muted-foreground">
                <span>⌘</span>K
              </kbd>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              onClick={openSearch}
              aria-label="Поиск по документации"
            >
              <Search aria-hidden="true" />
            </Button>

            <HeaderDivider className="ml-1 hidden lg:block" />
            <Button
              render={
                <a
                  href="https://github.com/ilya-lavrov68/trikern-ui"
                  target="_blank"
                  rel="noreferrer"
                />
              }
              variant="ghost"
              size="icon-sm"
              aria-label="Репозиторий Trikern UI на GitHub"
              title="GitHub"
            >
              <Github aria-hidden="true" className="size-4" />
            </Button>
            <HeaderDivider />
            <Button
              type="button"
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
                <Sun aria-hidden="true" />
              ) : (
                <Moon aria-hidden="true" />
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
