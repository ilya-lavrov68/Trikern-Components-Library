---
slug: alert-dialog
title: "AlertDialog"
category: "Оверлеи"
summary: "Подтверждение действия, которое нельзя отменить случайным кликом."
exports: "AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger"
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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from "@trikern/ui"

export function AlertDialogExample() {
  return (
    <AlertDialog><AlertDialogTrigger asChild><Button variant="destructive">Удалить</Button></AlertDialogTrigger>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Удалить проект?</AlertDialogTitle><AlertDialogDescription>Это действие нельзя отменить.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Отмена</AlertDialogCancel><AlertDialogAction>Удалить</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `AlertDialogAction.variant?`: `"default" | "destructive"`.

## API

- Экспорты модуля: `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger`.

### Props компонентов

- `AlertDialog.defaultOpen?`: `boolean`.
- `AlertDialog.open?`: `boolean`.
- `AlertDialog.onOpenChange?`: `callback`.
- `AlertDialogAction.asChild?`: `boolean`.
- `AlertDialogAction.variant?`: `"default" | "destructive"`.
- `AlertDialogCancel.asChild?`: `boolean`.
- `AlertDialogContent.asChild?`: `boolean`.
- `AlertDialogContent.forceMount?`: `true`.
- `AlertDialogContent.tone?`: `"default" | "destructive" | "info" | "warning"`.
- `AlertDialogContent.busy?`: `boolean`.
- `AlertDialogDescription.asChild?`: `boolean`.
- `AlertDialogOverlay.asChild?`: `boolean`.
- `AlertDialogOverlay.forceMount?`: `true`.
- `AlertDialogPortal.forceMount?`: `true`.
- `AlertDialogTitle.asChild?`: `boolean`.
- `AlertDialogTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `AlertDialog` — корневой компонент.
- `AlertDialogAction` — подтверждающее действие.
- `AlertDialogCancel` — действие отмены.
- `AlertDialogContent` — контент.
- `AlertDialogDescription` — описание.
- `AlertDialogFooter` — подвал.
- `AlertDialogHeader` — шапка.
- `AlertDialogOverlay` — подложка модального слоя.
- `AlertDialogPortal` — портал для слоя.
- `AlertDialogTitle` — заголовок.
- `AlertDialogTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
