---
slug: dropdown-menu
title: "DropdownMenu"
category: "Оверлеи"
summary: "Меню действий с клавиатурной навигацией и вложенными пунктами."
exports: "DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger"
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
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@trikern/ui"

export function DropdownMenuExample() {
  return (
    <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">Действия</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end"><DropdownMenuLabel>Проект</DropdownMenuLabel><DropdownMenuItem>Открыть</DropdownMenuItem><DropdownMenuItem>Дублировать</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `DropdownMenuContent.align?`: `"center" | "end" | "start"`.
- `DropdownMenuContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `DropdownMenuItem.variant?`: `"default" | "destructive"`.
- `DropdownMenuSubContent.align?`: `"end" | "start"`.

## API

- Экспорты модуля: `DropdownMenu`, `DropdownMenuCheckboxItem`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuPortal`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger`, `DropdownMenuTrigger`.

### Props компонентов

- `DropdownMenu.dir?`: `"ltr" | "rtl"`.
- `DropdownMenu.open?`: `boolean`.
- `DropdownMenu.defaultOpen?`: `boolean`.
- `DropdownMenu.onOpenChange?`: `callback`.
- `DropdownMenu.modal?`: `boolean`.
- `DropdownMenuCheckboxItem.onSelect?`: `callback`.
- `DropdownMenuCheckboxItem.asChild?`: `boolean`.
- `DropdownMenuCheckboxItem.disabled?`: `boolean`.
- `DropdownMenuCheckboxItem.checked?`: `boolean | "indeterminate"`.
- `DropdownMenuCheckboxItem.onCheckedChange?`: `callback`.
- `DropdownMenuContent.asChild?`: `boolean`.
- `DropdownMenuContent.forceMount?`: `true`.
- `DropdownMenuContent.align?`: `"center" | "end" | "start"`.
- `DropdownMenuContent.loop?`: `boolean`.
- `DropdownMenuContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `DropdownMenuContent.sideOffset?`: `number`.
- `DropdownMenuContent.alignOffset?`: `number`.
- `DropdownMenuGroup.asChild?`: `boolean`.
- `DropdownMenuItem.onSelect?`: `callback`.
- `DropdownMenuItem.asChild?`: `boolean`.
- `DropdownMenuItem.disabled?`: `boolean`.
- `DropdownMenuItem.inset?`: `boolean`.
- `DropdownMenuItem.variant?`: `"default" | "destructive"`.
- `DropdownMenuLabel.asChild?`: `boolean`.
- `DropdownMenuLabel.inset?`: `boolean`.
- `DropdownMenuPortal.forceMount?`: `true`.
- `DropdownMenuRadioGroup.asChild?`: `boolean`.
- `DropdownMenuRadioGroup.value?`: `string`.
- `DropdownMenuRadioGroup.onValueChange?`: `callback`.
- `DropdownMenuRadioItem.onSelect?`: `callback`.
- `DropdownMenuRadioItem.asChild?`: `boolean`.
- `DropdownMenuRadioItem.disabled?`: `boolean`.
- `DropdownMenuRadioItem.value`: `string`.
- `DropdownMenuSeparator.asChild?`: `boolean`.
- `DropdownMenuSub.open?`: `boolean`.
- `DropdownMenuSub.defaultOpen?`: `boolean`.
- `DropdownMenuSub.onOpenChange?`: `callback`.
- `DropdownMenuSubContent.asChild?`: `boolean`.
- `DropdownMenuSubContent.forceMount?`: `true`.
- `DropdownMenuSubContent.align?`: `"end" | "start"`.
- `DropdownMenuSubContent.loop?`: `boolean`.
- `DropdownMenuSubContent.sideOffset?`: `number`.
- `DropdownMenuSubContent.alignOffset?`: `number`.
- `DropdownMenuSubTrigger.asChild?`: `boolean`.
- `DropdownMenuSubTrigger.disabled?`: `boolean`.
- `DropdownMenuSubTrigger.inset?`: `boolean`.
- `DropdownMenuTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `DropdownMenu` — корневой компонент.
- `DropdownMenuCheckboxItem` — составная часть (CheckboxItem).
- `DropdownMenuContent` — контент.
- `DropdownMenuGroup` — группа элементов.
- `DropdownMenuItem` — элемент группы.
- `DropdownMenuLabel` — подпись.
- `DropdownMenuPortal` — портал для слоя.
- `DropdownMenuRadioGroup` — составная часть (RadioGroup).
- `DropdownMenuRadioItem` — составная часть (RadioItem).
- `DropdownMenuSeparator` — разделитель.
- `DropdownMenuShortcut` — составная часть (Shortcut).
- `DropdownMenuSub` — составная часть (Sub).
- `DropdownMenuSubContent` — составная часть (SubContent).
- `DropdownMenuSubTrigger` — составная часть (SubTrigger).
- `DropdownMenuTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
