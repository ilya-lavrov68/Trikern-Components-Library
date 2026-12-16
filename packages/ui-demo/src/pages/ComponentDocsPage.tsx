import * as React from "react"
import { AltArrowLeftIcon, AltArrowRightIcon } from "@solar-icons/react/linear"
import { Badge, Button, CodeBlock, cn } from "@trikern/ui"

import ComponentPreview from "../components/ComponentPreview"
import { COMPONENT_DOCS, COMPONENT_DOCS_BY_SLUG, type ComponentDocMetadata } from "../lib/component-doc-index"
import {
  getComponentDocSections,
  loadComponentDoc,
  markdownWithoutSections,
  type ComponentDoc,
} from "../lib/component-docs"
import { PageHeader, ResizableCodePreview } from "../lib/ui"
import { navigate } from "../lib/routing"
import { WikiMarkdown } from "../lib/wiki-markdown"

export default function ComponentDocsPage({ slug }: { slug: string }) {
  const [loaded, setLoaded] = React.useState<{ slug: string; doc: ComponentDoc } | null>(null)
  const [failedSlug, setFailedSlug] = React.useState<string | null>(null)
  const [retryCount, setRetryCount] = React.useState(0)
  const metadata = COMPONENT_DOCS_BY_SLUG.get(slug)
  const doc = loaded?.slug === slug ? loaded.doc : undefined
  const loadFailed = failedSlug === slug

  React.useEffect(() => {
    let active = true
    setLoaded(null)
    setFailedSlug(null)

    if (!COMPONENT_DOCS_BY_SLUG.has(slug)) return () => { active = false }

    void loadComponentDoc(slug).then((loadedDoc) => {
      if (!loadedDoc) throw new Error(`Missing component wiki page: ${slug}`)
      if (active) setLoaded({ slug, doc: loadedDoc })
    }).catch(() => {
      if (active) setFailedSlug(slug)
    })

    return () => {
      active = false
    }
  }, [slug, retryCount])

  if (!metadata) {
    return (
      <div className="grid gap-8">
        <PageHeader title="Компонент не найден" hint="Такой страницы нет в каталоге Trikern UI." />
        <Button className="w-fit" onClick={() => navigate("components")}>Вернуться к каталогу</Button>
      </div>
    )
  }

  if (!doc) {
    return (
      <div className="grid min-h-40 content-start gap-4 py-6">
        <PageHeader
          title={metadata.title}
          hint={loadFailed ? "Не удалось загрузить страницу. Проверьте соединение и попробуйте ещё раз." : "Загружаем пример, код и описание компонента…"}
        />
        {loadFailed ? (
          <Button className="w-fit" onClick={() => setRetryCount((attempt) => attempt + 1)}>Повторить</Button>
        ) : (
          <p role="status" className="text-micro text-muted-foreground">Загружаем документацию…</p>
        )}
      </div>
    )
  }

  const docSections = getComponentDocSections(doc.body)
  const remainingMarkdown = markdownWithoutSections(doc.body, ["Пример", "Установка"])
  const currentIndex = COMPONENT_DOCS.findIndex((item) => item.slug === doc.slug)
  const previous = COMPONENT_DOCS[(currentIndex - 1 + COMPONENT_DOCS.length) % COMPONENT_DOCS.length]
  const next = COMPONENT_DOCS[(currentIndex + 1) % COMPONENT_DOCS.length]

  return (
    <div className="component-doc-layout grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1fr)_12rem]">
      <article className="grid min-w-0 content-start gap-8">
        <div className="flex flex-wrap items-center gap-2 text-micro text-muted-foreground">
          <button type="button" onClick={() => navigate("components")} className="hover:text-foreground">Компоненты</button>
          <span aria-hidden="true">/</span>
          <span>{doc.category}</span>
        </div>

        <PageHeader
          title={doc.title}
          hint={doc.summary}
          right={<Badge variant="outline" className="font-mono text-nano">@trikern/ui</Badge>}
        />

        {docSections.length > 0 && (
          <details className="rounded-[var(--radius-item)] border border-border bg-card xl:hidden">
            <summary className="cursor-pointer px-4 py-3 text-small font-medium marker:text-muted-foreground">
              На этой странице
            </summary>
            <nav aria-label="На этой странице" className="grid gap-1 border-t border-border px-3 py-2">
              {docSections.map((section) => (
                <a
                  key={`mobile-${section.id}-${section.label}`}
                  href={`#/components/${doc.slug}#${section.id}`}
                  className="rounded-[var(--radius-control)] px-2 py-2 text-small text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </details>
        )}

        <section id="example" className="scroll-mt-24 grid min-w-0 gap-3">
          <div>
            <p className="text-micro font-medium text-muted-foreground">Живой пример</p>
            <h2 className="mt-1 font-heading text-h2 font-semibold tracking-tight">Пример</h2>
            <p className="mt-1 text-micro text-muted-foreground">На широком экране оба блока видны рядом; на телефоне переключайтесь между вкладками.</p>
          </div>
          <ResizableCodePreview
            className="h-[25rem] sm:h-[28rem]"
            filename={`${doc.slug}.tsx`}
            code={doc.exampleCode}
            preview={<ComponentPreview slug={doc.slug} />}
          />
        </section>

        <section id="installation" className="scroll-mt-24 grid min-w-0 gap-3">
          <div>
            <p className="text-micro font-medium text-muted-foreground">Подключение</p>
            <h2 className="mt-1 font-heading text-h2 font-semibold tracking-tight">Установка</h2>
            <p className="mt-1 text-small leading-relaxed text-muted-foreground">
              Пакет пока не опубликован в npm. Соберите архив из корня монорепозитория и импортируйте стили один раз в точке входа приложения.
            </p>
          </div>
          <CodeBlock code={doc.installCode} language="bash" filename="Установка" className="min-w-0" />
        </section>

        <WikiMarkdown source={remainingMarkdown} />

        <nav aria-label="Другие компоненты" className="grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
          <ComponentNeighbor doc={previous} direction="previous" />
          <ComponentNeighbor doc={next} direction="next" />
        </nav>
      </article>

      <aside className="hidden xl:block">
        <nav aria-label="На этой странице" className="sticky top-24 grid gap-2 border-l border-border pl-4">
          <p className="mb-1 text-nano font-semibold text-muted-foreground">На странице</p>
          {docSections.map((section) => (
            <a key={`${section.id}-${section.label}`} href={`#/components/${doc.slug}#${section.id}`} className="text-micro text-muted-foreground transition-colors hover:text-foreground">
              {section.label}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  )
}

function ComponentNeighbor({ doc, direction }: { doc: ComponentDocMetadata; direction: "previous" | "next" }) {
  const isPrevious = direction === "previous"
  return (
    <button
      type="button"
      onClick={() => navigate(`components/${doc.slug}`)}
      className={cn(
        "group flex min-w-0 items-center gap-3 rounded-[var(--radius-item)] border border-border p-3 text-left transition-colors hover:bg-muted/40 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        isPrevious ? "justify-start" : "justify-end text-right",
      )}
    >
      {isPrevious && <AltArrowLeftIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
      <span className="min-w-0">
        <span className="block text-nano text-muted-foreground">{isPrevious ? "Предыдущий" : "Следующий"}</span>
        <span className="mt-0.5 block truncate text-small font-medium group-hover:text-foreground">{doc.title}</span>
      </span>
      {!isPrevious && <AltArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
    </button>
  )
}
