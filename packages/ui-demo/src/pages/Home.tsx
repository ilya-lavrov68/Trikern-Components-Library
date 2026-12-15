import { AltArrowRightIcon } from "@solar-icons/react/linear"
import { Badge, BrandMark, Button } from "@trikern/ui"

import { ALL_COMPONENTS, NAV, NAV_SECTIONS, type PageId } from "../lib/nav"
import { PageIcon } from "../lib/nav-icons"
import { navigate } from "../lib/ui"

const NAV_BY_ID = Object.fromEntries(NAV.map((item) => [item.id, item])) as Record<PageId, (typeof NAV)[number]>

const STATS = [
  { value: String(ALL_COMPONENTS.length), label: "компонентов" },
  { value: "326", label: "экспортов" },
  { value: "83", label: "теста" },
]

export default function Home() {
  return (
    <div className="grid min-w-0 gap-10 sm:gap-12">
      <section className="min-w-0 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card">
        <div className="h-1 w-full bg-primary" />
        <div className="grid min-w-0 gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] lg:items-center lg:gap-10 lg:p-10">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandMark size={34} />
              <span className="font-mono text-micro font-medium text-muted-foreground">
                Design system
              </span>
              <Badge variant="outline" className="font-mono text-nano">v0.1.0</Badge>
            </div>
            <h1 className="mt-5 max-w-2xl font-heading text-h1 font-extrabold tracking-tight sm:text-display lg:text-[2.75rem] lg:leading-[1.08]">
              Компоненты для цельных интерфейсов
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lead">
              Изучайте живые примеры Trikern UI: состояния, поведение, токены и код — в одном месте.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button onClick={() => navigate("buttons")} rightIcon={<AltArrowRightIcon aria-hidden="true" />}>
                Смотреть компоненты
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById("installation")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              >
                Установка
              </Button>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-5 sm:gap-5">
              {STATS.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="font-heading text-h2 font-bold tracking-tight tabular-nums">{stat.value}</dt>
                  <dd className="mt-0.5 text-nano text-muted-foreground sm:text-micro">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 rounded-[var(--radius-item)] border border-border bg-background p-4 sm:p-5">
            <div className="flex min-w-0 items-center gap-3 border-b border-border pb-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-[var(--radius-control)] bg-primary/10 text-primary">
                <PageIcon pageId="buttons" className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-small font-semibold">Button</p>
                <p className="truncate text-nano text-muted-foreground">Action / default</p>
              </div>
              <span className="shrink-0 font-mono text-nano text-muted-foreground">UI</span>
            </div>

            <div className="grid gap-4 py-4">
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => navigate("buttons")}>Продолжить</Button>
                <Button size="sm" variant="outline" onClick={() => navigate("buttons")}>Отмена</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="success">Готово</Badge>
                <Badge variant="outline">Accessible</Badge>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-nano text-muted-foreground">
              <span>tokens / states / tests</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                Live preview
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid min-w-0 gap-5" aria-labelledby="catalog-heading">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-nano font-semibold text-muted-foreground">Каталог компонентов</p>
            <h2 id="catalog-heading" className="mt-1 font-heading text-h2 font-semibold tracking-tight">
              Все разделы
            </h2>
          </div>
          <p className="text-micro text-muted-foreground">
            {NAV.length - 1} страниц — {ALL_COMPONENTS.length} компонентов
          </p>
        </div>

        <div className="grid min-w-0 gap-x-10 gap-y-8 md:grid-cols-2">
          {NAV_SECTIONS.filter((section) => section.items.some((id) => id !== "home")).map((section) => (
            <section key={section.title} className="min-w-0">
              <h3 className="mb-2 text-small font-semibold">{section.title}</h3>
              <div className="grid gap-0.5">
                {section.items.filter((id) => id !== "home").map((id) => {
                  const item = NAV_BY_ID[id]
                  return (
                    <a
                      key={item.id}
                      href={`#/${item.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(item.id)
                      }}
                      className="group flex min-w-0 items-start gap-3 rounded-[var(--radius-control)] px-2 py-2.5 outline-none transition-colors hover:bg-muted/70 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
                    >
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[var(--radius-control)] border border-border bg-card text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-primary">
                        <PageIcon pageId={item.id} className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="min-w-0 flex-1 truncate text-small font-medium text-foreground">{item.title}</span>
                          <span className="shrink-0 font-mono text-nano text-muted-foreground">{item.components.length}</span>
                        </span>
                        <span className="mt-0.5 block text-nano leading-relaxed text-muted-foreground">{item.description}</span>
                        <span className="mt-1 block truncate font-mono text-nano text-muted-foreground/75" title={item.components.join(", ")}>
                          {item.components.slice(0, 4).join(", ")}
                        </span>
                      </span>
                      <AltArrowRightIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </a>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section id="installation" className="grid min-w-0 scroll-mt-20 gap-5 border-t border-border pt-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="text-nano font-semibold text-muted-foreground">Начало работы</p>
          <h2 className="mt-1 font-heading text-h2 font-semibold tracking-tight">Установка</h2>
          <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">
            Пакет пока не опубликован в npm: соберите tarball из репозитория и подключите его к приложению.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline">React 18 / 19</Badge>
            <Badge variant="outline">Tailwind v4</Badge>
            <Badge variant="outline">MIT</Badge>
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-[var(--radius-item)] border border-border bg-muted/40">
          <div className="flex min-w-0 items-center justify-between gap-3 border-b border-border px-4 py-3">
            <span className="font-mono text-nano text-muted-foreground">terminal</span>
            <span className="truncate font-mono text-nano text-muted-foreground">@trikern/ui</span>
          </div>
          <pre className="min-w-0 max-w-full overflow-x-auto px-4 py-4 font-mono text-micro leading-relaxed text-muted-foreground"><code>{`# в корне репозитория библиотеки
npm pack -w @trikern/ui

# в приложении
npm i /path/to/trikern-ui-0.1.0.tgz

# styles.css
@import "tailwindcss";
@import "@trikern/ui/styles.css";

# в коде
import { Button, Card } from "@trikern/ui";`}</code></pre>
        </div>
      </section>
    </div>
  )
}
