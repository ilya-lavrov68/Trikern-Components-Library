import { AltArrowRightIcon } from "@solar-icons/react/linear"
import { Badge, BrandMark, BrandSection, Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@trikern/ui"

import { NAV } from "../lib/nav"
import { navigate } from "../lib/ui"

// Не «90%+ довольны»: только то, что можно пересчитать в репозитории.
const STATS = [
  { value: "71", label: "компонентов" },
  { value: "326", label: "экспортов" },
  { value: "83", label: "тестов" },
]

const FEATURES = [
  {
    title: "Один герой-цвет",
    body: "Акцент #1957FB — единственный. Нейтрали в светлой теме собраны вокруг hue 264, в тёмной — чистые нейтрали без цветного подтона.",
  },
  {
    title: "Скорость — часть дизайна",
    body: "Шкала движения 90 / 140 / 200 / 280 мс. Кнопка не едет и не сжимается при нажатии — состояние видно цветом. Медленнее 300 мс не бывает ничего.",
  },
  {
    title: "Без ванильных контролов",
    body: "Свои поля выбора на Radix, брендовые скроллбары. Нативный select из библиотеки удалён — системных роллеров в интерфейсе нет.",
  },
  {
    title: "Градиент на hazeglow",
    body: "Свой GLSL не пишем: фон рисует hazeglow по конфигу из его генератора, а BrandShader разворачивает share-строку и держит стабильный API.",
  },
]

export default function Home() {
  return (
    <div className="grid gap-8">
      <BrandSection className="rounded-[var(--radius-panel)]">
        <div className="grid gap-8">
          <div className="flex flex-wrap items-center gap-5">
            <BrandMark size={72} />
            <div>
              <h1 className="font-heading text-display font-extrabold tracking-tight text-white">Trikern UI</h1>
              <p className="mt-1 text-base text-white/75">
                Дизайн-система: компоненты, токены, логотип и живой градиент
              </p>
            </div>
          </div>
          {/* На градиенте обычные тона не читаются — используем on-strong */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="on-strong">v0.1.0</Badge>
            <Badge variant="on-strong">React 18 / 19</Badge>
            <Badge variant="on-strong">Tailwind v4</Badge>
            <Badge variant="on-strong">Radix UI</Badge>
            <Badge variant="on-strong">MIT</Badge>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => navigate("buttons")}>
              Смотреть компоненты
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate("tokens")}>
              Токены бренда
            </Button>
          </div>
        </div>
      </BrandSection>

      {/* Не ряд одинаковых плиток: число и подпись в одну строку, как
          строка фактов. Четыре равные карточки — тот самый шаблон,
          который читается как сгенерированный. */}
      <dl className="flex flex-wrap items-baseline gap-x-10 gap-y-3 border-y border-border py-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-baseline gap-2">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-heading text-h2 font-bold tracking-tight text-foreground tabular-nums">
              {s.value}
            </dd>
            <dd className="text-micro text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </dl>

      <div>
        <h2 className="mb-4 font-heading text-h2 font-semibold">Установка</h2>
        <Card>
          <CardContent className="pt-6">
            <pre className="overflow-x-auto text-base">
              <code>{`# пакета в npm пока нет — ставится тарболлом
npm i ./packages/ui/trikern-ui-0.1.0.tgz

# в CSS, после tailwindcss
@import "tailwindcss";
@import "@trikern/ui/styles.css";

# в коде
import { Button, Card, BrandMark } from "@trikern/ui";`}</code>
            </pre>
          </CardContent>
        </Card>
      </div>

      {/* Асимметрия намеренная: первая фича — широкая, остальные три
          обычные. Ряд из одинаковых карточек читается как шаблон. */}
      <div className="grid gap-4 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Card key={f.title} variant="default" padding="normal" className={i === 0 ? "md:col-span-3" : undefined}>
            <CardHeader>
              <CardTitle className={i === 0 ? "text-h2" : "text-h3"}>{f.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-muted-foreground">{f.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator />

      <div>
        <h2 className="mb-4 font-heading text-h2 font-semibold">Разделы</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV.filter((n) => n.id !== "home").map((n) => (
            <button
              key={n.id}
              onClick={() => navigate(n.id)}
              className="group rounded-[var(--radius-item)] border border-border bg-card p-4 text-left motion-safe:transition-all hover:border-[color-mix(in_oklab,var(--border)_55%,var(--foreground))] hover:bg-accent/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold group-hover:text-foreground">{n.title}</span>
                <AltArrowRightIcon
                  aria-hidden
                  className="size-4 text-muted-foreground motion-safe:transition-transform group-hover:translate-x-0.5"
                />
              </div>
              <div className="mt-1 text-micro text-muted-foreground">{n.description}</div>
              <div className="mt-2 font-mono text-nano text-muted-foreground/70">{n.components.join(", ")}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
