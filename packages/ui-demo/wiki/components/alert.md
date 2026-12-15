---
slug: alert
title: "Alert"
category: "Обратная связь"
summary: "Короткое сообщение о статусе или важном контексте рядом с содержимым."
exports: "Alert, AlertDescription, AlertTitle"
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
import { Alert, AlertDescription, AlertTitle } from "@trikern/ui"

export function AlertExample() {
  return (
    <Alert>
      <AlertTitle>Изменения сохранены</AlertTitle>
      <AlertDescription>Проект обновлён и доступен команде.</AlertDescription>
    </Alert>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Alert.variant?`: `"default" | "destructive" | "info" | "warning" | "success"`.

## API

- Экспорты модуля: `Alert`, `AlertDescription`, `AlertTitle`.

### Props компонентов

- `Alert.variant?`: `"default" | "destructive" | "info" | "warning" | "success"`.
- `Alert.icon?`: `ReactNode`.

### Экспорты модуля

- `Alert` — корневой компонент.
- `AlertDescription` — описание.
- `AlertTitle` — заголовок.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
