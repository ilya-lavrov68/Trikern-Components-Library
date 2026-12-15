---
slug: date-picker
title: "DatePicker"
category: "Формы"
summary: "Выбор даты или периода через встроенный календарь Trikern."
exports: "DatePicker, DateRangePicker, DatePickerProps, DateRangePickerProps"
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
import { useState } from "react"
import { DatePicker } from "@trikern/ui"

export function DateExample() {
  const [date, setDate] = useState<Date | undefined>()
  return <DatePicker value={date} onChange={setDate} placeholder="Выберите дату" />
}
```

## Варианты

`DatePicker` выбирает одну дату, `DateRangePicker` — период. Оба используют встроенный календарь и русскую локаль.

## API

- `DatePickerProps`: `value?: Date`, `onChange?: (date: Date | undefined) => void`, `placeholder?: string`, `disabled?: boolean`, `fromDate?: Date`, `toDate?: Date`, `className?: string`.
- `DateRangePickerProps`: `value?: { from: Date | undefined; to?: Date | undefined }` и `onChange?` с тем же диапазоном либо `undefined`; также доступны `placeholder?`, `disabled?` и `className?`.

### Экспорты модуля

- `DatePicker` — выбор одной даты.
- `DateRangePicker` — выбор периода.
- `DatePickerProps` и `DateRangePickerProps` — TypeScript-типы props обоих компонентов.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
