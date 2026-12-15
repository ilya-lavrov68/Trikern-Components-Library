---
slug: card
title: "Card"
category: "Компоновка"
summary: "Панель для связанных данных, заголовка и действий."
exports: "Card, CardMedia, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter"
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
import { Card, CardContent, CardHeader, CardTitle } from "@trikern/ui"

export function CardExample() {
  return (
    <Card>
      <CardHeader><CardTitle>Название проекта</CardTitle></CardHeader>
      <CardContent>Содержимое карточки</CardContent>
    </Card>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Card.variant?`: `"default" | "media" | "interactive" | "featured"`.
- `Card.padding?`: `"compact" | "normal" | "spacious"`.

## API

- Экспорты модуля: `Card`, `CardMedia`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`.

### Props компонентов

- `Card.loading?`: `boolean`.
- `Card.onClick?`: `callback`.
- `Card.variant?`: `"default" | "media" | "interactive" | "featured"`.
- `Card.padding?`: `"compact" | "normal" | "spacious"`.

### Экспорты модуля

- `Card` — корневой компонент.
- `CardMedia` — медиа-область.
- `CardHeader` — шапка.
- `CardTitle` — заголовок.
- `CardDescription` — описание.
- `CardAction` — подтверждающее действие.
- `CardContent` — контент.
- `CardFooter` — подвал.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
