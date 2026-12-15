import * as React from "react"
import {
  Badge,
  BrandMark,
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  Toaster,
  cn,
} from "@trikern/ui"
import {
  CloseIcon,
  MagnifierIcon,
  MenuDotsIcon,
  MoonIcon,
  SunIcon,
} from "@solar-icons/react/linear"

import Home from "./pages/Home"
import BrandPage from "./pages/BrandPage"
import ButtonsPage from "./pages/ButtonsPage"
import FormsPage from "./pages/FormsPage"
import DataPage from "./pages/DataPage"
import OverlaysPage from "./pages/OverlaysPage"
import FeedbackPage from "./pages/FeedbackPage"
import TokensPage from "./pages/TokensPage"
import TypographyPage from "./pages/TypographyPage"
import NavigationPage from "./pages/NavigationPage"
import LayoutPage from "./pages/LayoutPage"
import AdvancedPage from "./pages/AdvancedPage"
import AIPage from "./pages/AIPage"
import ShowcasePage from "./pages/ShowcasePage"

import { NAV, NAV_SECTIONS, type PageId } from "./lib/nav"
import { PageIcon } from "./lib/nav-icons"
import { navigate, useHashRoute } from "./lib/ui"

const PAGES: Record<PageId, React.ComponentType> = {
  home: Home,
  brand: BrandPage,
  buttons: ButtonsPage,
  forms: FormsPage,
  data: DataPage,
  overlays: OverlaysPage,
  feedback: FeedbackPage,
  tokens: TokensPage,
  typography: TypographyPage,
  navigation: NavigationPage,
  layout: LayoutPage,
  advanced: AdvancedPage,
  ai: AIPage,
  showcase: ShowcasePage,
}

const NAV_BY_ID = Object.fromEntries(NAV.map((item) => [item.id, item])) as Record<PageId, (typeof NAV)[number]>

const MOBILE_TABS = [
  { id: "home", label: "Обзор" },
  { id: "buttons", label: "Кнопки" },
  { id: "forms", label: "Формы" },
  { id: "tokens", label: "Токены" },
  { id: "all", label: "Все" },
] as const

const DESKTOP_LINKS = [
  { id: "home", label: "Главная" },
  { id: "buttons", label: "Компоненты" },
  { id: "showcase", label: "Блоки" },
  { id: "tokens", label: "Токены" },
  { id: "typography", label: "Типографика" },
  { id: "ai", label: "AI" },
] as const satisfies ReadonlyArray<{ id: PageId; label: string }>

function useTheme() {
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false,
  )
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem("trikern-theme", dark ? "dark" : "light")
    } catch {
      /* приватный режим — не критично */
    }
  }, [dark])
  return [dark, setDark] as const
}

