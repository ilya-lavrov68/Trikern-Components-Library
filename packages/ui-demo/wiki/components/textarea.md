---
slug: textarea
title: "Textarea"
category: "Формы"
summary: "Многострочное поле для свободного текста."
exports: "Textarea"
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
import { Textarea } from "@trikern/ui"

export function TextareaExample() {
  return <Textarea rows={4} placeholder="Напишите комментарий…" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Textarea`.
У компонентной части нет дополнительных Trikern props; она наследует типы своего базового элемента.

### Экспорты модуля

- `Textarea` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
