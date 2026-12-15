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
        <h1 className="font-heading text-h1 font-extrabold tracking-tight md:text-display">{title}</h1>
        <p className="mt-1 text-base text-muted-foreground">{hint}</p>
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
    <section
      className={cn(
        "flex flex-col overflow-hidden rounded-[var(--radius-item)] border border-border bg-card",
        className,
      )}
    >
      {/* Шапка: имя компонента моноширинным — так оно читается как код,
          а подпись рядом поясняет, что именно демонстрируется. */}
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 px-6 pb-4 pt-5">
        <h2 className="font-mono text-small font-semibold text-foreground">{title}</h2>
        {note && <span className="text-micro text-muted-foreground">{note}</span>}
      </div>
      {/* Поле примеров. Рамка сверху и снизу отделяет «сцену» от текста —
          компонент живёт внутри своего пространства, как в документации.
          Сцена растягивается на всю высоту карточки: в парных демо пустота
          уходит в неё, а не остаётся белым пятном под кодом. */}
      <div className="flex-1 border-y border-border/70 bg-[color-mix(in_oklab,var(--muted)_45%,var(--card))] px-6 py-8">
        {children}
      </div>
      {code && (
        <pre className="overflow-x-auto bg-muted/90 px-6 py-4 font-mono text-micro leading-relaxed text-muted-foreground">
          <code>{code}</code>
        </pre>
      )}
    </section>
  )
}
