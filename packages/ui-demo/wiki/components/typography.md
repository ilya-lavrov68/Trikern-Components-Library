---
slug: typography
title: "Typography"
category: "Бренд и типографика"
summary: "Типографические стили с контролируемой семантикой."
exports: "Typography"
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
import { Typography } from "@trikern/ui"

export function TypographyExample() {
  return <Typography variant="lead">Текст с ролью и ритмом Trikern.</Typography>
}
```

## Варианты

Вариант `Typography` определяет типографическую роль и семантический тег. Внешние отступы задаёт оболочка, не сам примитив.

## API

- Экспорты модуля: `Typography`.

### Props компонентов

- `Typography.as?`: `React.ElementType<any, keyof React.JSX.IntrinsicElements>`.
- `Typography.asChild?`: `boolean`.
- `Typography.variant?`: `"h2" | "h3" | "blockquote" | "body" | "caption" | "code" | "h1" | "h4" | "small" | "display" | "muted" | "lead"`.

### Экспорты модуля

- `Typography` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
