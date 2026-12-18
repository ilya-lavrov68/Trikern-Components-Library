import { lazy, Suspense, useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { RiGithubFill, RiMoonLine, RiSunLine } from "@remixicon/react"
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
const asset = (path: string) => `${base}${path.replace(/^\//, "")}`

function isNavItemActive(pathname: string, to: string) {
  return pathname === to || (to !== "/" && pathname.startsWith(`${to}/`))
}

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  return Boolean(
    target.closest("input, textarea, select, [contenteditable='true']")
  )
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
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
  )
}

function HeaderDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-4 shrink-0", className)}>
      <Separator orientation="vertical" className="h-full" />
    </div>
  )
}

export function SiteHeader() {
  const { pathname } = useLocation()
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

  const openSearch = () => {
    setMobileMenuOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header className="site-header-surface sticky top-0 z-50 w-full">
        <div className="site-container">
          <div className="flex h-14 items-center gap-4">
            {isMobileLayout && (
              <Suspense
                fallback={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="touch-manipulation items-center justify-start gap-2.5 p-0 lg:hidden"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Открыть меню"
                  >
                    <MenuGlyph open={mobileMenuOpen} />
                    <span className="flex h-8 items-center text-lg leading-none font-medium">
                      Меню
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
                <Button
                  key={to}
                  variant={
                    isNavItemActive(pathname, to) ? "secondary" : "ghost"
                  }
                  size="sm"
                  className="px-2.5"
                  render={<NavLink to={to} end={to === "/"} />}
                >
                  {label}
                </Button>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
              <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full justify-start rounded-lg md:w-48 lg:w-40 xl:w-64"
                  onClick={openSearch}
                  aria-label="Поиск по документации"
                >
                  <span className="hidden xl:inline-flex">
                    Поиск по документации…
                  </span>
                  <span className="inline-flex xl:hidden">Поиск…</span>
                </Button>
              </div>
              <HeaderDivider className="ml-2 hidden lg:flex" />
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
                <RiGithubFill aria-hidden="true" className="size-4" />
              </Button>
              <HeaderDivider />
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
