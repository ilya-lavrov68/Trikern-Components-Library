import * as React from "react"
import {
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
  Input,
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
import DocsPage from "./pages/DocsPage"
import ComponentsPage from "./pages/ComponentsPage"
import ComponentDocsPage from "./pages/ComponentDocsPage"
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

import { COMPONENT_CATEGORIES, COMPONENT_DOCS } from "./lib/component-docs"
import { NAV, NAV_SECTIONS, type PageId } from "./lib/nav"
import { PageIcon } from "./lib/nav-icons"
import { navigate, useHashRoute } from "./lib/ui"

const PAGES: Record<PageId, React.ComponentType> = {
  home: Home,
  docs: DocsPage,
  components: ComponentsPage,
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

const TOP_LINKS = [
  { id: "home", label: "Обзор" },
  { id: "docs", label: "Документация" },
  { id: "components", label: "Компоненты" },
  { id: "showcase", label: "Блоки" },
  { id: "tokens", label: "Токены" },
  { id: "typography", label: "Типографика" },
  { id: "ai", label: "ИИ" },
] as const satisfies ReadonlyArray<{ id: PageId; label: string }>

const MOBILE_CORE_ROUTES = new Set(["home", "buttons", "forms", "tokens"])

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

function routeParts(route: string) {
  return route.split("/").filter(Boolean)
}

function handleNavigationLink(event: React.MouseEvent<HTMLAnchorElement>, navigateTo: () => void) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigateTo()
}

export default function App() {
  const route = useHashRoute()
  const [dark, setDark] = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [sectionsOpen, setSectionsOpen] = React.useState(false)
  const [sectionsQuery, setSectionsQuery] = React.useState("")

  const [rootRoute, componentSlug] = routeParts(route)
  const componentArea = rootRoute === "components"
  const componentPage = componentArea && Boolean(componentSlug)
  const isKnownRoute = NAV.some((item) => item.id === rootRoute)
  const pageId = (componentArea ? "components" : isKnownRoute ? rootRoute : "home") as PageId
  const Page = PAGES[pageId]
  const isHome = pageId === "home"

  React.useEffect(() => {
    if (!isKnownRoute && !componentArea) navigate("home")
  }, [componentArea, isKnownRoute])

  React.useEffect(() => {
    setSectionsOpen(false)
    setSectionsQuery("")
  }, [route])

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

  const openRoute = (id: string) => {
    navigate(id)
    setSearchOpen(false)
    setSectionsOpen(false)
    setSectionsQuery("")
  }

  const openSections = () => {
    setSectionsQuery("")
    setSectionsOpen(true)
  }

  const topLinkIsActive = (id: PageId) => {
    if (id === "components") return componentArea
    if (id === "docs") return pageId === "docs" || (!isHome && !componentArea && !TOP_LINKS.some((link) => link.id === pageId))
    return pageId === id
  }

  const mobileTabIsActive = (id: (typeof MOBILE_TABS)[number]["id"]) => {
    if (id === "all") return componentArea || !MOBILE_CORE_ROUTES.has(pageId)
    if (id === "buttons") return pageId === "buttons"
    return pageId === id
  }

  const normalizedSectionsQuery = sectionsQuery.trim().toLocaleLowerCase("ru")
  const matchesSectionsQuery = (...values: string[]) =>
    !normalizedSectionsQuery || values.some((value) => value.toLocaleLowerCase("ru").includes(normalizedSectionsQuery))
  const visibleNavSections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((id) => {
      const item = NAV_BY_ID[id]
      return matchesSectionsQuery(item.title, item.description, item.id, ...item.components)
    }),
  })).filter((section) => section.items.length > 0)
  const visibleComponentGroups = COMPONENT_CATEGORIES.map((category) => ({
    category,
    items: COMPONENT_DOCS.filter((doc) =>
      doc.category === category && matchesSectionsQuery(doc.title, doc.slug, doc.category, doc.summary, ...doc.exports),
    ),
  })).filter((group) => group.items.length > 0)
  const hasSectionMatches = visibleNavSections.length > 0 || visibleComponentGroups.length > 0

  const pageTitle = componentPage
    ? COMPONENT_DOCS.find((doc) => doc.slug === componentSlug)?.title ?? "Компонент"
    : NAV_BY_ID[pageId].title

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="demo-topbar surface-glass-bar sticky top-0 z-40 border-b border-border/70 dark:border-b-0">
        <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
          <a
            href="#/home"
            onClick={(event) => { event.preventDefault(); openRoute("home") }}
            aria-label="Trikern UI — обзор"
            className="flex shrink-0 items-center gap-2 rounded-[var(--radius-control)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
          >
            <BrandMark size={28} />
            <span className="font-heading text-small font-bold tracking-tight">Trikern UI</span>
          </a>

          <nav aria-label="Главная навигация" className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex">
            {TOP_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(event) => { event.preventDefault(); openRoute(item.id) }}
                aria-current={topLinkIsActive(item.id) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-[var(--radius-pill)] px-3 py-2 text-micro font-medium outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                  topLinkIsActive(item.id) ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="hidden min-w-0 max-w-48 truncate border-l border-border pl-3 text-micro text-muted-foreground 2xl:block">
            {pageTitle}
          </span>

          <div className="ml-auto flex min-w-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 w-full max-w-[17rem] items-center gap-2.5 rounded-[var(--radius-pill)] border border-input bg-background/70 px-3 text-left text-small text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) xl:flex"
              aria-label="Поиск по компонентам и разделам"
            >
              <MagnifierIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">Поиск по библиотеке</span>
              <kbd className="shrink-0 rounded-[var(--radius-pill)] border border-border px-2 py-0.5 font-mono text-nano text-muted-foreground">Ctrl K</kbd>
            </button>
            <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Открыть поиск" onClick={() => setSearchOpen(true)}>
              <MagnifierIcon aria-hidden="true" />
            </Button>
            <Button variant="ghost" size="icon" aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"} onClick={() => setDark(!dark)}>
              {dark ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
            </Button>
            <a href="https://github.com/ilya-lavrov68/Trikern-Components-Library" target="_blank" rel="noreferrer" className="hidden sm:inline-flex">
              <Button variant="ghost" size="sm">GitHub</Button>
            </a>
          </div>
        </div>
      </header>

      <div className={cn("mx-auto flex w-full px-4 sm:px-6 lg:px-8", isHome ? "max-w-[1600px]" : "max-w-[1600px] gap-6 lg:gap-8")}>
        {!isHome && (
          <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 flex-col py-6 pr-3 lg:flex xl:w-60">
            {componentArea ? (
              <ComponentSidebar componentSlug={componentSlug} onNavigate={openRoute} />
            ) : (
              <DocsSidebar pageId={pageId} onNavigate={openRoute} />
            )}
          </aside>
        )}

        <main className={cn("min-w-0 flex-1 pb-32 lg:pb-10", isHome ? "pt-0" : "py-7 sm:py-9")}>
          <div className={cn("mx-auto min-w-0 w-full", isHome ? "max-w-none" : componentPage ? "max-w-[92rem]" : "max-w-6xl")}>
            <div key={route} className="min-w-0 max-w-full animate-[var(--animate-page-in)] motion-reduce:animate-none">
              {componentPage ? <ComponentDocsPage slug={componentSlug} /> : <Page />}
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
            const isActive = mobileTabIsActive(tab.id)
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => (isAll ? openSections() : openRoute(tab.id))}
                aria-current={isActive ? "page" : undefined}
                aria-expanded={isAll ? sectionsOpen : undefined}
                aria-haspopup={isAll ? "dialog" : undefined}
                className={cn(
                  "flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-[var(--radius-pill)] px-1 text-nano outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                  isActive ? "bg-accent font-semibold text-brand-700 dark:text-brand-300" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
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
            <DrawerDescription>Справочник, каталог компонентов и дизайн-система Trikern UI.</DrawerDescription>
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
          <div className="px-4 pb-3">
            <Input
              type="search"
              inputSize="md"
              startIcon={<MagnifierIcon aria-hidden="true" />}
              aria-label="Найти раздел или компонент"
              autoComplete="off"
              placeholder="Раздел или компонент…"
              value={sectionsQuery}
              onChange={(event) => setSectionsQuery(event.currentTarget.value)}
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {visibleNavSections.map((section) => (
                <section key={section.title} className="min-w-0">
                  <h3 className="border-b border-border pb-2 text-micro font-semibold text-muted-foreground">{section.title}</h3>
                  <div className="mt-2 grid gap-1">
                    {section.items.map((id) => {
                      const item = NAV_BY_ID[id]
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openRoute(item.id)}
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
            {visibleComponentGroups.length > 0 && (
              <section className="mt-6 border-t border-border pt-4">
                <h3 className="text-micro font-semibold text-muted-foreground">Компоненты</h3>
                {visibleComponentGroups.map((group) => (
                  <div key={group.category} className="mt-3">
                    <p className="px-1 text-nano font-medium text-muted-foreground">{group.category}</p>
                    <div className="mt-1 grid gap-1 sm:grid-cols-2">
                      {group.items.map((doc) => {
                        const isActive = componentArea && componentSlug === doc.slug
                        return (
                          <button
                            key={doc.slug}
                            type="button"
                            onClick={() => openRoute(`components/${doc.slug}`)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "rounded-[var(--radius-control)] px-3 py-2 text-left text-small outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                              isActive ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )}
                          >
                            {doc.title}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </section>
            )}
            {!hasSectionMatches && (
              <p role="status" className="py-8 text-center text-small text-muted-foreground">
                Ничего не найдено. Попробуйте другое название.
              </p>
            )}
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
                    onSelect={() => openRoute(item.id)}
                  >
                    <PageIcon pageId={item.id} className="size-4 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{item.title}</span>
                    <span className="hidden max-w-[45%] truncate text-nano text-muted-foreground sm:inline">{item.description}</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          ))}
          {COMPONENT_CATEGORIES.map((category) => (
            <CommandGroup key={category} heading={category}>
              {COMPONENT_DOCS.filter((doc) => doc.category === category).map((doc) => (
                <CommandItem
                  key={doc.slug}
                  value={`${doc.title} ${doc.slug} ${doc.category} ${doc.summary} ${doc.exports.join(" ")}`}
                  onSelect={() => openRoute(`components/${doc.slug}`)}
                >
                  <PageIcon pageId="components" className="size-4 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate">{doc.title}</span>
                  <span className="hidden max-w-[45%] truncate text-nano text-muted-foreground sm:inline">{doc.summary}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

      <Toaster />
    </div>
  )
}

function DocsSidebar({ pageId, onNavigate }: { pageId: PageId; onNavigate: (id: string) => void }) {
  return (
    <>
      <nav aria-label="Разделы документации" className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain pr-2">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-micro font-semibold text-muted-foreground">{section.title}</p>
            <div className="mt-2 grid gap-0.5">
              {section.items.map((id) => {
                const item = NAV_BY_ID[id]
                return (
                  <a
                    key={item.id}
                    href={`#/${item.id}`}
                    onClick={(event) => handleNavigationLink(event, () => onNavigate(item.id))}
                    aria-current={pageId === item.id ? "page" : undefined}
                    className={cn(
                      "flex min-w-0 items-center gap-2.5 rounded-[var(--radius-control)] px-2.5 py-2 text-left text-small outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                      pageId === item.id ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <PageIcon pageId={item.id} className={cn("size-4 shrink-0", pageId === item.id && "text-brand-700 dark:text-brand-300")} />
                    <span className="min-w-0 flex-1 truncate">{item.title}</span>
                  </a>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-nano leading-relaxed text-muted-foreground">Живая витрина компонентов <code className="font-mono">@trikern/ui</code>.</p>
        <a href="https://github.com/ilya-lavrov68/Trikern-Components-Library" target="_blank" rel="noreferrer" className="mt-2 inline-flex text-nano font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
          Исходный код
        </a>
      </div>
    </>
  )
}

function ComponentSidebar({ componentSlug, onNavigate }: { componentSlug?: string; onNavigate: (id: string) => void }) {
  const [query, setQuery] = React.useState("")
  const normalizedQuery = query.trim().toLocaleLowerCase("ru")
  const visibleGroups = COMPONENT_CATEGORIES.map((category) => ({
    category,
    items: COMPONENT_DOCS.filter((doc) => {
      const matchesCategory = doc.category === category
      const matchesQuery =
        !normalizedQuery ||
        [doc.title, doc.slug, doc.category, doc.summary, ...doc.exports]
          .some((value) => value.toLocaleLowerCase("ru").includes(normalizedQuery))
      return matchesCategory && matchesQuery
    }),
  })).filter((group) => group.items.length > 0)
  const visibleCount = visibleGroups.reduce((count, group) => count + group.items.length, 0)

  return (
    <>
      <div className="mb-4 border-b border-border pb-4">
        <a
          href="#/components"
          onClick={(event) => handleNavigationLink(event, () => onNavigate("components"))}
          className="flex w-full items-center justify-between gap-2 rounded-[var(--radius-control)] px-2 py-2 text-left text-small font-semibold outline-none hover:bg-muted focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
        >
          <span>Компоненты</span>
          <span className="font-mono text-nano text-muted-foreground">{visibleCount}/{COMPONENT_DOCS.length}</span>
        </a>
        <p className="px-2 text-nano leading-relaxed text-muted-foreground">Живые примеры, варианты и API</p>
      </div>
      <div className="mb-3">
        <Input
          type="search"
          inputSize="sm"
          startIcon={<MagnifierIcon aria-hidden="true" />}
          aria-label="Поиск по каталогу компонентов"
          autoComplete="off"
          placeholder="Найти компонент"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          className="text-micro"
        />
      </div>
      <nav aria-label="Каталог компонентов" className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-2">
        {visibleGroups.map((group) => (
          <section key={group.category}>
            <p className="px-2 text-micro font-semibold text-muted-foreground">{group.category}</p>
            <div className="mt-1 grid gap-0.5">
              {group.items.map((doc) => (
                <a
                  key={doc.slug}
                  href={`#/components/${doc.slug}`}
                  onClick={(event) => handleNavigationLink(event, () => onNavigate(`components/${doc.slug}`))}
                  aria-current={componentSlug === doc.slug ? "page" : undefined}
                  className={cn(
                    "flex min-w-0 items-center rounded-[var(--radius-control)] px-2.5 py-1.5 text-left text-small outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                    componentSlug === doc.slug ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <span className="min-w-0 truncate">{doc.title}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
        {visibleCount === 0 && (
          <p role="status" className="px-2 py-4 text-small text-muted-foreground">Ничего не найдено.</p>
        )}
      </nav>
      <div className="mt-4 border-t border-border pt-3">
        <a
          href="#/docs"
          onClick={(event) => handleNavigationLink(event, () => onNavigate("docs"))}
          className="text-nano font-medium text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
        >
          Вернуться к документации
        </a>
      </div>
    </>
  )
}
