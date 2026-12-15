---
slug: empty
title: "Empty"
category: "Обратная связь"
summary: "Пустое состояние, объясняющее причину и следующий шаг."
exports: "Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent"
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
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@trikern/ui"

export function EmptyExample() {
  return (
    <Empty><EmptyHeader><EmptyTitle>Пока нет проектов</EmptyTitle><EmptyDescription>Создайте первый проект, чтобы начать.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button>Новый проект</Button></EmptyContent>
    </Empty>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `EmptyMedia.variant?`: `"image" | "default" | "icon"`.

## API

- Экспорты модуля: `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`.

### Props компонентов

- `EmptyMedia.variant?`: `"image" | "default" | "icon"`.

### Экспорты модуля

- `Empty` — корневой компонент.
- `EmptyHeader` — шапка.
- `EmptyMedia` — медиа-область.
- `EmptyTitle` — заголовок.
- `EmptyDescription` — описание.
- `EmptyContent` — контент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
