---
slug: toast
title: "Toast"
category: "Оверлеи"
summary: "Составные примитивы для короткого уведомления."
exports: "Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport"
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
import { useState } from "react"
import { Button, Toast, ToastAction, ToastDescription, ToastProvider, ToastTitle } from "@trikern/ui"

export function ToastExample() {
  const [open, setOpen] = useState(true)
  return (<ToastProvider><Button onClick={() => setOpen(true)}>Показать</Button><Toast open={open} onOpenChange={setOpen}><ToastTitle>Изменения сохранены</ToastTitle><ToastDescription>Команда увидит обновлённый проект.</ToastDescription><ToastAction altText="Открыть проект">Открыть</ToastAction></Toast></ToastProvider>)
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Toast.type?`: `"background" | "foreground"`.
- `Toast.variant?`: `"default" | "destructive" | "info" | "warning" | "success"`.

## API

- Экспорты модуля: `Toast`, `ToastAction`, `ToastClose`, `ToastDescription`, `ToastProvider`, `ToastTitle`, `ToastViewport`.

### Props компонентов

- `Toast.open?`: `boolean`.
- `Toast.defaultOpen?`: `boolean`.
- `Toast.onOpenChange?`: `callback`.
- `Toast.forceMount?`: `true`.
- `Toast.asChild?`: `boolean`.
- `Toast.type?`: `"background" | "foreground"`.
- `Toast.duration?`: `number`.
- `Toast.variant?`: `"default" | "destructive" | "info" | "warning" | "success"`.
- `ToastAction.asChild?`: `boolean`.
- `ToastClose.asChild?`: `boolean`.
- `ToastDescription.asChild?`: `boolean`.
- `ToastProvider.label?`: `string`.
- `ToastProvider.duration?`: `number`.
- `ToastProvider.swipeDirection?`: `"right" | "left" | "up" | "down"`.
- `ToastTitle.asChild?`: `boolean`.
- `ToastViewport.label?`: `string`.
- `ToastViewport.asChild?`: `boolean`.

### Экспорты модуля

- `Toast` — корневой компонент.
- `ToastAction` — подтверждающее действие.
- `ToastClose` — закрытие.
- `ToastDescription` — описание.
- `ToastProvider` — поставщик контекста.
- `ToastTitle` — заголовок.
- `ToastViewport` — область просмотра.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
