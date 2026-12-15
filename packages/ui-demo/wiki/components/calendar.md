---
slug: calendar
title: "Calendar"
category: "Формы"
summary: "Календарная сетка с клавиатурной навигацией и доступными состояниями."
exports: "Calendar"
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
import { Calendar } from "@trikern/ui"

export function CalendarExample() {
  return <Calendar mode="single" autoFocus />
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Calendar.mode?`: `"single" | "multiple" | "range"`.

## API

- Экспорты модуля: `Calendar`.

### Props компонентов

- `Calendar.mode?`: `"single" | "multiple" | "range"`.
- `Calendar.required?`: `boolean`.
- `Calendar.defaultMonth?`: `Date`.
- `Calendar.numberOfMonths?`: `number`.
- `Calendar.fromDate?`: `Date`.
- `Calendar.toDate?`: `Date`.
- `Calendar.captionLayout?`: `"label" | "dropdown" | "dropdown-months" | "dropdown-years"`.
- `Calendar.showOutsideDays?`: `boolean`.
- `Calendar.autoFocus?`: `boolean`.
- `Calendar.disabled?`: `Matcher | Matcher[]`.
- `Calendar.dir?`: `string`.
- `Calendar.weekStartsOn?`: `0 | 1 | 2 | 3 | 4 | 5 | 6`.

### Экспорты модуля

- `Calendar` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
