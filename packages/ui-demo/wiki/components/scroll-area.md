---
slug: scroll-area
title: "ScrollArea"
category: "Компоновка"
summary: "Прокручиваемая область с доступной нативной семантикой."
exports: "ScrollArea, ScrollBar"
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
import { ScrollArea } from "@trikern/ui"

export function ScrollAreaExample() {
  return (
    <ScrollArea className="h-48 rounded-xl border p-4">
      {Array.from({ length: 8 }, (_, index) => <p key={index} className="border-b py-2">Событие команды {index + 1}</p>)}
    </ScrollArea>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `ScrollArea.type?`: `"auto" | "hover" | "always" | "scroll"`.
- `ScrollBar.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `ScrollArea`, `ScrollBar`.

### Props компонентов

- `ScrollArea.type?`: `"auto" | "hover" | "always" | "scroll"`.
- `ScrollArea.dir?`: `"ltr" | "rtl"`.
- `ScrollArea.scrollHideDelay?`: `number`.
- `ScrollArea.asChild?`: `boolean`.
- `ScrollBar.forceMount?`: `true`.
- `ScrollBar.orientation?`: `"vertical" | "horizontal"`.
- `ScrollBar.asChild?`: `boolean`.

### Экспорты модуля

- `ScrollArea` — корневой компонент.
- `ScrollBar` — дополнительный публичный экспорт этого модуля.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
