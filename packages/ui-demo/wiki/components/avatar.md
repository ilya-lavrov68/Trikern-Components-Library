---
slug: avatar
title: "Avatar"
category: "Данные"
summary: "Представление человека или команды с безопасным текстовым fallback."
exports: "Avatar, AvatarFallback, AvatarImage"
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
import { Avatar, AvatarFallback } from "@trikern/ui"

export function AvatarExample() {
  return (
    <Avatar>
      <AvatarFallback name="Анна Лебедева" />
    </Avatar>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Avatar.size?`: `"xs" | "sm" | "md" | "lg"`.

## API

- Экспорты модуля: `Avatar`, `AvatarFallback`, `AvatarImage`.

### Props компонентов

- `Avatar.size?`: `"xs" | "sm" | "md" | "lg"`.
- `AvatarFallback.name?`: `string`.

### Экспорты модуля

- `Avatar` — корневой компонент.
- `AvatarFallback` — резервное отображение.
- `AvatarImage` — изображение.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
