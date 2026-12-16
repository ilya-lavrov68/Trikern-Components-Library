import * as React from "react"

import {
  CodeBlock,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  cn,
} from "@trikern/ui"

function readHashLocation() {
  if (typeof window === "undefined") return { route: "home", anchor: "" }

  const [route, rawAnchor = ""] = window.location.hash.replace(/^#\/?/, "").split("#", 2)
  let anchor = rawAnchor
  try {
    anchor = decodeURIComponent(rawAnchor)
  } catch {
    /* Некорректный внешний fragment не должен ломать маршрутизацию. */
  }
  return { route: route || "home", anchor }
}

/** Хук: текущая страница из hash. Работает на GitHub Pages без сервера. */
export function useHashRoute(): string {
  const [hashLocation, setHashLocation] = React.useState(readHashLocation)

  React.useEffect(() => {
    const onHash = () => setHashLocation(readHashLocation())
    window.addEventListener("hashchange", onHash)
    if (!window.location.hash) window.location.hash = "#/home"
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  React.useEffect(() => {
    if (!hashLocation.anchor) return
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(hashLocation.anchor)
      target?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hashLocation.route, hashLocation.anchor])

  return hashLocation.route
}

export function navigate(id: string) {
  location.hash = `#/${id}`
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
}

/** Заголовок страницы: крупный, с подписью. */
export function PageHeader({
  title,
  hint,
  right,
}: {
  title: string
  hint: string
  right?: React.ReactNode
}) {
  return (
    <header className="mb-8 grid min-w-0 grid-cols-1 items-end gap-4 border-b border-border pb-6 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0 flex-1">
        <h1 className="break-words font-heading text-h1 font-extrabold tracking-tight sm:text-display">{title}</h1>
        <p className="mt-1 max-w-2xl text-base text-muted-foreground">{hint}</p>
      </div>
      {right && <div className="min-w-0 max-w-full w-full sm:w-auto sm:justify-self-end">{right}</div>}
    </header>
  )
}

/**
 * Единый пример для витрины: заголовок, рабочий компонент и (по желанию) код.
 * Все зоны остаются на одной поверхности; отступы принадлежат оболочке,
 * поэтому Typography и другие примитивы можно использовать без скрытого padding.
 */
export function Demo({
  title,
  note,
  code,
  className,
  children,
}: {
  title: string
  note?: string
  code?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      className={cn(
        "flex min-w-0 max-w-full flex-col overflow-hidden rounded-[var(--radius-item)] border border-border bg-card",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pb-4 pt-5 sm:px-6">
        <h2 className="max-w-full break-words font-ui text-small font-semibold text-foreground">{title}</h2>
        {note && <span className="min-w-0 text-micro text-muted-foreground">{note}</span>}
      </div>
      <div className="min-w-0 max-w-full flex-1 overflow-x-auto px-5 py-6 sm:px-6 sm:py-8">
        {children}
      </div>
      {code && (
        <pre className="min-w-0 max-w-full overflow-x-auto border-t border-border px-5 py-4 font-mono text-micro leading-relaxed text-muted-foreground sm:px-6">
          <code>{code}</code>
        </pre>
      )}
    </section>
  )
}

/**
 * Live preview and source in one workspace. Desktop keeps both panels visible
 * in a resizable split; mobile replaces the split with accessible tabs.
 */
export function ResizableCodePreview({
  preview,
  code,
  filename = "example.tsx",
  language = "tsx",
  className,
}: {
  preview: React.ReactNode
  code: string
  filename?: string
  language?: string
  className?: string
}) {
  const [isMobile, setIsMobile] = React.useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches,
  )
  const [mobilePanel, setMobilePanel] = React.useState<"preview" | "code">("preview")

  React.useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const codeBlock = (
    <CodeBlock
      code={code}
      filename={filename}
      language={language}
      className="flex h-full min-h-0 flex-col rounded-none border-0 bg-transparent [&>pre]:min-h-0 [&>pre]:flex-1 [&>pre]:overflow-auto [&>pre]:whitespace-pre-wrap"
    />
  )

  return (
    <div className={cn("min-w-0 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card", className)}>
      {isMobile ? (
        <Tabs
          value={mobilePanel}
          onValueChange={(value) => {
            if (value === "preview" || value === "code") setMobilePanel(value)
          }}
          className="flex h-full min-h-0 flex-col"
        >
          <TabsList
            aria-label="Содержимое примера"
            className="mx-3 mt-3 grid h-10 w-auto shrink-0 grid-cols-2 rounded-[var(--radius-item)] bg-muted/70 p-1"
          >
            <TabsTrigger value="preview" className="h-8 px-3 text-micro font-semibold">Предпросмотр</TabsTrigger>
            <TabsTrigger value="code" className="h-8 px-3 text-micro font-semibold">Код</TabsTrigger>
          </TabsList>
          <TabsContent value="preview" forceMount className="m-0 min-h-0 flex-1 overflow-auto data-[state=inactive]:hidden focus-visible:ring-0">
            <div className="h-full min-h-0 p-3 sm:p-4">{preview}</div>
          </TabsContent>
          <TabsContent value="code" forceMount className="m-0 min-h-0 flex-1 overflow-hidden data-[state=inactive]:hidden focus-visible:ring-0">
            {codeBlock}
          </TabsContent>
        </Tabs>
      ) : (
        <ResizablePanelGroup direction="horizontal" className="h-full min-h-0 w-full">
          <ResizablePanel defaultSize={58} minSize={34} className="min-w-0">
            <div className="h-full min-h-0 overflow-auto p-3 sm:p-4">{preview}</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={42} minSize={24} className="min-w-0">
            {codeBlock}
          </ResizablePanel>
        </ResizablePanelGroup>
      )}
    </div>
  )
}
