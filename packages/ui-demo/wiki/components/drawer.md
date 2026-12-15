---
slug: drawer
title: "Drawer"
category: "Оверлеи"
summary: "Выдвижная панель для мобильного потока и вторичных действий."
exports: "Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerTitle, DrawerTrigger"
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
import { Button, Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@trikern/ui"

export function DrawerExample() {
  return (
    <Drawer><DrawerTrigger asChild><Button variant="outline">Открыть панель</Button></DrawerTrigger>
      <DrawerContent><DrawerHeader><DrawerTitle>Быстрые настройки</DrawerTitle><DrawerDescription>Панель адаптируется к экрану.</DrawerDescription></DrawerHeader><DrawerFooter><Button>Готово</Button></DrawerFooter></DrawerContent>
    </Drawer>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Drawer.direction?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `Drawer`, `DrawerClose`, `DrawerContent`, `DrawerDescription`, `DrawerFooter`, `DrawerHeader`, `DrawerOverlay`, `DrawerPortal`, `DrawerTitle`, `DrawerTrigger`.

### Props компонентов

- `Drawer.open?`: `boolean`.
- `Drawer.onOpenChange?`: `callback`.
- `Drawer.dismissible?`: `boolean`.
- `Drawer.modal?`: `boolean`.
- `Drawer.direction?`: `"top" | "right" | "bottom" | "left"`.
- `Drawer.defaultOpen?`: `boolean`.
- `Drawer.autoFocus?`: `boolean`.
- `Drawer.snapPoints?`: `(string | number)[]`.
- `DrawerClose.asChild?`: `boolean`.
- `DrawerContent.asChild?`: `boolean`.
- `DrawerContent.forceMount?`: `true`.
- `DrawerDescription.asChild?`: `boolean`.
- `DrawerOverlay.asChild?`: `boolean`.
- `DrawerOverlay.forceMount?`: `true`.
- `DrawerPortal.forceMount?`: `true`.
- `DrawerTitle.asChild?`: `boolean`.
- `DrawerTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Drawer` — корневой компонент.
- `DrawerClose` — закрытие.
- `DrawerContent` — контент.
- `DrawerDescription` — описание.
- `DrawerFooter` — подвал.
- `DrawerHeader` — шапка.
- `DrawerOverlay` — подложка модального слоя.
- `DrawerPortal` — портал для слоя.
- `DrawerTitle` — заголовок.
- `DrawerTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
