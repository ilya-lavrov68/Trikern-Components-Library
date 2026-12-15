---
slug: progress
title: "Progress"
category: "Данные"
summary: "Индикатор доли завершённой задачи."
exports: "Progress"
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
import { Progress } from "@trikern/ui"

export function ProgressExample() {
  return <Progress value={68} aria-label="Готовность проекта" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Progress`.

### Props компонентов

- `Progress.value?`: `number`.
- `Progress.max?`: `number`.
- `Progress.label?`: `string`.
- `Progress.showValue?`: `boolean`.

### Экспорты модуля

- `Progress` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
