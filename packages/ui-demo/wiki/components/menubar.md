---
slug: menubar
title: "Menubar"
category: "Навигация"
summary: "Постоянная строка меню с группами и вложенными действиями."
exports: "Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarPortal, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger"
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
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@trikern/ui"

export function MenubarExample() {
  return (
    <Menubar><MenubarMenu><MenubarTrigger>Файл</MenubarTrigger><MenubarContent><MenubarItem>Новый проект</MenubarItem><MenubarItem>Открыть</MenubarItem><MenubarSeparator /><MenubarItem>Сохранить</MenubarItem></MenubarContent></MenubarMenu></Menubar>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `MenubarContent.align?`: `"center" | "end" | "start"`.
- `MenubarContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `MenubarItem.variant?`: `"default" | "destructive"`.
- `MenubarSubContent.align?`: `"end" | "start"`.

## API

- Экспорты модуля: `Menubar`, `MenubarCheckboxItem`, `MenubarContent`, `MenubarGroup`, `MenubarItem`, `MenubarLabel`, `MenubarMenu`, `MenubarPortal`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubContent`, `MenubarSubTrigger`, `MenubarTrigger`.

### Props компонентов

- `Menubar.value?`: `string`.
- `Menubar.defaultValue?`: `string`.
- `Menubar.onValueChange?`: `callback`.
- `Menubar.loop?`: `boolean`.
- `Menubar.dir?`: `"ltr" | "rtl"`.
- `Menubar.asChild?`: `boolean`.
- `MenubarCheckboxItem.onSelect?`: `callback`.
- `MenubarCheckboxItem.asChild?`: `boolean`.
- `MenubarCheckboxItem.disabled?`: `boolean`.
- `MenubarCheckboxItem.checked?`: `boolean | "indeterminate"`.
- `MenubarCheckboxItem.onCheckedChange?`: `callback`.
- `MenubarContent.asChild?`: `boolean`.
- `MenubarContent.forceMount?`: `true`.
- `MenubarContent.align?`: `"center" | "end" | "start"`.
- `MenubarContent.loop?`: `boolean`.
- `MenubarContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `MenubarContent.sideOffset?`: `number`.
- `MenubarContent.alignOffset?`: `number`.
- `MenubarGroup.asChild?`: `boolean`.
- `MenubarItem.onSelect?`: `callback`.
- `MenubarItem.asChild?`: `boolean`.
- `MenubarItem.disabled?`: `boolean`.
- `MenubarItem.inset?`: `boolean`.
- `MenubarItem.variant?`: `"default" | "destructive"`.
- `MenubarLabel.asChild?`: `boolean`.
- `MenubarLabel.inset?`: `boolean`.
- `MenubarMenu.value?`: `string`.
- `MenubarPortal.forceMount?`: `true`.
- `MenubarRadioGroup.asChild?`: `boolean`.
- `MenubarRadioGroup.value?`: `string`.
- `MenubarRadioGroup.onValueChange?`: `callback`.
- `MenubarRadioItem.onSelect?`: `callback`.
- `MenubarRadioItem.asChild?`: `boolean`.
- `MenubarRadioItem.disabled?`: `boolean`.
- `MenubarRadioItem.value`: `string`.
- `MenubarSeparator.asChild?`: `boolean`.
- `MenubarSub.open?`: `boolean`.
- `MenubarSub.defaultOpen?`: `boolean`.
- `MenubarSub.onOpenChange?`: `callback`.
- `MenubarSubContent.asChild?`: `boolean`.
- `MenubarSubContent.forceMount?`: `true`.
- `MenubarSubContent.align?`: `"end" | "start"`.
- `MenubarSubContent.loop?`: `boolean`.
- `MenubarSubContent.sideOffset?`: `number`.
- `MenubarSubContent.alignOffset?`: `number`.
- `MenubarSubTrigger.asChild?`: `boolean`.
- `MenubarSubTrigger.disabled?`: `boolean`.
- `MenubarSubTrigger.inset?`: `boolean`.
- `MenubarTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Menubar` — корневой компонент.
- `MenubarCheckboxItem` — составная часть (CheckboxItem).
- `MenubarContent` — контент.
- `MenubarGroup` — группа элементов.
- `MenubarItem` — элемент группы.
- `MenubarLabel` — подпись.
- `MenubarMenu` — меню.
- `MenubarPortal` — портал для слоя.
- `MenubarRadioGroup` — составная часть (RadioGroup).
- `MenubarRadioItem` — составная часть (RadioItem).
- `MenubarSeparator` — разделитель.
- `MenubarShortcut` — составная часть (Shortcut).
- `MenubarSub` — составная часть (Sub).
- `MenubarSubContent` — составная часть (SubContent).
- `MenubarSubTrigger` — составная часть (SubTrigger).
- `MenubarTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
