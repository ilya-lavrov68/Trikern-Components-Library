---
slug: select
title: "Select"
category: "Формы"
summary: "Выбор значения из списка на базе Radix."
exports: "Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@trikern/ui"

export function SelectExample() {
  return (
    <Select defaultValue="designer">
      <SelectTrigger><SelectValue placeholder="Выберите роль" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="designer">Дизайнер</SelectItem>
        <SelectItem value="engineer">Инженер</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `SelectContent.align?`: `"center" | "end" | "start"`.
- `SelectContent.side?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectSeparator`, `SelectTrigger`, `SelectValue`.

### Props компонентов

- `Select.open?`: `boolean`.
- `Select.defaultOpen?`: `boolean`.
- `Select.onOpenChange?`: `callback`.
- `Select.dir?`: `"ltr" | "rtl"`.
- `Select.name?`: `string`.
- `Select.disabled?`: `boolean`.
- `Select.required?`: `boolean`.
- `Select.value?`: `string`.
- `Select.defaultValue?`: `string`.
- `Select.onValueChange?`: `callback`.
- `SelectContent.forceMount?`: `true`.
- `SelectContent.asChild?`: `boolean`.
- `SelectContent.align?`: `"center" | "end" | "start"`.
- `SelectContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `SelectContent.sideOffset?`: `number`.
- `SelectContent.alignOffset?`: `number`.
- `SelectGroup.asChild?`: `boolean`.
- `SelectItem.value`: `string`.
- `SelectItem.disabled?`: `boolean`.
- `SelectItem.asChild?`: `boolean`.
- `SelectLabel.asChild?`: `boolean`.
- `SelectSeparator.asChild?`: `boolean`.
- `SelectTrigger.asChild?`: `boolean`.
- `SelectValue.placeholder?`: `ReactNode`.
- `SelectValue.asChild?`: `boolean`.

### Экспорты модуля

- `Select` — корневой компонент.
- `SelectContent` — контент.
- `SelectGroup` — группа элементов.
- `SelectItem` — элемент группы.
- `SelectLabel` — подпись.
- `SelectSeparator` — разделитель.
- `SelectTrigger` — триггер.
- `SelectValue` — составная часть (Value).

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
