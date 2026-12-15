---
slug: breadcrumb
title: "Breadcrumb"
category: "Навигация"
summary: "Иерархический путь к текущей странице."
exports: "Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis"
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
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@trikern/ui"

export function BreadcrumbExample() {
  return (
    <Breadcrumb><BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink href="/">Главная</BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Компоненты</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList></Breadcrumb>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`.

### Props компонентов

- `BreadcrumbLink.asChild?`: `boolean`.

### Экспорты модуля

- `Breadcrumb` — корневой компонент.
- `BreadcrumbList` — список вариантов.
- `BreadcrumbItem` — элемент группы.
- `BreadcrumbLink` — ссылка.
- `BreadcrumbPage` — текущая страница.
- `BreadcrumbSeparator` — разделитель.
- `BreadcrumbEllipsis` — сокращённое представление.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
