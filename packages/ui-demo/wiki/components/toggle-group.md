---
slug: toggle-group
title: "ToggleGroup"
category: "Действия"
summary: "Группа переключаемых действий с выбором одного или нескольких."
exports: "ToggleGroup, ToggleGroupItem"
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
import { ToggleGroup, ToggleGroupItem } from "@trikern/ui"

export function ToggleGroupExample() {
  return (
    <ToggleGroup type="single" defaultValue="grid" aria-label="Вид списка">
      <ToggleGroupItem value="grid" aria-label="Сетка">Сетка</ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="Список">Список</ToggleGroupItem>
    </ToggleGroup>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `ToggleGroup.type`: `"single" | "multiple"`.
- `ToggleGroup.orientation?`: `"vertical" | "horizontal"`.
- `ToggleGroupItem.variant?`: `"default" | "outline"`.
- `ToggleGroupItem.size?`: `"sm" | "md" | "lg"`.

## API

- Экспорты модуля: `ToggleGroup`, `ToggleGroupItem`.

### Props компонентов

- `ToggleGroup.defaultValue?`: `string | string[]`.
- `ToggleGroup.dir?`: `"ltr" | "rtl"`.
- `ToggleGroup.asChild?`: `boolean`.
- `ToggleGroup.disabled?`: `boolean`.
- `ToggleGroup.type`: `"single" | "multiple"`.
- `ToggleGroup.value?`: `string | string[]`.
- `ToggleGroup.orientation?`: `"vertical" | "horizontal"`.
- `ToggleGroup.loop?`: `boolean`.
- `ToggleGroup.onValueChange?`: `callback`.
- `ToggleGroupItem.asChild?`: `boolean`.
- `ToggleGroupItem.value`: `string`.
- `ToggleGroupItem.variant?`: `"default" | "outline"`.
- `ToggleGroupItem.size?`: `"sm" | "md" | "lg"`.

### Экспорты модуля

- `ToggleGroup` — корневой компонент.
- `ToggleGroupItem` — элемент группы.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
