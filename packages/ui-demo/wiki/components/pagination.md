---
slug: pagination
title: "Pagination"
category: "Навигация"
summary: "Навигация по страницам для длинного набора данных."
exports: "Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious"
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
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@trikern/ui"

export function PaginationExample() {
  return (
    <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`.

### Props компонентов

- `PaginationLink.isActive?`: `boolean`.
- `PaginationNext.isActive?`: `boolean`.
- `PaginationPrevious.isActive?`: `boolean`.

### Экспорты модуля

- `Pagination` — корневой компонент.
- `PaginationContent` — контент.
- `PaginationEllipsis` — сокращённое представление.
- `PaginationItem` — элемент группы.
- `PaginationLink` — ссылка.
- `PaginationNext` — переход вперёд.
- `PaginationPrevious` — переход назад.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
