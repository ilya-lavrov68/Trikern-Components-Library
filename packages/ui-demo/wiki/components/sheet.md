---
slug: sheet
title: "Sheet"
category: "Оверлеи"
summary: "Боковая или нижняя панель поверх текущего контекста."
exports: "Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger"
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
import { Button, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@trikern/ui"

export function SheetExample() {
  return (
    <Sheet><SheetTrigger asChild><Button variant="outline">Настройки</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>Настройки проекта</SheetTitle><SheetDescription>Изменения применятся к рабочему пространству.</SheetDescription></SheetHeader><SheetFooter><Button>Сохранить</Button></SheetFooter></SheetContent></Sheet>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `SheetContent.size?`: `"default" | "compact" | "wide" | "fullscreen"`.
- `SheetContent.side?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `Sheet`, `SheetBody`, `SheetClose`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetOverlay`, `SheetPortal`, `SheetTitle`, `SheetTrigger`.

### Props компонентов

- `Sheet.open?`: `boolean`.
- `Sheet.defaultOpen?`: `boolean`.
- `Sheet.onOpenChange?`: `callback`.
- `Sheet.modal?`: `boolean`.
- `SheetClose.asChild?`: `boolean`.
- `SheetContent.forceMount?`: `true`.
- `SheetContent.asChild?`: `boolean`.
- `SheetContent.size?`: `"default" | "compact" | "wide" | "fullscreen"`.
- `SheetContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `SheetContent.showCloseButton?`: `boolean`.
- `SheetContent.busy?`: `boolean`.
- `SheetDescription.asChild?`: `boolean`.
- `SheetOverlay.forceMount?`: `true`.
- `SheetOverlay.asChild?`: `boolean`.
- `SheetPortal.forceMount?`: `true`.
- `SheetTitle.asChild?`: `boolean`.
- `SheetTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Sheet` — корневой компонент.
- `SheetBody` — тело содержимого.
- `SheetClose` — закрытие.
- `SheetContent` — контент.
- `SheetDescription` — описание.
- `SheetFooter` — подвал.
- `SheetHeader` — шапка.
- `SheetOverlay` — подложка модального слоя.
- `SheetPortal` — портал для слоя.
- `SheetTitle` — заголовок.
- `SheetTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
