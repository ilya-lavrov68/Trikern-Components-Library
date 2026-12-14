import { Badge, Button, Separator, Typography } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const VARIANTS = [
  ["display", "Trikern"],
  ["h1", "Заголовок первого уровня"],
  ["h2", "Заголовок второго уровня"],
  ["h3", "Заголовок третьего уровня"],
  ["h4", "Заголовок четвёртого уровня"],
  ["lead", "Лид — вводный абзац, который задаёт тон разделу."],
  ["body", "Обычный текст для интерфейсов и документов. Оптимальная длина строки и межстрочный интервал."],
  ["small", "Мелкий текст — подписи под полями и второстепенные детали."],
  ["muted", "Приглушённый текст для пояснений."],
  ["caption", "Caption · подпись к медиа"],
  ["code", "const ui = \"@trikern/ui\""],
  ["blockquote", "Цитата в брендовом стиле — с акцентной линией слева."],
] as const

/** Роли шрифта: в системе их четыре, у бренда Trikern три семейства. */
const ROLES = [
  {
    role: "display",
    family: "Sora",
    cls: "font-display",
    note: "Витринные заголовки и титулы. Плотный трекинг, крупный кегль.",
  },
  {
    role: "heading",
    family: "Sora",
    cls: "font-heading",
    note: "Заголовки секций. То же семейство, но спокойнее по кеглю.",
  },
  {
    role: "ui",
    family: "Geist",
    cls: "font-ui",
    note: "Кнопки, меню, бейджи, подписи полей — всё, с чем взаимодействуют.",
  },
  {
    role: "sans (текст)",
    family: "Inter",
    cls: "font-sans",
    note: "Основной текст: параграфы, описания, документация.",
  },
  {
    role: "mono",
    family: "Geist Mono",
    cls: "font-mono",
    note: "Код, числа, идентификаторы.",
  },
] as const

export default function TypographyPage() {
  return (
    <div className="grid gap-8">
      <PageHeader title="Типографика" hint="Три роли бренда: Sora · Geist · Inter" />

      <Demo
        title="Роли шрифта"
        note="каждая роль — своя CSS-переменная, переопределяется отдельно"
        code={`--font-display: Sora;\n--font-ui: Geist;\n--font-sans: Inter;`}
      >
        <div className="grid gap-4">
          {ROLES.map((r) => (
            <div key={r.role} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border/40 pb-3 last:border-0 last:pb-0">
              <code className="min-w-[7.5rem] font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {r.role}
              </code>
              <span className={`${r.cls} text-2xl`}>{r.family}</span>
              <span className="text-base text-muted-foreground">{r.note}</span>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button size="sm">Кнопка · Geist</Button>
            <Badge variant="secondary">Бейдж · Geist</Badge>
            <Typography variant="caption">Caption · Geist</Typography>
            <Typography variant="body" className="text-base">А это Inter — текст</Typography>
          </div>
        </div>
      </Demo>

      <Demo title="Все варианты" note="display → Sora, интерфейс → Geist, текст → Inter" code={`<Typography variant="h2">…</Typography>`}>
        <div className="grid gap-5">
          {VARIANTS.map(([variant, sample]) => (
            <div key={variant} className="grid gap-2 border-b border-border/50 pb-4 last:border-0 last:pb-0">
              <code className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{variant}</code>
              <Typography variant={variant}>{sample}</Typography>
            </div>
          ))}
        </div>
      </Demo>

      <Demo title="Шкала размеров" note="как ведёт себя на узком экране" code="display → h1 → h2">
        <div className="grid gap-3">
          <Typography variant="display">Display</Typography>
          <Typography variant="h1">H1 — заголовок страницы</Typography>
          <Typography variant="h2">H2 — крупный раздел</Typography>
          <Typography variant="h3">H3 — подраздел</Typography>
          <Typography variant="h4">H4 — блок</Typography>
        </div>
      </Demo>

      <Separator />

      <Demo title="В реальном контенте" note="заголовок, лид, тело, цитата" code="композиция вариантов">
        <article className="grid max-w-2xl gap-4">
          <Typography variant="h2">Дизайн-система, написанная руками</Typography>
          <Typography variant="lead">
            Каждый компонент написан под бренд. Генерации нет — поэтому нет и расхождений между
            документацией и кодом.
          </Typography>
          <Typography variant="body">
            Исходник лежит в packages/ui/src и правится напрямую. Визуальный язык — холодный
            монохром и один герой-цвет: интерфейс не превращается в радугу, а внимание достаётся
            главному действию. Скорость отклика держится токенами движения, а не привычкой.
          </Typography>
          <Typography variant="blockquote">
            Если документация и код живут отдельно, они обязательно разойдутся.
          </Typography>
          <Typography variant="caption">Последнее обновление · v0.1.0</Typography>
        </article>
      </Demo>
    </div>
  )
}
