---
slug: checkbox
title: "Checkbox"
category: "Формы"
summary: "Бинарный выбор, встроенный в форму."
exports: "Checkbox"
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
import { Checkbox } from "@trikern/ui"

export function CheckboxExample() {
  return <Checkbox defaultChecked aria-label="Включить уведомления" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Checkbox`.

### Props компонентов

- `Checkbox.checked?`: `boolean | "indeterminate"`.
- `Checkbox.defaultChecked?`: `boolean | "indeterminate"`.
- `Checkbox.required?`: `boolean`.
- `Checkbox.onCheckedChange?`: `callback`.
- `Checkbox.asChild?`: `boolean`.

### Экспорты модуля

- `Checkbox` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
