---
slug: tooltip
title: "Tooltip"
category: "Оверлеи"
summary: "Короткая подсказка при наведении и клавиатурном фокусе."
exports: "Tooltip, TooltipArrow, TooltipContent, TooltipProvider, TooltipTrigger"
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
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@trikern/ui"

export function TooltipExample() {
  return (<TooltipProvider><Tooltip><TooltipTrigger asChild><Button variant="outline">Наведи или сфокусируй</Button></TooltipTrigger><TooltipContent>Короткая подсказка</TooltipContent></Tooltip></TooltipProvider>)
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `TooltipContent.align?`: `"center" | "end" | "start"`.
- `TooltipContent.side?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `Tooltip`, `TooltipArrow`, `TooltipContent`, `TooltipProvider`, `TooltipTrigger`.

### Props компонентов

- `Tooltip.open?`: `boolean`.
- `Tooltip.defaultOpen?`: `boolean`.
- `Tooltip.onOpenChange?`: `callback`.
- `Tooltip.delayDuration?`: `number`.
- `TooltipArrow.asChild?`: `boolean`.
- `TooltipContent.forceMount?`: `true`.
- `TooltipContent.asChild?`: `boolean`.
- `TooltipContent.align?`: `"center" | "end" | "start"`.
- `TooltipContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `TooltipContent.sideOffset?`: `number`.
- `TooltipContent.alignOffset?`: `number`.
- `TooltipContent.arrow?`: `boolean`.
- `TooltipProvider.delayDuration?`: `number`.
- `TooltipProvider.skipDelayDuration?`: `number`.
- `TooltipTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Tooltip` — корневой компонент.
- `TooltipArrow` — составная часть (Arrow).
- `TooltipContent` — контент.
- `TooltipProvider` — поставщик контекста.
- `TooltipTrigger` — триггер.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
