import * as React from "react"

import { cn } from "@trikern/ui"

/** Хук: текущая страница из hash. Работает на GitHub Pages без сервера. */
export function useHashRoute(): string {
  const read = () => (typeof location === "undefined" ? "home" : location.hash.replace(/^#\/?/, "") || "home")
  const [route, setRoute] = React.useState(read)
  React.useEffect(() => {
    const onHash = () => setRoute(read())
    window.addEventListener("hashchange", onHash)
    if (!location.hash) location.hash = "#/home"
    return () => window.removeEventListener("hashchange", onHash)
  }, [])
  return route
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
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      </div>
      {right}
    </header>
  )
}

/**
 * Карточка-пример: подпись + живой компонент + (опционально) код.
 * Единый вид для всех страниц — так витрина читается как каталог.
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
    <section className={cn("overflow-hidden rounded-[var(--radius-item)] border border-border bg-card", className)}>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-border/60 px-5 py-3">
        <h2 className="font-mono text-sm font-semibold text-foreground">{title}</h2>
        {note && <span className="text-xs text-muted-foreground">{note}</span>}
      </div>
      <div className="p-5">{children}</div>
      {code && (
        <pre className="overflow-x-auto border-t border-border/60 bg-muted/60 px-5 py-3 text-xs leading-relaxed text-muted-foreground">
          <code>{code}</code>
        </pre>
      )}
    </section>
  )
}
