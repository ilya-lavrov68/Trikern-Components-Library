import * as React from "react"

import { Badge, Button, cn } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const VARIANTS = ["default", "secondary", "outline", "ghost", "link", "destructive"] as const
const SIZES = ["sm", "md", "lg", "icon"] as const

/** Живой пример: нажали → загрузка → подтверждение. */
function ActionButton() {
  const [state, setState] = React.useState<"idle" | "loading" | "success">("idle")
  return (
    <Button
      loading={state === "loading"}
      success={state === "success"}
      onClick={() => {
        setState("loading")
        // Имитация запроса: 900 мс — типичный ответ API
        setTimeout(() => setState("success"), 900)
        setTimeout(() => setState("idle"), 900 + 1600)
      }}
    >
      {state === "success" ? "Готово" : state === "loading" ? "Отправляем" : "Отправить"}
    </Button>
  )
}

export default function ButtonsPage() {
  return (
    <div className="grid gap-8">
      <PageHeader title="Кнопки и метки" hint="Button — 6 вариантов × 4 размера, Badge — 7 статусов" />

      <Demo title="Button" note="варианты" code={`<Button variant="outline">Действие</Button>`}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
          {VARIANTS.map((v) => {
            // У ghost и link нет ни фона, ни рамки — на сетке они читаются
            // как пустые ячейки. Пунктирный «слот» показывает: здесь кнопка,
            // просто у неё прозрачное состояние по умолчанию.
            const bare = v === "ghost" || v === "link"
            return (
              <div key={v} className="grid justify-items-start gap-2.5">
                <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">{v}</span>
                <div
                  className={
                    bare
                      ? "rounded-[var(--radius-button)] border border-dashed border-border px-3 py-1.5"
                      : undefined
                  }
                >
                  <Button variant={v}>{v === "default" ? "Действие" : v}</Button>
                </div>
              </div>
            )
          })}
        </div>
      </Demo>

      <Demo title="Button" note="размеры" code={`<Button size="lg">Кнопка</Button>`}>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-5">
          {SIZES.map((s) => (
            <div key={s} className="grid justify-items-center gap-2.5">
              <Button size={s} aria-label={s === "icon" ? "Иконка" : undefined}>
                {s === "icon" ? "★" : `size ${s}`}
              </Button>
              <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>
      </Demo>

      <Demo
        title="Button"
        note="состояние — часть API, а не ваша забота"
        code={`<Button loading />\n<Button success>Сохранено</Button>\n<Button disabledReason="Нет прав">Удалить</Button>`}
      >
        <div className="grid gap-6">
          <div className="grid gap-2">
            <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
              живой переход: нажатие → загрузка → подтверждение
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <ActionButton />
              <span className="text-small text-muted-foreground">
                спиннер 900 мс, галочка 1.5 с, затем возврат
              </span>
            </div>
          </div>
          <div className="grid gap-2">
            <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
              disabledReason — причина вместо немого disabled
            </span>
            <div className="flex flex-wrap items-center gap-3 pt-8">
              <Button disabledReason="Нужны права администратора">Удалить проект</Button>
              <Button variant="outline" disabledReason="Сначала сохраните изменения">
                Опубликовать
              </Button>
              <span className="text-small text-muted-foreground">наведите — причина в подсказке</span>
            </div>
          </div>
        </div>
      </Demo>

      <Demo title="Button" note="ширина и disabled" code={`<Button fullWidth>На всю ширину</Button>`}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Button disabled>Отключена</Button>
          <Button variant="outline" disabled>
            Отключена, контур
          </Button>
          <Button variant="outline" className="border-primary text-primary">
            Свои классы поверх
          </Button>
          <Button fullWidth>На всю ширину</Button>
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
          <span className="inline-flex items-center gap-2 text-small text-muted-foreground">
            <Badge variant="success">β</Badge>
            бета-функции
          </span>
        </div>
      </Demo>
    </div>
  )
}
