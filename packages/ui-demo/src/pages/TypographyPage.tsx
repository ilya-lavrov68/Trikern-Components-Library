import { Separator, Typography } from "@trikern/ui"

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

export default function TypographyPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Типографика" hint="12 вариантов Typography на базе шрифтов брендбука" />

      <Demo title="Все варианты" note="font-heading для display и заголовков" code={`<Typography variant="h2">…</Typography>`}>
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
          <Typography variant="h2">Дизайн-система без расхождений</Typography>
          <Typography variant="lead">
            Компоненты, токены и логотип собраны из одного источника — генератора брендбука.
          </Typography>
          <Typography variant="body">
            Пакет собирается из тех же шаблонов, что и генератор, поэтому код в приложении и код в
            брендбуке — один и тот же. Это снимает главную проблему дизайн-систем: расхождение между
            документацией и реализацией.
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
