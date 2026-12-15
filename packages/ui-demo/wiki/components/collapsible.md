---
slug: collapsible
title: "Collapsible"
category: "Компоновка"
summary: "Раскрываемая область с управляемым состоянием."
exports: "Collapsible, CollapsibleTrigger, CollapsibleContent"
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@trikern/ui"

export function CollapsibleExample() {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>Настройки проекта</CollapsibleTrigger>
      <CollapsibleContent>Доступы, участники и уведомления</CollapsibleContent>
    </Collapsible>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`.

### Props компонентов

- `Collapsible.defaultOpen?`: `boolean`.
- `Collapsible.open?`: `boolean`.
- `Collapsible.disabled?`: `boolean`.
- `Collapsible.onOpenChange?`: `callback`.
- `Collapsible.asChild?`: `boolean`.
- `CollapsibleTrigger.asChild?`: `boolean`.
- `CollapsibleContent.forceMount?`: `true`.
- `CollapsibleContent.asChild?`: `boolean`.

### Экспорты модуля

- `Collapsible` — корневой компонент.
- `CollapsibleTrigger` — триггер.
- `CollapsibleContent` — контент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
