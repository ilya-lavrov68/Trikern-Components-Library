---
slug: command
title: "Command"
category: "Оверлеи"
summary: "Палитра команд с группами и быстрым фильтром."
exports: "Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut"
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
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@trikern/ui"

export function CommandExample() {
  return (
    <Command><CommandInput placeholder="Поиск действий…" /><CommandList>
      <CommandEmpty>Ничего не найдено</CommandEmpty>
      <CommandGroup heading="Действия"><CommandItem>Сохранить проект</CommandItem></CommandGroup>
    </CommandList></Command>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Command.surface?`: `"bare" | "panel"`.

## API

- Экспорты модуля: `Command`, `CommandDialog`, `CommandEmpty`, `CommandGroup`, `CommandInput`, `CommandItem`, `CommandList`, `CommandSeparator`, `CommandShortcut`.

### Props компонентов

- `Command.defaultValue?`: `string | (readonly string[] & string)`.
- `Command.asChild?`: `boolean`.
- `Command.label?`: `string`.
- `Command.shouldFilter?`: `boolean`.
- `Command.filter?`: `callback`.
- `Command.value?`: `string`.
- `Command.onValueChange?`: `callback`.
- `Command.loop?`: `boolean`.
- `Command.vimBindings?`: `boolean`.
- `Command.surface?`: `"bare" | "panel"`.
- `CommandDialog.open?`: `boolean`.
- `CommandDialog.defaultOpen?`: `boolean`.
- `CommandDialog.onOpenChange?`: `callback`.
- `CommandDialog.modal?`: `boolean`.
- `CommandDialog.title?`: `string`.
- `CommandDialog.description?`: `string`.
- `CommandEmpty.asChild?`: `boolean`.
- `CommandGroup.asChild?`: `boolean`.
- `CommandGroup.value?`: `string`.
- `CommandGroup.forceMount?`: `boolean`.
- `CommandInput.asChild?`: `boolean`.
- `CommandInput.value?`: `string`.
- `CommandInput.onValueChange?`: `callback`.
- `CommandItem.asChild?`: `boolean`.
- `CommandItem.disabled?`: `boolean`.
- `CommandItem.onSelect?`: `callback`.
- `CommandItem.value?`: `string`.
- `CommandItem.forceMount?`: `boolean`.
- `CommandList.asChild?`: `boolean`.
- `CommandList.label?`: `string`.
- `CommandSeparator.asChild?`: `boolean`.

### Экспорты модуля

- `Command` — корневой компонент.
- `CommandDialog` — составная часть (Dialog).
- `CommandEmpty` — пустое состояние.
- `CommandGroup` — группа элементов.
- `CommandInput` — поле ввода.
- `CommandItem` — элемент группы.
- `CommandList` — список вариантов.
- `CommandSeparator` — разделитель.
- `CommandShortcut` — составная часть (Shortcut).

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
