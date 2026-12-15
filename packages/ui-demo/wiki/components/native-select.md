---
slug: native-select
title: "NativeSelect"
category: "Формы"
summary: "Нативный select для короткого списка без поиска и сложной логики."
exports: "NativeSelect, NativeSelectOptGroup, NativeSelectOption"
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
import { NativeSelect, NativeSelectOption } from "@trikern/ui"

export function NativeSelectExample() {
  return (
    <NativeSelect defaultValue="fi" aria-label="Страна">
      <NativeSelectOption value="fi">Финляндия</NativeSelectOption>
      <NativeSelectOption value="se">Швеция</NativeSelectOption>
    </NativeSelect>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption`.

### Props компонентов

- `NativeSelect.containerClassName?`: `string`.

### Экспорты модуля

- `NativeSelect` — корневой компонент.
- `NativeSelectOptGroup` — составная часть (OptGroup).
- `NativeSelectOption` — вариант выбора.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
