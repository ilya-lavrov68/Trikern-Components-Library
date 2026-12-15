---
slug: context-menu
title: "ContextMenu"
category: "Оверлеи"
summary: "Меню действий, открываемое контекстным нажатием."
exports: "ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger"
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
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@trikern/ui"

export function ContextMenuExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-xl border border-dashed p-8">Нажмите правой кнопкой</ContextMenuTrigger>
      <ContextMenuContent><ContextMenuItem>Открыть</ContextMenuItem><ContextMenuItem>Копировать ссылку</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive">Удалить</ContextMenuItem></ContextMenuContent>
    </ContextMenu>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `ContextMenuContent.align?`: `"center" | "end" | "start"`.
- `ContextMenuContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `ContextMenuItem.variant?`: `"default" | "destructive"`.
- `ContextMenuSubContent.align?`: `"end" | "start"`.

## API

- Экспорты модуля: `ContextMenu`, `ContextMenuCheckboxItem`, `ContextMenuContent`, `ContextMenuGroup`, `ContextMenuItem`, `ContextMenuLabel`, `ContextMenuPortal`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuTrigger`.

### Props компонентов

- `ContextMenu.open?`: `boolean`.
- `ContextMenu.onOpenChange?`: `callback`.
- `ContextMenu.dir?`: `"ltr" | "rtl"`.
- `ContextMenu.modal?`: `boolean`.
- `ContextMenuCheckboxItem.onSelect?`: `callback`.
- `ContextMenuCheckboxItem.asChild?`: `boolean`.
- `ContextMenuCheckboxItem.disabled?`: `boolean`.
- `ContextMenuCheckboxItem.checked?`: `boolean | "indeterminate"`.
- `ContextMenuCheckboxItem.onCheckedChange?`: `callback`.
- `ContextMenuContent.asChild?`: `boolean`.
- `ContextMenuContent.forceMount?`: `true`.
- `ContextMenuContent.align?`: `"center" | "end" | "start"`.
- `ContextMenuContent.loop?`: `boolean`.
- `ContextMenuContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `ContextMenuContent.sideOffset?`: `number`.
- `ContextMenuContent.alignOffset?`: `number`.
- `ContextMenuGroup.asChild?`: `boolean`.
- `ContextMenuItem.onSelect?`: `callback`.
- `ContextMenuItem.asChild?`: `boolean`.
- `ContextMenuItem.disabled?`: `boolean`.
- `ContextMenuItem.inset?`: `boolean`.
- `ContextMenuItem.variant?`: `"default" | "destructive"`.
- `ContextMenuLabel.asChild?`: `boolean`.
- `ContextMenuLabel.inset?`: `boolean`.
- `ContextMenuPortal.forceMount?`: `true`.
- `ContextMenuRadioGroup.asChild?`: `boolean`.
- `ContextMenuRadioGroup.value?`: `string`.
- `ContextMenuRadioGroup.onValueChange?`: `callback`.
- `ContextMenuRadioItem.onSelect?`: `callback`.
- `ContextMenuRadioItem.asChild?`: `boolean`.
- `ContextMenuRadioItem.disabled?`: `boolean`.
- `ContextMenuRadioItem.value`: `string`.
- `ContextMenuSeparator.asChild?`: `boolean`.
- `ContextMenuSub.open?`: `boolean`.
- `ContextMenuSub.defaultOpen?`: `boolean`.
- `ContextMenuSub.onOpenChange?`: `callback`.
- `ContextMenuSubContent.asChild?`: `boolean`.
- `ContextMenuSubContent.forceMount?`: `true`.
- `ContextMenuSubContent.align?`: `"end" | "start"`.
- `ContextMenuSubContent.loop?`: `boolean`.
- `ContextMenuSubContent.sideOffset?`: `number`.
- `ContextMenuSubContent.alignOffset?`: `number`.
- `ContextMenuSubTrigger.asChild?`: `boolean`.
- `ContextMenuSubTrigger.disabled?`: `boolean`.
- `ContextMenuSubTrigger.inset?`: `boolean`.
- `ContextMenuTrigger.disabled?`: `boolean`.
- `ContextMenuTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `ContextMenu` — корневой компонент.
- `ContextMenuCheckboxItem` — составная часть (CheckboxItem).
- `ContextMenuContent` — контент.
- `ContextMenuGroup` — группа элементов.
- `ContextMenuItem` — элемент группы.
- `ContextMenuLabel` — подпись.
- `ContextMenuPortal` — портал для слоя.
- `ContextMenuRadioGroup` — составная часть (RadioGroup).
- `ContextMenuRadioItem` — составная часть (RadioItem).
- `ContextMenuSeparator` — разделитель.
- `ContextMenuShortcut` — составная часть (Shortcut).
- `ContextMenuSub` — составная часть (Sub).
- `ContextMenuSubContent` — составная часть (SubContent).
- `ContextMenuSubTrigger` — составная часть (SubTrigger).
- `ContextMenuTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
