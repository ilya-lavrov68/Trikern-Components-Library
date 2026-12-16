import * as React from "react"
import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Toaster,
  cn,
} from "@trikern/ui"
import {
  MagnifierIcon,
  MoonIcon,
  SunIcon,
} from "@solar-icons/react/linear"

import { COMPONENT_CATEGORIES, COMPONENT_DOCS } from "./lib/component-doc-index"
import { NAV, NAV_SECTIONS, type PageId } from "./lib/nav"
import { PageIcon } from "./lib/nav-icons"
import { DemoOverlayOpenContext } from "./lib/overlay-context"
import { navigate, useHashRoute } from "./lib/routing"

// Shell state (menu, search, theme) should not rerender every large docs page.
// Context consumers inside a page still update independently when an overlay opens.
const Home = React.memo(React.lazy(() => import("./pages/Home")))
const DocsPage = React.memo(React.lazy(() => import("./pages/DocsPage")))
const ComponentsPage = React.memo(React.lazy(() => import("./pages/ComponentsPage")))
const ComponentDocsPage = React.memo(React.lazy(() => import("./pages/ComponentDocsPage")))
const BrandPage = React.memo(React.lazy(() => import("./pages/BrandPage")))
const ButtonsPage = React.memo(React.lazy(() => import("./pages/ButtonsPage")))
const FormsPage = React.memo(React.lazy(() => import("./pages/FormsPage")))
const DataPage = React.memo(React.lazy(() => import("./pages/DataPage")))
const OverlaysPage = React.memo(React.lazy(() => import("./pages/OverlaysPage")))
const FeedbackPage = React.memo(React.lazy(() => import("./pages/FeedbackPage")))
const TokensPage = React.memo(React.lazy(() => import("./pages/TokensPage")))
const TypographyPage = React.memo(React.lazy(() => import("./pages/TypographyPage")))
const NavigationPage = React.memo(React.lazy(() => import("./pages/NavigationPage")))
const LayoutPage = React.memo(React.lazy(() => import("./pages/LayoutPage")))
const AdvancedPage = React.memo(React.lazy(() => import("./pages/AdvancedPage")))
const AIPage = React.memo(React.lazy(() => import("./pages/AIPage")))
const ShowcasePage = React.memo(React.lazy(() => import("./pages/ShowcasePage")))
const loadComponentSearchDialog = () => import("./components/ComponentSearchDialog")
const ComponentSearchDialog = React.lazy(loadComponentSearchDialog)

function preloadComponentSearchDialog() {
  void loadComponentSearchDialog().catch(() => undefined)
}