export default function App() {
  const route = useHashRoute()
  const [dark, setDark] = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [sectionsOpen, setSectionsOpen] = React.useState(false)

  const pageId = (NAV.some((item) => item.id === route) ? route : "home") as PageId
  const Page = PAGES[pageId]

  React.useEffect(() => {
    if (!NAV.some((item) => item.id === route)) navigate("home")
  }, [route])

  React.useEffect(() => setSectionsOpen(false), [pageId])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      event.preventDefault()
      setSearchOpen(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const openPage = (id: PageId) => {
    navigate(id)
    setSearchOpen(false)
    setSectionsOpen(false)
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="demo-topbar surface-glass-bar sticky top-0 z-40 border-b border-border/70">
        {pageId === "home" ? (
          <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
            <a
              href="#/home"
              onClick={(event) => {
                event.preventDefault()
                openPage("home")
              }}
              className="flex shrink-0 items-center gap-2 rounded-[var(--radius-control)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
            >
              <BrandMark size={26} />
              <span className="font-heading text-small font-bold tracking-tight">Trikern UI</span>
            </a>

            <nav aria-label="Главная навигация" className="hidden min-w-0 flex-1 items-center gap-0 lg:flex">
              {DESKTOP_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#/${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    openPage(item.id)
                  }}
                  aria-current={pageId === item.id ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap rounded-[var(--radius-pill)] px-2.5 py-2 text-micro font-medium outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                    pageId === item.id
                      ? "text-brand-700 dark:text-brand-300"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="ml-auto flex min-w-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden h-9 w-full max-w-[18rem] items-center gap-2.5 rounded-[var(--radius-pill)] border border-input bg-background/70 px-3 text-left text-small text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) xl:flex"
                aria-label="Поиск по компонентам и разделам"
              >
                <MagnifierIcon aria-hidden="true" className="size-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">Поиск по библиотеке</span>
                <kbd className="shrink-0 rounded-[var(--radius-pill)] border border-border px-2 py-0.5 font-mono text-nano text-muted-foreground">
                  Ctrl K
                </kbd>
              </button>
              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Открыть поиск"
                onClick={() => setSearchOpen(true)}
              >
                <MagnifierIcon aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
                onClick={() => setDark(!dark)}
              >
                {dark ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
              </Button>
              <a
                href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex"
              >
                <Button variant="ghost" size="sm">GitHub</Button>
              </a>
              <Button size="sm" className="hidden sm:inline-flex" onClick={() => openPage("buttons")}>
                Начать
              </Button>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <a
              href="#/home"
              onClick={(event) => {
                event.preventDefault()
                openPage("home")
              }}
              className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-[var(--radius-control)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
            >
              <BrandMark size={30} />
              <span className="font-heading text-h3 font-bold tracking-tight">Trikern UI</span>
            </a>
            <Badge variant="outline" className="hidden font-mono text-nano xl:inline-flex">v0.1.0</Badge>
            <span className="hidden border-l border-border pl-3 text-small text-muted-foreground lg:inline">
              {NAV_BY_ID[pageId].title}
            </span>

            <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden h-9 w-full max-w-sm items-center gap-2.5 rounded-[var(--radius-control)] border border-input bg-background/70 px-3 text-left text-small text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) md:flex"
                aria-label="Поиск по компонентам и разделам"
              >
                <MagnifierIcon aria-hidden="true" className="size-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">Поиск компонентов и разделов</span>
                <kbd className="shrink-0 rounded-[var(--radius-micro)] border border-border bg-muted px-1.5 py-0.5 font-mono text-nano text-muted-foreground">
                  Ctrl K
                </kbd>
              </button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Открыть поиск"
                onClick={() => setSearchOpen(true)}
              >
                <MagnifierIcon aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
                onClick={() => setDark(!dark)}
              >
                {dark ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
              </Button>
              <a
                href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex"
              >
                <Button variant="outline" size="sm">GitHub</Button>
              </a>
            </div>
          </div>
        )}
      </header>

      <div className={cn(
        "mx-auto flex w-full px-4 sm:px-6 lg:px-8",
        pageId === "home" ? "max-w-[1600px]" : "max-w-[1440px] gap-8",
      )}>
        {pageId !== "home" && (
          <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 flex-col border-r border-border/70 py-6 pr-4 lg:flex">
            <nav aria-label="Разделы документации" className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain pr-1">
              {NAV_SECTIONS.map((section) => (
                <div key={section.title}>
                  <p className="px-2 text-nano font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {section.title}
                  </p>
                  <div className="mt-2 grid gap-0.5">
                    {section.items.map((id) => {
                      const item = NAV_BY_ID[id]
                      return (
                        <a
                          key={item.id}
                          href={`#/${item.id}`}
                          onClick={(event) => {
                            event.preventDefault()
                            openPage(item.id)
                          }}
                          aria-current={pageId === item.id ? "page" : undefined}
                          className={cn(
                            "flex min-w-0 items-center gap-2.5 rounded-[var(--radius-control)] px-2.5 py-2 text-small outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                            pageId === item.id
                              ? "bg-accent font-medium text-accent-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          <PageIcon
                            pageId={item.id}
                            className={cn("size-4 shrink-0", pageId === item.id && "text-brand-700 dark:text-brand-300")}
                          />
                          <span className="min-w-0 flex-1 truncate">{item.title}</span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="mt-5 border-t border-border pt-4">
              <p className="text-nano leading-relaxed text-muted-foreground">
                Живая витрина компонентов <code className="font-mono">@trikern/ui</code>.
              </p>
              <a
                href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-nano font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                Исходный код
              </a>
            </div>
          </aside>
        )}

        <main className={cn("min-w-0 flex-1 pb-32 lg:pb-10", pageId === "home" ? "pt-0" : "py-8 sm:py-10")}>
          <div className={cn("mx-auto min-w-0 w-full", pageId === "home" ? "max-w-none" : "max-w-5xl")}>
            <div key={pageId} className="min-w-0 max-w-full animate-[var(--animate-page-in)] motion-reduce:animate-none">
              <Page />
            </div>

            <footer className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-6 text-small text-muted-foreground">
              <div className="flex items-center gap-2">
                <BrandMark size={20} variant="white" />
                <span>© {new Date().getFullYear()} Trikern</span>
              </div>
              <a className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground" href="https://github.com/ilya-lavrov68/Trikern-Components-Library">
                Репозиторий
              </a>
              <span className="font-mono text-micro sm:ml-auto">@trikern/ui v0.1.0</span>
            </footer>
          </div>
        </main>
      </div>

      <nav
        aria-label="Основная мобильная навигация"
        className="mobile-bottom-nav surface-glass fixed left-1/2 z-50 -translate-x-1/2 rounded-[var(--radius-pill)] p-1.5 lg:hidden"
      >
        <div className="grid h-12 w-full grid-cols-5 gap-1">
          {MOBILE_TABS.map((tab) => {
            const isAll = tab.id === "all"
            const isActive = isAll
              ? !(["home", "buttons", "forms", "tokens"] as PageId[]).includes(pageId)
              : pageId === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => (isAll ? setSectionsOpen(true) : openPage(tab.id))}
                aria-current={isActive ? "page" : undefined}
                aria-expanded={isAll ? sectionsOpen : undefined}
                aria-haspopup={isAll ? "dialog" : undefined}
                className={cn(
                  "flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-[var(--radius-pill)] px-1 text-nano outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                  isActive
                    ? "bg-accent font-semibold text-brand-700 dark:text-brand-300"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {isAll ? <MenuDotsIcon aria-hidden="true" className="size-5" /> : <PageIcon pageId={tab.id} className="size-5" />}
                <span className="max-w-full truncate">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      <Drawer open={sectionsOpen} onOpenChange={setSectionsOpen}>
        <DrawerContent className="mobile-drawer-content max-h-[88dvh]">
          <DrawerHeader className="relative px-5 pb-3 pr-14 pt-4 text-left">
            <DrawerTitle>Все разделы</DrawerTitle>
            <DrawerDescription>Библиотека компонентов и дизайн-система Trikern UI.</DrawerDescription>
            <DrawerClose asChild>
              <button
                type="button"
                aria-label="Закрыть список разделов"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
              >
                <CloseIcon aria-hidden="true" className="size-4" />
              </button>
            </DrawerClose>
          </DrawerHeader>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {NAV_SECTIONS.map((section) => (
                <section key={section.title} className="min-w-0">
                  <h3 className="border-b border-border pb-2 text-nano font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {section.title}
                  </h3>
                  <div className="mt-2 grid gap-1">
                    {section.items.map((id) => {
                      const item = NAV_BY_ID[id]
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openPage(item.id)}
                          aria-current={pageId === item.id ? "page" : undefined}
                          className={cn(
                            "flex min-w-0 items-start gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                            pageId === item.id ? "bg-accent text-accent-foreground" : "hover:bg-muted",
                          )}
                        >
                          <PageIcon pageId={item.id} className="mt-0.5 size-4 shrink-0" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-small font-medium">{item.title}</span>
                            <span className="mt-0.5 block text-nano leading-snug text-muted-foreground">{item.description}</span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <CommandDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        title="Поиск по компонентам и разделам"
        description="Найдите страницу по названию или компоненту."
      >
        <CommandInput placeholder="Например: кнопки, таблица, токены…" />
        <CommandList>
          <CommandEmpty>Ничего не найдено.</CommandEmpty>
          {NAV_SECTIONS.map((section) => (
            <CommandGroup key={section.title} heading={section.title}>
              {section.items.map((id) => {
                const item = NAV_BY_ID[id]
                return (
                  <CommandItem
                    key={item.id}
                    value={`${item.title} ${item.description} ${item.components.join(" ")}`}
                    onSelect={() => openPage(item.id)}
                  >
                    <PageIcon pageId={item.id} className="size-4 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{item.title}</span>
                    <span className="hidden max-w-[45%] truncate text-nano text-muted-foreground sm:inline">{item.description}</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

      <Toaster />
    </div>
  )
}
