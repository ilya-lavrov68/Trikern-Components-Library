"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * ColorPalette — витрина токенов.
 * Реагирует на переключение светлой/тёмной темы (MutationObserver на .dark).
 */
const SCALE = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

const SEMANTIC = [
  { name: "background", fg: "foreground" },
  { name: "primary", fg: "primary-foreground" },
  { name: "secondary", fg: "secondary-foreground" },
  { name: "accent", fg: "accent-foreground" },
  { name: "muted", fg: "muted-foreground" },
  { name: "destructive", fg: "destructive-foreground" },
  { name: "success", fg: "success-foreground" },
  { name: "warning", fg: "warning-foreground" },
  { name: "info", fg: "info-foreground" },
] as const

function readVar(name: string) {
  if (typeof window === "undefined") return ""
  return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()
}

function useThemeVersion() {
  const [version, setVersion] = React.useState(0)
  React.useEffect(() => {
    const observer = new MutationObserver(() => setVersion((v) => v + 1))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] })
    return () => observer.disconnect()
  }, [])
  return version
}

function Swatch({ token, fgToken, label }: { token: string; fgToken?: string; label?: string }) {
  const version = useThemeVersion()
  const [value, setValue] = React.useState("")
  React.useEffect(() => {
    setValue(readVar(token))
  }, [token, version])

  const swatchStyle: React.CSSProperties = {
    background: `var(--${token})`,
    color: fgToken ? `var(--${fgToken})` : undefined,
  }

  return (
    <div data-slot="swatch" className="overflow-hidden rounded-[var(--radius-item)] border border-border">
      <div className="flex h-16 items-end p-2 text-micro font-medium" style={swatchStyle}>
        {fgToken ? "Aa" : null}
      </div>
      <div className="space-y-0.5 bg-card p-2">
        <p className="text-micro font-medium">{label ?? token}</p>
        <p className="font-mono text-nano text-muted-foreground">{value || "—"}</p>
      </div>
    </div>
  )
}

function ColorPalette({ className }: { className?: string }) {
  return (
    <section data-slot="color-palette" className={cn("space-y-8", className)}>
      <div className="space-y-3">
        <h3 className="font-heading text-h3 font-extrabold tracking-tight">Brand scale</h3>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11">
          {SCALE.map((step) => (
            <Swatch key={step} token={`brand-${step}`} label={String(step)} />
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-heading text-h3 font-extrabold tracking-tight">Semantic</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SEMANTIC.map((c) => (
            <Swatch key={c.name} token={c.name} fgToken={c.fg} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { ColorPalette, Swatch }
