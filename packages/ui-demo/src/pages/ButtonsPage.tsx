import { Badge, Button, cn } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const VARIANTS = ["default", "secondary", "outline", "ghost", "link", "destructive"] as const
const SIZES = ["sm", "md", "lg", "icon"] as const

export default function ButtonsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Кнопки и метки" hint="Button — 6 вариантов × 4 размера, Badge — 7 статусов" />

      <Demo title="Button" note="варианты" code={`<Button variant="outline">Действие</Button>`}>
        <div className="grid gap-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {VARIANTS.map((v) => (
              <div key={v} className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-mono text-xs text-muted-foreground">{v}</span>
                <Button variant={v}>{v === "default" ? "Действие" : v}</Button>
              </div>
            ))}
          </div>
        </div>
      </Demo>

      <Demo title="Button" note="размеры" code={`<Button size="lg">Кнопка</Button>`}>
        <div className="flex flex-wrap items-end gap-3">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <Button size={s} aria-label={s === "icon" ? "Иконка" : undefined}>
                {s === "icon" ? "★" : `size ${s}`}
              </Button>
              <span className="font-mono text-xs text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>
      </Demo>

      <Demo title="Button" note="состояния" code={`<Button fullWidth>На всю ширину</Button>`}>
        <div className="grid max-w-md gap-3">
          <Button fullWidth>На всю ширину</Button>
          <Button disabled>Отключена</Button>
          <Button variant="outline" className="border-primary text-primary">
            Свои классы поверх
          </Button>
        </div>
      </Demo>

      <Demo title="Badge" note="7 статусов, включая семантические" code={`<Badge variant="success">готово</Badge>`}>
        <div className="flex flex-wrap items-center gap-2">
          {(["default", "secondary", "outline", "success", "warning", "destructive", "info"] as const).map((v) => (
            <Badge key={v} variant={v}>
              {v}
            </Badge>
          ))}
        </div>
      </Demo>

      <Demo title="Совместно" note="кнопка с меткой, как в интерфейсе" code={`<Button>Релиз <Badge>new</Badge></Button>`}>
        <div className="flex flex-wrap items-center gap-3">
          <Button className="gap-2">
            Выпустить <Badge variant="secondary">v0.1</Badge>
          </Button>
          <span className={cn("text-sm text-muted-foreground")}>
            <Badge variant="success">β</Badge> — бета-функции
          </span>
        </div>
      </Demo>
    </div>
  )
}
