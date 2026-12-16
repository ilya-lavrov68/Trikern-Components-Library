import { ArrowRightIcon, DocumentTextIcon, Widget4Icon } from "@solar-icons/react/linear"
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@trikern/ui"

import { COMPONENT_DOCS, componentCountLabel } from "../lib/component-doc-index"
import { NAV, NAV_SECTIONS } from "../lib/nav"
import { PageHeader } from "../lib/ui"
import { navigate } from "../lib/routing"

const DOC_PAGES = NAV.filter((item) => !["home", "docs", "components"].includes(item.id))

export default function DocsPage() {
  return (
    <div className="grid gap-8">
      <PageHeader
        title="Документация Trikern UI"
        hint="Справочник дизайн-системы: от токенов и основных паттернов до примеров работающих компонентов. Страницы обновляются вместе с исходным кодом в репозитории."
        right={<Badge variant="outline">@trikern/ui v0.1.0</Badge>}
      />
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => navigate("components")} rightIcon={<ArrowRightIcon aria-hidden="true" />}>
          Открыть каталог компонентов
        </Button>
        <Button variant="outline" onClick={() => navigate("tokens")}>Изучить токены</Button>
      </div>

      <section aria-label="Быстрые ссылки" className="grid gap-4 md:grid-cols-2">
        <button type="button" onClick={() => navigate("components")} className="min-w-0 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
          <Card className="h-full transition-colors hover:border-foreground/25">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-item)] bg-muted text-foreground"><Widget4Icon aria-hidden="true" className="size-5" /></span>
              <Badge variant="secondary">{componentCountLabel(COMPONENT_DOCS.length)}</Badge>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-h3">Каталог компонентов</CardTitle>
              <p className="mt-2 max-w-md text-small leading-relaxed text-muted-foreground">Отдельная MDX-страница для каждого модуля: живое превью, пример использования, установка, варианты, API и ссылки на связанные компоненты.</p>
              <span className="mt-4 inline-flex items-center gap-2 text-small font-medium">Перейти в каталог <ArrowRightIcon className="size-4" aria-hidden="true" /></span>
            </CardContent>
          </Card>
        </button>
        <button type="button" onClick={() => navigate("home")} className="min-w-0 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
          <Card className="h-full transition-colors hover:border-foreground/25">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-item)] bg-muted text-foreground"><DocumentTextIcon aria-hidden="true" className="size-5" /></span>
              <Badge variant="outline">Старт</Badge>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-h3">Обзор витрины</CardTitle>
              <p className="mt-2 max-w-md text-small leading-relaxed text-muted-foreground">Коротко о библиотеке, примеры интерфейса и инструкции по подключению компонентов.</p>
              <span className="mt-4 inline-flex items-center gap-2 text-small font-medium">Вернуться к обзору <ArrowRightIcon className="size-4" aria-hidden="true" /></span>
            </CardContent>
          </Card>
        </button>
      </section>

      <section className="grid gap-5">
        <div>
          <p className="text-micro font-medium text-muted-foreground">Разделы</p>
          <h2 className="mt-1 font-heading text-h2 font-semibold tracking-tight">Справочник</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {DOC_PAGES.map((page) => (
            <button key={page.id} type="button" onClick={() => navigate(page.id)} className="min-w-0 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
              <Card className="h-full transition-colors hover:border-foreground/25">
                <CardContent className="flex h-full min-h-36 flex-col p-5">
                  <span className="text-small font-semibold">{page.title}</span>
                  <span className="mt-1 flex-1 text-micro leading-relaxed text-muted-foreground">{page.description}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-micro font-medium">Открыть раздел <ArrowRightIcon className="size-3.5" aria-hidden="true" /></span>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Как устроена документация" className="grid gap-4 rounded-[var(--radius-panel)] border border-border p-5 sm:p-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="text-micro font-medium text-muted-foreground">Как читать</p>
          <h2 className="mt-1 font-heading text-h3 font-semibold tracking-tight">Документация рядом с кодом</h2>
        </div>
        <div className="grid gap-3 text-small leading-relaxed text-muted-foreground sm:grid-cols-2">
          {NAV_SECTIONS.filter((section) => section.items.some((id) => !["home", "docs", "components"].includes(id))).slice(0, 4).map((section) => (
            <div key={section.title} className="rounded-[var(--radius-item)] bg-muted/45 p-3">
              <p className="font-medium text-foreground">{section.title}</p>
              <p className="mt-1">{section.items.map((id) => NAV.find((item) => item.id === id)?.title).filter(Boolean).join(", ")}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
