import * as React from "react"
import { Button, ColorPalette, Separator, cn, tokens } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

/**
 * Токены бренда. Цвет не дублируется в коде витрины: подпись читается из
 * живого CSS-переменной через getComputedStyle. Раньше здесь лежали
 * зашитые hex'ы — после смены палитры витрина продолжила показывать
 * старые (#F87171 вместо #CA2C2F), и это было видно только глазами.
 */
const BRAND = [
  ["--primary", "BrandAccent"],
  ["--accent-active", "ActiveBrandAccent"],
  ["--primary-foreground", "на акценте"],
  ["--success", "success"],
  ["--warning", "warning"],
  ["--destructive", "destructive"],
  ["--info", "info"],
  ["--on-dark", "on-dark"],
] as const

const RADII = [
  ["micro", "4px", "бейдж"],
  ["control", "8px", "поле"],
  ["item", "12px", "карточка"],
  ["inner", "16px", "пункт в меню"],
  ["panel", "20px", "панель"],
  ["pill", "9999px", "кнопка"],
] as const

/**
 * Карточка токена: плашка красится живой переменной, а подпись показывает
 * и нормализованное значение (браузер сам переводит oklch в rgb/hex).
 */
function TokenCard({ name, label }: { name: string; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [value, setValue] = React.useState("—")

  React.useEffect(() => {
    if (!ref.current) return
    const read = () =>
      setValue(getComputedStyle(ref.current!).getPropertyValue(name).trim() || "—")
    read()
    // Тема и пресеты меняют атрибуты на <html> — перечитываем значения.
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-accent", "data-shape"],
    })
    return () => observer.disconnect()
  }, [name])

  return (
    <div className="overflow-hidden rounded-[var(--radius-control)] border border-border">
      <div ref={ref} className="h-20" style={{ background: `var(${name})` }} />
      <div className="grid gap-0.5 bg-card p-2">
        <span className="text-micro font-medium">{label}</span>
        <code className="text-nano text-muted-foreground">{name}</code>
        <code className="text-nano text-muted-foreground">{value}</code>
      </div>
    </div>
  )
}

