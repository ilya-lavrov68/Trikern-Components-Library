---
slug: popover
title: "Popover"
category: "Оверлеи"
summary: "Всплывающая поверхность, привязанная к триггеру."
exports: "Popover, PopoverAnchor, PopoverContent, PopoverTrigger"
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
import { Button, Popover, PopoverContent, PopoverTrigger } from "@trikern/ui"

export function PopoverExample() {
  return (
    <Popover><PopoverTrigger asChild><Button variant="outline">Показать детали</Button></PopoverTrigger><PopoverContent><strong>Параметры проекта</strong><p>Доступны владельцу и редакторам.</p></PopoverContent></Popover>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `PopoverContent.align?`: `"center" | "end" | "start"`.
- `PopoverContent.side?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `Popover`, `PopoverAnchor`, `PopoverContent`, `PopoverTrigger`.

### Props компонентов

- `Popover.open?`: `boolean`.
- `Popover.defaultOpen?`: `boolean`.
- `Popover.onOpenChange?`: `callback`.
- `Popover.modal?`: `boolean`.
- `PopoverAnchor.asChild?`: `boolean`.
- `PopoverContent.forceMount?`: `true`.
- `PopoverContent.asChild?`: `boolean`.
- `PopoverContent.align?`: `"center" | "end" | "start"`.
- `PopoverContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `PopoverContent.sideOffset?`: `number`.
- `PopoverContent.alignOffset?`: `number`.
- `PopoverTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Popover` — корневой компонент.
- `PopoverAnchor` — составная часть (Anchor).
- `PopoverContent` — контент.
- `PopoverTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
