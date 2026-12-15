---
slug: field
title: "Field"
category: "Формы"
summary: "Обёртка поля, связывающая подпись, подсказку и ошибку."
exports: "Field"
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
import { Field, Input } from "@trikern/ui"

export function FieldExample() {
  return (
    <Field label="Email" helperText="Рабочая почта" required>
      <Input type="email" placeholder="you@example.com" />
    </Field>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- `label?`, `helperText?`, `error?`, `prefix?` и `suffix?` принимают `ReactNode`; `required?` — `boolean`, `maxLength?` — `number`, `className?` — `string`.
- `children` — элемент ввода с поддержкой `id`, `aria-invalid`, `aria-describedby`, `value`/`defaultValue` и `onChange`. Field связывает его с подписью и сообщением, а `maxLength` включает счётчик.

### Экспорты модуля

- `Field` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
