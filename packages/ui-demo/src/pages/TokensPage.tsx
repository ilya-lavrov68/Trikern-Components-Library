import { ColorPalette, Separator, tokens } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const BRAND = [
  ["--primary", "#1957FB", "BrandAccent"],
  ["--accent-active", "#487AFF", "ActiveBrandAccent"],
  ["--primary-foreground", "#FFFFFF", "на акценте"],
  ["--success", "#4ADE80", "success"],
  ["--warning", "#FBBF24", "warning"],
  ["--destructive", "#F87171", "destructive"],
  ["--info", "#8EADFF", "info"],
  ["--on-dark", "#E6E0E9", "on-dark"],
] as const

const RADII = [
  ["micro", "4px", "badge"],
  ["control", "8px", "input"],
  ["item", "12px", "card"],
  ["panel", "20px", "panel"],
  ["pill", "9999px", "button"],
] as const

export default function TokensPage() {
  const scale = tokens.color.scales.primary
  return (
    <div className="grid gap-6">
      <PageHeader title="Токены" hint="Зафиксированы брендбуком. Не хардкодьте цвета — используйте утилиты" />

      <Demo title="Брендовые токены" note="значения из brand/trikern.json" code={`bg-primary · bg-accent-active · text-success`}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND.map(([name, hex, label]) => (
            <div key={name} className="overflow-hidden rounded-[var(--radius-control)] border border-border">
              <div className="h-20" style={{ background: `var(${name})` }} />
              <div className="grid gap-0.5 bg-card p-2">
                <span className="text-xs font-medium">{label}</span>
                <code className="text-[11px] text-muted-foreground">{name}</code>
                <code className="text-[11px] text-muted-foreground">{hex}</code>
              </div>
            </div>
          ))}
        </div>
      </Demo>

      <Demo title="Шкала акцента" note="600 — рабочий оттенок, primary остаётся ровно #1957FB" code="tokens.color.scales.primary">
        <div className="grid gap-2">
          <div className="flex overflow-hidden rounded-[var(--radius-control)]">
            {Object.entries(scale).map(([step, value]) => (
              <div key={step} className="flex-1" style={{ background: value }}>
                <div className="flex h-24 flex-col items-center justify-end pb-2">
                  <span
                    className="text-[10px] font-medium"
                    style={{ color: Number(step) >= 500 ? "#fff" : "#1D192B" }}
                  >
                    {step}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            primary = {tokens.color.primary} · scale[600] = {scale[600]} · шкала построена вокруг бренда
          </p>
        </div>
      </Demo>

      <Demo title="Радиусы" note="роли из Line Launcher" code={`rounded-[var(--radius-item)]`}>
        <div className="flex flex-wrap items-end gap-6">
          {RADII.map(([name, value, role]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div
                className="size-20 border-2 border-primary bg-primary/5"
                style={{ borderRadius: value }}
              />
              <div className="text-center">
                <div className="font-mono text-xs font-medium">{name}</div>
                <div className="text-[11px] text-muted-foreground">{value}</div>
                <div className="text-[11px] text-muted-foreground/70">{role}</div>
              </div>
            </div>
          ))}
        </div>
      </Demo>

      <Separator />

      <Demo title="ColorPalette" note="реагирует на смену темы" code={`<ColorPalette />`}>
        <ColorPalette />
      </Demo>

      <Demo title="Как это подключить" note="порядок важен" code="globals.css">
        <pre className="overflow-x-auto text-xs leading-relaxed">
          <code>{`@import "tailwindcss";        /* всегда первым */
@import "tw-animate-css";     /* анимации оверлеев */
@import "@trikern/ui/styles.css";

/* тёмная тема: класс .dark или data-theme="dark" на <html> */`}</code>
        </pre>
      </Demo>

      <Demo title="Токены из JS" note="для графиков, canvas, инлайна" code={`import { tokens } from "@trikern/ui/tokens"`}>
        <pre className="overflow-x-auto text-xs leading-relaxed">
          <code>{`tokens.color.primary          // "${tokens.color.primary}"
tokens.color.scales.primary[600]
tokens.shape.radius           // "${tokens.shape.radius}"
tokens.a11y.level             // "${tokens.a11y.level}"
tokens.typography.display     // "${tokens.typography.display}"
tokens.typography.heading     // "${tokens.typography.heading}"
tokens.typography.ui          // "${tokens.typography.ui}"
tokens.typography.body        // "${tokens.typography.body}"
tokens.typography.mono        // "${tokens.typography.mono}"`}</code>
        </pre>
      </Demo>
    </div>
  )
}