export default function TokensPage() {
  const scale = tokens.color.scales.primary
  const [accentPreset, setAccentPreset] = React.useState<"brand" | "violet" | "forest">("brand")
  const [shapePreset, setShapePreset] = React.useState<"brand" | "sharp" | "soft">("brand")

  React.useEffect(() => {
    const root = document.documentElement
    const previousAccent = root.getAttribute("data-accent")
    const previousShape = root.getAttribute("data-shape")
    const apply = (name: string, value: string) =>
      value === "brand" ? root.removeAttribute(name) : root.setAttribute(name, value)
    const restore = (name: string, value: string | null) =>
      value === null ? root.removeAttribute(name) : root.setAttribute(name, value)

    apply("data-accent", accentPreset)
    apply("data-shape", shapePreset)
    return () => {
      restore("data-accent", previousAccent)
      restore("data-shape", previousShape)
    }
  }, [accentPreset, shapePreset])

  return (
    <div className="grid gap-8">
      <PageHeader title="Токены" hint="Значения читаются из живых CSS-переменных темы. Не хардкодьте цвета — используйте утилиты" />

      <Demo title="Брендовые токены" note="значение — из getComputedStyle, тема переключаема" code={`bg-primary  bg-accent-active  text-success`}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND.map(([name, label]) => (
            <TokenCard key={name} name={name} label={label} />
          ))}
        </div>
      </Demo>

      <Demo title="Шкала акцента" note="базовая шкала Trikern; CSS-пресеты ниже переопределяют только primary" code="tokens.color.scales.primary">
        <div className="grid gap-2">
          <div className="flex overflow-hidden rounded-[var(--radius-control)]">
            {Object.entries(scale).map(([step, value]) => (
              <div key={step} className="flex-1" style={{ background: value }}>
                <div className="flex h-24 flex-col items-center justify-end pb-2">
                  <span
                    className="text-[10px] font-medium"
                    style={{ color: Number(step) >= 500 ? "var(--primary-foreground)" : "var(--foreground)" }}
                  >
                    {step}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-micro text-muted-foreground">
            primary = {tokens.color.primary}, scale[600] = {scale[600]}; шкала построена вокруг бренда
          </p>
        </div>
      </Demo>

      <Demo
        title="CSS-пресеты"
        note="атрибуты на html меняют токены, компоненты остаются теми же"
        code={`<html data-accent="violet" data-shape="soft">`}
      >
        <div className="grid gap-5">
          <div className="grid gap-2">
            <span className="text-micro font-medium">Primary-палитра</span>
            <div role="group" aria-label="Primary-палитра" className="flex flex-wrap gap-2">
              {([
                ["brand", "Trikern"],
                ["violet", "Violet"],
                ["forest", "Forest"],
              ] as const).map(([value, label]) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={accentPreset === value ? "default" : "outline"}
                  aria-pressed={accentPreset === value}
                  onClick={() => setAccentPreset(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <span className="text-micro font-medium">Форма</span>
            <div role="group" aria-label="Форма компонентов" className="flex flex-wrap gap-2">
              {([
                ["brand", "Trikern"],
                ["sharp", "Sharp"],
                ["soft", "Soft"],
              ] as const).map(([value, label]) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={shapePreset === value ? "default" : "outline"}
                  aria-pressed={shapePreset === value}
                  onClick={() => setShapePreset(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-[var(--radius-item)] border border-border bg-card p-4">
            <Button>Создать проект</Button>
            <Button variant="outline">Настройки</Button>
            <span className="rounded-[var(--radius-control)] border border-border px-3 py-2 text-small">
              Образец поверхности
            </span>
          </div>
          <code className="text-micro text-muted-foreground">
            data-accent="{accentPreset === "brand" ? "(brand)" : accentPreset}" /
            data-shape="{shapePreset === "brand" ? "(brand)" : shapePreset}"
          </code>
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
                <div className="font-mono text-micro font-medium">{name}</div>
                <div className="text-nano text-muted-foreground">{value}</div>
                <div className="text-nano text-muted-foreground/70">{role}</div>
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
        <pre className="overflow-x-auto text-micro leading-relaxed">
          <code>{`@import "tailwindcss";        /* всегда первым */
@import "tw-animate-css";     /* анимации оверлеев */
@import "@trikern/ui/styles.css";

/* тёмная тема: класс .dark или data-theme="dark" на <html> */`}</code>
        </pre>
      </Demo>

      <Demo
        title="Глубина"
        note="теней нет — вложенность показывается светлотой и границей"
        code={`--surface-container   /* панель */\nborder               /* граница 1px */`}
      >
        <div className="grid gap-4">
          <p className="max-w-2xl text-small text-muted-foreground">
            Тень на интерфейсном элементе работает только на одном фоне: на светлом читается,
            на тёмном исчезает. Поэтому её нет ни у кнопок, ни у меню, ни у карточек. Вложенность
            показывают три вещи: светлота поверхности, граница в 1px и цвет действия.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["--background", "фон страницы", "bg-background"],
              ["--surface-container", "панель, поповер", "bg-[var(--surface-container)]"],
              ["--card", "карточка", "bg-card"],
            ].map(([token, role, cls]) => (
              <div key={token} className="grid gap-2">
                <div className={cn("grid h-16 place-items-center rounded-[var(--radius-item)] border border-border", cls)}>
                  <span className="font-mono text-nano text-muted-foreground">{token}</span>
                </div>
                <span className="text-micro text-muted-foreground">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </Demo>

      <Demo title="Токены из JS" note="для графиков, canvas, инлайна" code={`import { tokens } from "@trikern/ui/tokens"`}>
        <pre className="overflow-x-auto text-micro leading-relaxed">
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
