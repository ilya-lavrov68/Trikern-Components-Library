---
slug: sonner
title: "Sonner"
category: "Обратная связь"
summary: "Ненавязчивые кратковременные уведомления."
exports: "Toaster"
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
import { Button, Toaster } from "@trikern/ui"
import { toast } from "sonner"

export function SonnerExample() {
  return (<><Button onClick={() => toast.success("Изменения сохранены")}>Показать уведомление</Button><Toaster position="top-center" /></>)
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Toaster`.

### Props компонентов

- `Toaster.duration?`: `number`.
- `Toaster.dir?`: `"auto" | "ltr" | "rtl"`.

### Экспорты модуля

- `Toaster` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
