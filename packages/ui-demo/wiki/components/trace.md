---
slug: trace
title: "Trace"
category: "AI и сообщения"
summary: "Сворачиваемая трассировка шагов и вызовов инструментов."
exports: "Trace, TraceHeader, TraceStep"
---

## Установка

Пока пакет не опубликован в npm, соберите архив из монорепозитория и подключите стили библиотеки:

```bash
npm pack -w @trikern/ui
npm install /path/to/trikern-ui-0.1.0.tgz

# В точке входа приложения
import "@trikern/ui/styles.css"
```

## Пример

```tsx
import { Trace, TraceHeader, TraceStep } from "@trikern/ui"

export function TraceExample() {
  return (
    <Trace defaultOpen><TraceHeader>Вызов инструмента · 180 мс</TraceHeader>
      <TraceStep status="done" title="Поиск завершён" />
    </Trace>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Trace`, `TraceHeader`, `TraceStep`.

### Props компонентов

- `Trace.defaultOpen?`: `boolean`.
- `TraceStep.title`: `string`.
- `TraceStep.status?`: `"done" | "running" | "error" | "pending"`.
- `TraceStep.detail?`: `string`.
- `TraceStep.duration?`: `string`.

### Экспорты модуля

- `Trace` — корневой компонент.
- `TraceHeader` — шапка.
- `TraceStep` — шаг или статус.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
