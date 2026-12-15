---
slug: input
title: "Input"
category: "Формы"
summary: "Поле ввода в вариантах filled, outline и underline."
exports: "Input, InputProps"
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
import { Input } from "@trikern/ui"

export function InputExample() {
  return <Input variant="filled" placeholder="Название проекта" />
}
```

## Варианты

Три оформления: `filled`, `outline` и `underline`; по умолчанию используется `outline`. `filled` подходит для плотных панелей, а подпись и ошибки связывайте через `Field`.

## API

- `variant?`: `"outline" | "filled" | "underline"`; по умолчанию `outline`.
- `inputSize?`: `"sm" | "md" | "lg"`; по умолчанию `md`. `startIcon?` и `endIcon?` принимают `ReactNode`.
- Остальные props наследуются от нативного `<input>`; HTML `size` намеренно исключён в пользу `inputSize`.
- `InputProps` — публичный тип props компонента.

### Экспорты модуля

- `Input` — корневой компонент.
- `InputProps` — TypeScript-тип публичных props.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
