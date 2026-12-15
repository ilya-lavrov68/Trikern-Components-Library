---
slug: item
title: "Item"
category: "Компоновка"
summary: "Семейство компонуемых элементов для повторяющихся списков и настроек."
exports: "Item, ItemGroup, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemSeparator"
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
import { Badge, Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@trikern/ui"

export function ItemExample() {
  return (
    <Item variant="outline"><ItemMedia>TR</ItemMedia><ItemContent><ItemTitle>Проект Trikern</ItemTitle><ItemDescription>Обновлён сегодня</ItemDescription></ItemContent><ItemActions><Badge variant="outline">В работе</Badge></ItemActions></Item>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Item.variant?`: `"default" | "outline" | "muted"`.
- `Item.align?`: `"center" | "start"`.
- `Item.size?`: `"sm" | "md" | "lg"`.
- `ItemMedia.variant?`: `"image" | "default" | "icon"`.

## API

- Экспорты модуля: `Item`, `ItemGroup`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemSeparator`.

### Props компонентов

- `Item.variant?`: `"default" | "outline" | "muted"`.
- `Item.align?`: `"center" | "start"`.
- `Item.size?`: `"sm" | "md" | "lg"`.
- `Item.asChild?`: `boolean`.
- `ItemMedia.variant?`: `"image" | "default" | "icon"`.

### Экспорты модуля

- `Item` — корневой компонент.
- `ItemGroup` — группа элементов.
- `ItemMedia` — медиа-область.
- `ItemContent` — контент.
- `ItemTitle` — заголовок.
- `ItemDescription` — описание.
- `ItemActions` — область действий.
- `ItemSeparator` — разделитель.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
