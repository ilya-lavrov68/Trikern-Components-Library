---
slug: toggle
title: "Toggle"
category: "Действия"
summary: "Кнопка-переключатель с доступным состоянием pressed."
exports: "Toggle"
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
import { Toggle } from "@trikern/ui"

export function ToggleExample() {
  return <Toggle aria-label="Жирный">Ж</Toggle>
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Toggle.variant?`: `"default" | "outline"`.
- `Toggle.size?`: `"sm" | "md" | "lg"`.

## API

- Экспорты модуля: `Toggle`.

### Props компонентов

- `Toggle.asChild?`: `boolean`.
- `Toggle.variant?`: `"default" | "outline"`.
- `Toggle.size?`: `"sm" | "md" | "lg"`.

### Экспорты модуля

- `Toggle` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
