import { useMemo, useState, type CSSProperties } from "react"
import { Link } from "react-router-dom"
import { Contrast } from "lucide-react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { Field, FieldLabel } from "@trikern/ui/components/field"
import { Input } from "@trikern/ui/components/input"
import { Progress } from "@trikern/ui/components/progress"
import { Switch } from "@trikern/ui/components/switch"
import { CodePanel } from "@/components/code-panel"

const palettes = [
  {
    id: "zinc",
    name: "Zinc",
    label: "Спокойная основа",
    primary: "oklch(0% 0 0)",
    foreground: "oklch(0.985 0 0)",
    ring: "oklch(0.708 0 0)",
    preview: "#000000",
    charts: [
      "var(--color-blue-300)",
      "var(--color-blue-500)",
      "var(--color-blue-600)",
      "var(--color-blue-700)",
      "var(--color-blue-800)",
    ],
  },
  {
    id: "slate",
    name: "Slate",
    label: "Нейтральная палитра",
    primary: "oklch(0.28 0.04 257.3)",
    foreground: "oklch(0.98 0.01 257.3)",
    ring: "oklch(0.55 0.04 257.3)",
    preview: "#475569",
    charts: [
      "oklch(0.83 0.06 257.3)",
      "oklch(0.71 0.07 257.3)",
      "oklch(0.59 0.06 257.3)",
      "oklch(0.47 0.05 257.3)",
      "oklch(0.35 0.04 257.3)",
    ],
  },
  {
    id: "blue",
    name: "Blue",
    label: "Сдержанный контраст",
    primary: "oklch(0.48 0.16 257)",
    foreground: "oklch(0.99 0 0)",
    ring: "oklch(0.67 0.15 257)",
    preview: "#315fbc",
    charts: [
      "oklch(0.83 0.10 250)",
      "oklch(0.72 0.13 252)",
      "oklch(0.61 0.15 255)",
      "oklch(0.51 0.16 258)",
      "oklch(0.42 0.14 260)",
    ],
  },
  {
    id: "violet",
    name: "Violet",
    label: "Выразительный акцент",
    primary: "oklch(0.48 0.18 294)",
    foreground: "oklch(0.99 0 0)",
    ring: "oklch(0.68 0.17 294)",
    preview: "#7045bb",
    charts: [
      "oklch(0.84 0.10 295)",
      "oklch(0.73 0.14 295)",
      "oklch(0.62 0.17 294)",
      "oklch(0.51 0.18 294)",
      "oklch(0.42 0.16 294)",
    ],
  },
  {
    id: "rose",
    name: "Rose",
    label: "Тёплый характер",
    primary: "oklch(0.49 0.15 16)",
    foreground: "oklch(0.99 0 0)",
    ring: "oklch(0.68 0.14 16)",
    preview: "#b5495d",
    charts: [
      "oklch(0.84 0.09 12)",
      "oklch(0.73 0.12 14)",
      "oklch(0.62 0.14 16)",
      "oklch(0.52 0.15 18)",
      "oklch(0.43 0.13 20)",
    ],
  },
]

export function ThemesPage() {
  const [selected, setSelected] = useState("zinc")
  const current = useMemo(
    () => palettes.find((palette) => palette.id === selected) ?? palettes[0],
    [selected]
  )
  const themeStyle = {
    "--primary": current.primary,
    "--primary-foreground": current.foreground,
    "--ring": current.ring,
    "--chart-1": current.charts[0],
    "--chart-2": current.charts[1],
    "--chart-3": current.charts[2],
    "--chart-4": current.charts[3],
    "--chart-5": current.charts[4],
  } as CSSProperties
  const css = `:root {\n  --primary: ${current.primary};\n  --primary-foreground: ${current.foreground};\n  --ring: ${current.ring};\n  --chart-1: ${current.charts[0]};\n  --chart-2: ${current.charts[1]};\n  --chart-3: ${current.charts[2]};\n  --chart-4: ${current.charts[3]};\n  --chart-5: ${current.charts[4]};\n}`

  return (
    <div className="site-container py-10 sm:py-14">
      <header className="max-w-3xl border-b pb-6">
        <p className="text-sm text-muted-foreground">Trikern UI / Дизайн</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Темы
        </h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Настройте CSS-токены shadcn/ui и проверьте цвета на компонентах Base
          UI.
        </p>
      </header>

      <div className="mt-8 grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)] [&>*]:min-w-0">
        <section className="grid min-w-0 content-start gap-6 [&>*]:min-w-0">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold">
                Цветовая палитра
              </h2>
              <Badge variant="outline">{palettes.length} пресетов</Badge>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              Выберите акцентный цвет. Предпросмотр и значения токенов обновятся
              сразу.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {palettes.map((palette) => (
              <button
                key={palette.id}
                type="button"
                onClick={() => setSelected(palette.id)}
                aria-pressed={selected === palette.id}
                className={`group/palette flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${selected === palette.id ? "border-primary bg-muted/50" : "hover:border-ring/50"}`}
              >
                <span
                  className="flex size-10 items-center justify-center rounded-lg border"
                  style={{ backgroundColor: palette.preview }}
                >
                  <span className="size-3 rounded-full border border-white/80 bg-white/80" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {palette.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {palette.label}
                  </span>
                </span>
                {selected === palette.id && (
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold">
              Токены темы
            </h2>
            <CodePanel code={css} title="globals.css" language="css" />
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-lg font-semibold">
                Живой предпросмотр
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Варианты компонентов на палитре {current.name}
              </p>
            </div>
            <Badge variant="secondary">{current.id}</Badge>
          </div>
          <div
            className="rounded-xl border bg-muted/20 p-3 sm:p-5"
            style={themeStyle}
          >
            <Card className="mx-auto max-w-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="gap-1.5">
                    <span className="size-1.5 rounded-full bg-primary-foreground/80" />
                    В работе
                  </Badge>
                  <Switch defaultChecked aria-label="Уведомления" />
                </div>
                <CardTitle className="mt-4 text-xl">Запуск продукта</CardTitle>
                <CardDescription>
                  Настройте компоненты так, чтобы они отражали ваш бренд.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span>Готовность проекта</span>
                    <span className="text-muted-foreground">72%</span>
                  </div>
                  <Progress value={72} aria-label="Готовность проекта" />
                </div>
                <Field>
                  <FieldLabel>Email команды</FieldLabel>
                  <Input placeholder="team@example.com" />
                </Field>
                <div className="flex flex-wrap gap-2">
                  <Button>Сохранить</Button>
                  <Button variant="outline">Предпросмотр</Button>
                  <Button variant="ghost">Отмена</Button>
                </div>
              </CardContent>
              <CardFooter className="justify-between border-t">
                <span className="text-xs text-muted-foreground">
                  Автосохранение включено
                </span>
                <Button
                  size="icon-sm"
                  variant="outline"
                  aria-label="Показать контраст"
                >
                  <Contrast className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
          <div
            className="mt-3 grid grid-cols-5 gap-2"
            aria-label="Цвета графиков темы"
          >
            {current.charts.map((color, index) => (
              <div key={color} className="grid gap-1.5">
                <span
                  className="h-8 rounded-md border"
                  style={{ backgroundColor: color }}
                />
                <span className="text-center font-mono text-[9px] text-muted-foreground">
                  chart-{index + 1}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border p-4">
            <h3 className="text-sm font-semibold">Светлая и тёмная темы</h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Установите CSS-переменные для :root и .dark. Переключатель темы в
              шапке меняет оформление сайта, сохраняя выбранную системную
              настройку.
            </p>
            <Link
              to="/docs/theming"
              className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Подробнее о темизации
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
