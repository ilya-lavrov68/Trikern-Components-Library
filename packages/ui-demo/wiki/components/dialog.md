---
slug: dialog
title: "Dialog"
category: "Оверлеи"
summary: "Модальное окно для задачи, требующей временного фокуса."
exports: "Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger"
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
import { Button, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@trikern/ui"

export function DialogExample() {
  return (
    <Dialog><DialogTrigger asChild><Button>Открыть</Button></DialogTrigger>
      <DialogContent><DialogHeader><DialogTitle>Подтвердить действие</DialogTitle><DialogDescription>Изменения сохранятся.</DialogDescription></DialogHeader></DialogContent>
    </Dialog>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `DialogContent.size?`: `"sm" | "md" | "lg"`.

## API

- Экспорты модуля: `Dialog`, `DialogBody`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`.

### Props компонентов

- `Dialog.open?`: `boolean`.
- `Dialog.defaultOpen?`: `boolean`.
- `Dialog.onOpenChange?`: `callback`.
- `Dialog.modal?`: `boolean`.
- `DialogClose.asChild?`: `boolean`.
- `DialogContent.forceMount?`: `true`.
- `DialogContent.asChild?`: `boolean`.
- `DialogContent.size?`: `"sm" | "md" | "lg"`.
- `DialogContent.showCloseButton?`: `boolean`.
- `DialogContent.busy?`: `boolean`.
- `DialogDescription.asChild?`: `boolean`.
- `DialogHeader.tone?`: `"default" | "destructive" | "info" | "warning" | "success"`.
- `DialogHeader.icon?`: `ReactNode`.
- `DialogOverlay.forceMount?`: `true`.
- `DialogOverlay.asChild?`: `boolean`.
- `DialogPortal.forceMount?`: `true`.
- `DialogTitle.asChild?`: `boolean`.
- `DialogTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Dialog` — корневой компонент.
- `DialogBody` — тело содержимого.
- `DialogClose` — закрытие.
- `DialogContent` — контент.
- `DialogDescription` — описание.
- `DialogFooter` — подвал.
- `DialogHeader` — шапка.
- `DialogOverlay` — подложка модального слоя.
- `DialogPortal` — портал для слоя.
- `DialogTitle` — заголовок.
- `DialogTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
