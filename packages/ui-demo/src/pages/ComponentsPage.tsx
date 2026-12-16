import * as React from "react"
import { MagnifierIcon } from "@solar-icons/react/linear"
import { Badge, Card, Input } from "@trikern/ui"

import { COMPONENT_CATEGORIES, COMPONENT_DOCS, componentCountLabel } from "../lib/component-doc-index"
import { PageHeader } from "../lib/ui"
import { navigate } from "../lib/routing"

export default function ComponentsPage() {
  const [query, setQuery] = React.useState("")
  const normalizedQuery = query.trim().toLocaleLowerCase("ru")
  const filtered = COMPONENT_DOCS.filter((doc) => {
    if (!normalizedQuery) return true
    const searchable = [doc.title, doc.slug, doc.category, doc.summary, ...doc.exports].join(" ").toLocaleLowerCase("ru")
    return searchable.includes(normalizedQuery)
  })

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Компоненты"
        hint="Выберите компонент по категории или поиску. Его MDX-страница содержит живой пример, установку, рабочий TSX-код, варианты, API и ссылки на смежные компоненты."
        right={(
          <label className="relative block min-w-0 w-full sm:w-72">
            <MagnifierIcon aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти компонент…"
              aria-label="Поиск компонента"
              className="pl-9"
            />
          </label>
        )}
      />

      <div className="flex flex-wrap items-center gap-2" aria-label="Категории компонентов">
        <Badge variant="secondary">{componentCountLabel(COMPONENT_DOCS.length)}</Badge>
        <Badge variant="outline">{filtered.length} найдено</Badge>
        {COMPONENT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => document.getElementById(`category-${categorySlug(category)}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="rounded-[var(--radius-pill)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
          >
            <Badge variant="outline" className="transition-colors hover:bg-accent">{category}</Badge>
          </button>
        ))}
      </div>

      <div className="grid gap-10">
        {COMPONENT_CATEGORIES.map((category) => {
          const entries = filtered.filter((doc) => doc.category === category)
          if (!entries.length) return null
          return (
            <section key={category} id={`category-${categorySlug(category)}`} className="scroll-mt-24 grid gap-4">
              <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
                <h2 className="font-heading text-h3 font-semibold tracking-tight">{category}</h2>
                <span className="text-micro tabular-nums text-muted-foreground">{entries.length}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {entries.map((doc) => (
                  <a key={doc.slug} href={`#/components/${doc.slug}`} onClick={(event) => { event.preventDefault(); navigate(`components/${doc.slug}`) }} className="group min-w-0 rounded-[var(--radius-item)] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
                    <Card className="h-full min-h-36 transition-[border-color,background-color] group-hover:border-foreground/25">
                      <div className="flex h-full flex-col p-4 sm:p-5">
                        <div className="flex min-w-0 items-start justify-between gap-3">
                          <h3 className="min-w-0 break-words text-small font-semibold">{doc.title}</h3>
                          <span aria-hidden="true" className="mt-0.5 size-2 shrink-0 rounded-full bg-muted-foreground/40 transition-colors group-hover:bg-primary" />
                        </div>
                        <p className="mt-2 flex-1 text-micro leading-relaxed text-muted-foreground">{doc.summary}</p>
                        <span className="mt-4 font-mono text-nano text-muted-foreground">{doc.slug}</span>
                      </div>
                    </Card>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="grid min-h-48 place-items-center p-6 text-center">
          <div>
            <p className="text-small font-medium">Ничего не найдено</p>
            <p className="mt-1 text-micro text-muted-foreground">Попробуйте изменить запрос или название компонента.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

function categorySlug(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, "-").replace(/^-|-$/g, "")
}