const PAGES: Record<PageId, React.ElementType> = {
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

const TOP_LINKS = [
  { id: "home", label: "Обзор" },
  { id: "docs", label: "Документация" },
  { id: "components", label: "Компоненты" },
  { id: "showcase", label: "Блоки" },
  { id: "tokens", label: "Токены" },
  { id: "typography", label: "Типографика" },
  { id: "ai", label: "ИИ" },
] as const satisfies ReadonlyArray<{ id: PageId; label: string }>

const PRIMARY_MOBILE_IDS = new Set<PageId>(TOP_LINKS.map((item) => item.id))
const MOBILE_SECTIONS = NAV_SECTIONS.map((section) => ({
  ...section,
  items: section.items.filter((id) => !PRIMARY_MOBILE_IDS.has(id)),
})).filter((section) => section.items.length > 0)

function useTheme() {
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false,
  )

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem("trikern-theme", dark ? "dark" : "light")
    } catch {
      /* private mode is not critical */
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

function isTopLinkActive(id: PageId, pageId: PageId, componentArea: boolean) {
  if (id === "components") return componentArea
  if (id === "docs") return pageId === "docs" || (pageId !== "home" && !componentArea && !TOP_LINKS.some((link) => link.id === pageId))
  return pageId === id
}

function MobileNavigationContent({
  pageId,
  componentSlug,
  componentArea,
  onNavigate,
}: {
  pageId: PageId
  componentSlug: string | undefined
  componentArea: boolean
  onNavigate: (id: string) => void
}) {
  const componentGroups = React.useMemo(
    () => COMPONENT_CATEGORIES.map((category) => ({
      category,
      items: COMPONENT_DOCS.filter((doc) => doc.category === category),
    })),
    [],
  )

  const topLinkIsActive = (id: PageId) => isTopLinkActive(id, pageId, componentArea)

  return (
    <div className="min-h-full px-6 pt-6 pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)] sm:px-8">
      <div className="flex flex-col gap-10 sm:gap-12">
        <section className="flex flex-col gap-4">
          <h2 className="text-small font-medium text-muted-foreground">Меню</h2>
          <nav aria-label="Основные ссылки" className="flex flex-col gap-3">
            {TOP_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(event) => handleNavigationLink(event, () => onNavigate(item.id))}
                aria-current={topLinkIsActive(item.id) ? "page" : undefined}
                className={cn(
                  "flex min-h-9 items-center text-h2 font-medium tracking-tight outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                  topLinkIsActive(item.id) ? "font-semibold text-brand-700 dark:text-brand-300" : "text-foreground hover:text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="text-small font-medium text-muted-foreground">Разделы</h2>
          {MOBILE_SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h3 className="text-small font-medium text-muted-foreground">{section.title}</h3>
              <nav aria-label={`Разделы: ${section.title}`} className="flex flex-col gap-3">
                {section.items.map((id) => {
                  const item = NAV_BY_ID[id]
                  const isActive = pageId === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#/${item.id}`}
                      onClick={(event) => handleNavigationLink(event, () => onNavigate(item.id))}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-9 items-center text-h3 font-medium tracking-tight outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                        isActive ? "font-semibold text-brand-700 dark:text-brand-300" : "text-foreground hover:text-muted-foreground",
                      )}
                    >
                      {item.title}
                    </a>
                  )
                })}
              </nav>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="text-small font-medium text-muted-foreground">Компоненты</h2>
          {componentGroups.map((group) => (
            <div key={group.category} className="flex flex-col gap-3">
              <h3 className="text-small font-medium text-muted-foreground">{group.category}</h3>
              <nav aria-label={`Компоненты: ${group.category}`} className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3">
                {group.items.map((doc) => {
                  const isActive = componentArea && componentSlug === doc.slug
                  return (
                    <a
                      key={doc.slug}
                      href={`#/components/${doc.slug}`}
                      onClick={(event) => handleNavigationLink(event, () => onNavigate(`components/${doc.slug}`))}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "min-w-0 truncate py-1 text-small outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
                        isActive ? "font-semibold text-brand-700 dark:text-brand-300" : "text-foreground hover:text-muted-foreground",
                      )}
                    >
                      {doc.title}
                    </a>
                  )
                })}
              </nav>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

function PageLoading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-28 place-items-center py-8 text-small text-muted-foreground">
      Загружаем раздел…
    </div>
  )
}

export default function App() {
  const route = useHashRoute()
  const [dark, setDark] = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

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
    setMobileMenuOpen(false)
  }, [route])

  React.useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 64rem)")
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMobileMenuOpen(false)
    }

    closeOnDesktop()
    desktopQuery.addEventListener("change", closeOnDesktop)
    return () => desktopQuery.removeEventListener("change", closeOnDesktop)
  }, [])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      event.preventDefault()
      setMobileMenuOpen(false)
      setSearchOpen(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const openRoute = (id: string) => {
    navigate(id)
    setSearchOpen(false)
    setMobileMenuOpen(false)
  }

  const openSearch = () => {
    setMobileMenuOpen(false)
    setSearchOpen(true)
  }

  const topLinkIsActive = (id: PageId) => isTopLinkActive(id, pageId, componentArea)

  const pageTitle = componentPage
    ? COMPONENT_DOCS.find((doc) => doc.slug === componentSlug)?.title ?? "Компонент"
    : NAV_BY_ID[pageId].title

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="demo-topbar surface-glass-bar sticky top-0 z-50 border-b border-border/70 dark:border-b-0">
        <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
          <Popover open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
                aria-expanded={mobileMenuOpen}
                aria-haspopup="dialog"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[var(--radius-control)] px-2 text-small font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) lg:hidden"
              >
                <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden="true">
                  <span
                    className={cn(
                      "absolute left-0 block h-0.5 w-4 rounded-full bg-current motion-safe:transition-[top,transform] motion-safe:duration-[var(--motion-instant)]",
                      mobileMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-1",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 block h-0.5 w-4 rounded-full bg-current motion-safe:transition-[top,transform] motion-safe:duration-[var(--motion-instant)]",
                      mobileMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-2.5",
                    )}
                  />
                </span>
                <span>Меню</span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              aria-label="Мобильная навигация Trikern UI"
              align="start"
              alignOffset={-16}
              side="bottom"
              sideOffset={10}
              className="mobile-nav-popover scrollbar-none h-(--radix-popper-available-height) w-(--radix-popper-available-width) max-w-none overflow-y-auto overscroll-contain rounded-none border-0 p-0 shadow-none lg:hidden"
            >
              <MobileNavigationContent
                pageId={pageId}
                componentSlug={componentSlug}
                componentArea={componentArea}
                onNavigate={openRoute}
              />
            </PopoverContent>
          </Popover>

          <a
            href="#/home"
            onClick={(event) => handleNavigationLink(event, () => openRoute("home"))}
            aria-label="Trikern UI — обзор"
            className="flex shrink-0 items-center rounded-[var(--radius-control)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
          >
            <img
              src={`${import.meta.env.BASE_URL}logos/WebsiteHeaderLogo.svg`}
              alt=""
              aria-hidden="true"
              width={745}
              height={280}
              className="h-8 w-auto"
            />
          </a>

          <nav aria-label="Главная навигация" className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex">
            {TOP_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(event) => handleNavigationLink(event, () => openRoute(item.id))}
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
              onPointerEnter={preloadComponentSearchDialog}
              onFocus={preloadComponentSearchDialog}
              onClick={openSearch}
              className="hidden h-9 w-full max-w-[17rem] items-center gap-2.5 rounded-[var(--radius-pill)] border border-input bg-background/70 px-3 text-left text-small text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) xl:flex"
              aria-label="Поиск по компонентам и разделам"
            >
              <MagnifierIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">Поиск по библиотеке</span>
              <kbd className="shrink-0 rounded-[var(--radius-pill)] border border-border px-2 py-0.5 font-mono text-nano text-muted-foreground">Ctrl K</kbd>
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              aria-label="Открыть поиск"
              onPointerEnter={preloadComponentSearchDialog}
              onFocus={preloadComponentSearchDialog}
              onClick={openSearch}
            >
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

        <main className={cn("min-w-0 flex-1 pb-8 lg:pb-10", isHome ? "pt-0" : "py-7 sm:py-9")}>
          <div className={cn("mx-auto min-w-0 w-full", isHome ? "max-w-none" : componentPage ? "max-w-[92rem]" : "max-w-6xl")}>
            <div key={route} className="min-w-0 max-w-full animate-[var(--animate-page-in)] motion-reduce:animate-none">
              <DemoOverlayOpenContext.Provider value={mobileMenuOpen || searchOpen}>
                <React.Suspense fallback={<PageLoading />}>
                  {componentPage ? <ComponentDocsPage slug={componentSlug} /> : <Page />}
                </React.Suspense>
              </DemoOverlayOpenContext.Provider>
            </div>

            <footer className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-6 text-small text-muted-foreground">
              <div className="flex items-center gap-2">
                <img
                  src={`${import.meta.env.BASE_URL}logos/${dark ? "WhiteTextTrikern.svg" : "BlackTextTrikern.svg"}`}
                  alt="Trikern"
                  width={180}
                  height={56}
                  className="h-5 w-auto"
                />
                <span>© {new Date().getFullYear()}</span>
              </div>
              <a className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground" href="https://github.com/ilya-lavrov68/Trikern-Components-Library">
                Репозиторий
              </a>
              <span className="font-mono text-micro sm:ml-auto">@trikern/ui v0.1.0</span>
            </footer>
          </div>
        </main>
      </div>

      {searchOpen && (
        <React.Suspense fallback={null}>
          <ComponentSearchDialog open onOpenChange={setSearchOpen} onNavigate={openRoute} />
        </React.Suspense>
      )}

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
        <p className="px-2 text-nano leading-relaxed text-muted-foreground">Превью, установка, API и связанные страницы</p>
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
