import * as React from "react"

import { Badge, BrandMark, Button, cn, Separator, Toaster } from "@trikern/ui"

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
import BlocksPage from "./pages/BlocksPage"
import { Moon, Sun } from "lucide-react"

import { NAV, type PageId } from "./lib/nav"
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
  blocks: BlocksPage,
}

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
  const [menuOpen, setMenuOpen] = React.useState(false)

  const pageId = (NAV.some((n) => n.id === route) ? route : "home") as PageId
  const Page = PAGES[pageId]

  // На чужой hash — привести к валидному, чтобы сайдбар не «терял» активный пункт
  React.useEffect(() => {
    if (!NAV.some((n) => n.id === route)) navigate("home")
  }, [route])

  React.useEffect(() => setMenuOpen(false), [pageId])

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Шапка — стекло, а не «фон с прозрачностью». Кромка снизу 2px
          приглушённого серого заменяет border: линия border на размытой
          поверхности выглядит как рамка, а не как край стекла. */}
      <header className="surface-glass-bar sticky top-0 z-40">
        <div className="mx-auto flex h-16 w-[min(94%,84rem)] items-center gap-3">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-[var(--radius-control)] border border-border lg:hidden"
            aria-label="Меню"
            aria-expanded={menuOpen}
          >
            <span className="grid gap-1">
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
            </span>
          </button>

          <button onClick={() => navigate("home")} className="flex items-center gap-2.5">
            <BrandMark size={32} />
            <span className="font-heading text-h3 font-bold tracking-tight">Trikern UI</span>
          </button>
          <Badge variant="outline" className="ml-1 hidden font-mono sm:inline-flex">
            v0.1.0
          </Badge>

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              aria-label={dark ? "Светлая тема" : "Тёмная тема"}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
            </Button>
            <a
              href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:block"
            >
              <Button variant="outline" size="sm">
                GitHub
              </Button>
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-[min(94%,84rem)] gap-8">
        {/* Сайдбар */}
        <aside
          className={cn(
            "w-60 shrink-0 py-8",
            // Мобильный navbar — то же стекло, что у шапки: два разных
            // материала на одном экране читаются как ошибка.
            "max-lg:fixed max-lg:inset-y-16 max-lg:left-0 max-lg:z-30 max-lg:w-full max-lg:max-w-xs max-lg:overflow-y-auto max-lg:surface-glass-bar max-lg:px-4 max-lg:transition-transform",
            menuOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full",
          )}
        >
          <nav className="grid gap-0.5">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                className={cn(
                  "rounded-[var(--radius-control)] px-3 py-2 text-base transition-colors",
                  pageId === item.id
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:text-foreground",
                )}
              >
                <span className="block">{item.title}</span>
                <span className="block text-nano opacity-70">{item.description}</span>
              </a>
            ))}
          </nav>

          <Separator className="my-5" />

          <div className="rounded-[var(--radius-control)] border border-border bg-muted/40 p-3">
            <p className="text-nano leading-relaxed text-muted-foreground">
              Витрина на живом пакете <code className="font-mono">@trikern/ui</code>. Пакета пока нет в npm —
              установка тарболлом.
            </p>
          </div>
        </aside>

        {/* Контент */}
        <main className="min-w-0 flex-1 py-8">
          {/* key по маршруту: смена страницы перемонтирует блок, и вход
              проигрывается заново. 200 мс — на грани восприятия, поэтому
              страница не «появляется», а просто оказывается на месте. */}
          <div key={pageId} className="animate-[var(--animate-page-in)] motion-reduce:animate-none">
            <Page />
          </div>

          <footer className="mt-14 flex flex-wrap items-center gap-3 border-t border-border pt-6 text-base text-muted-foreground">
            <BrandMark size={20} variant="white" />
            <span>© {new Date().getFullYear()} Trikern</span>
            <a className="hover:text-foreground active:text-foreground active:opacity-80" href="https://github.com/ilya-lavrov68/Trikern-Components-Library">
              Репозиторий
            </a>
            <span className="ml-auto font-mono text-micro">@trikern/ui v0.1.0</span>
          </footer>
        </main>
      </div>

      <Toaster />
    </div>
  )
}
