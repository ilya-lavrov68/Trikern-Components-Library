---
slug: error-state
title: "ErrorState"
category: "Обратная связь"
summary: "Ошибка с конкретным объяснением и восстановительным действием."
exports: "ErrorState, ErrorStateProps"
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
import { Button, ErrorState } from "@trikern/ui"

export function ErrorExample() {
  return (
    <ErrorState
      title="Не удалось загрузить проекты"
      description="Проверьте соединение и попробуйте снова."
      action={<Button>Повторить</Button>}
    />
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- `title`, `description` и `action` обязательны и принимают `ReactNode`; `detail?` — необязательный `ReactNode` для технического кода или идентификатора запроса.
- `ErrorStateProps` расширяет стандартные props `<div>` (кроме `title`) и задаёт эти обязательные поля.

### Экспорты модуля

- `ErrorState` — корневой компонент.
- `ErrorStateProps` — TypeScript-тип публичных props.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
