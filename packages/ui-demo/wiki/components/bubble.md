---
slug: bubble
title: "Bubble"
category: "AI и сообщения"
summary: "Одно сообщение в разговоре с телом и метаданными."
exports: "Bubble, BubbleContent, BubbleMeta"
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
import { Bubble, BubbleContent, BubbleMeta } from "@trikern/ui"

export function BubbleExample() {
  return (
    <div className="flex flex-col gap-3">
      <Bubble align="start"><BubbleContent>Привет! Макет готов.</BubbleContent><BubbleMeta>Анна · 10:42</BubbleMeta></Bubble>
      <Bubble align="end" variant="primary"><BubbleContent>Отлично, спасибо.</BubbleContent><BubbleMeta>Вы · 10:44</BubbleMeta></Bubble>
    </div>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Bubble.variant?`: `"default" | "primary" | "muted"`.
- `Bubble.align?`: `"end" | "start"`.
- `BubbleContent.variant?`: `"default" | "primary" | "muted"`.
- `BubbleContent.align?`: `"end" | "start"`.

## API

- Экспорты модуля: `Bubble`, `BubbleContent`, `BubbleMeta`.

### Props компонентов

- `Bubble.variant?`: `"default" | "primary" | "muted"`.
- `Bubble.align?`: `"end" | "start"`.
- `BubbleContent.variant?`: `"default" | "primary" | "muted"`.
- `BubbleContent.align?`: `"end" | "start"`.

### Экспорты модуля

- `Bubble` — корневой компонент.
- `BubbleContent` — контент.
- `BubbleMeta` — метаданные.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
