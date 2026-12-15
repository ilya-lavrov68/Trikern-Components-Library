---
slug: combobox
title: "Combobox"
category: "Формы"
summary: "Выбор из длинного списка с поиском по вариантам."
exports: "Combobox, ComboboxOption, ComboboxProps"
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
import { Combobox } from "@trikern/ui"

const options = [
  { value: "ru", label: "Россия" },
  { value: "fi", label: "Финляндия" },
]

export function ComboboxExample() {
  return <Combobox options={options} placeholder="Выберите страну" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- `options: ComboboxOption[]` — список `{ value: string; label: string; disabled?: boolean }`; `value?: string`, `onChange?: (value: string) => void`.
- `placeholder?`, `searchPlaceholder?`, `emptyText?`: `string`; `disabled?`: `boolean`; `className?`: `string`.
- `ComboboxOption` и `ComboboxProps` — публичные TypeScript-типы данных и props.

### Экспорты модуля

- `Combobox` — корневой компонент.
- `ComboboxOption` — тип элемента списка.
- `ComboboxProps` — TypeScript-тип props компонента.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
