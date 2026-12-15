---
slug: input-group
title: "InputGroup"
category: "Формы"
summary: "Поле ввода с префиксом, суффиксом или связанным действием."
exports: "InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea, InputGroupAddonAlign"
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
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@trikern/ui"

export function InputGroupExample() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Адрес сайта" placeholder="example" />
      <InputGroupAddon align="inline-end"><InputGroupText>.com</InputGroupText></InputGroupAddon>
    </InputGroup>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `InputGroupAddon.align?`: `"inline-start" | "inline-end" | "block-start" | "block-end"`.

## API

- Экспорты модуля: `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText`, `InputGroupTextarea`.

### Props компонентов

- `InputGroupAddon.align?`: `InputGroupAddonAlign` — `"inline-start" | "inline-end" | "block-start" | "block-end"`.
- `InputGroupAddonAlign` — экспортированный TypeScript union для расположения дополнения.

### Экспорты модуля

- `InputGroup` — корневой компонент.
- `InputGroupAddon` — составная часть (Addon).
- `InputGroupButton` — кнопка управления.
- `InputGroupInput` — поле ввода.
- `InputGroupText` — составная часть (Text).
- `InputGroupTextarea` — составная часть (Textarea).
- `InputGroupAddonAlign` — TypeScript union вариантов расположения addon.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
