---
slug: hover-card
title: "HoverCard"
category: "Оверлеи"
summary: "Дополнительная справка, доступная наведением и фокусом."
exports: "HoverCard, HoverCardTrigger, HoverCardContent"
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
import { Button, HoverCard, HoverCardContent, HoverCardTrigger } from "@trikern/ui"

export function HoverCardExample() {
  return (
    <HoverCard><HoverCardTrigger asChild><Button variant="link">О Trikern</Button></HoverCardTrigger>
      <HoverCardContent><strong>Trikern UI</strong><p>Библиотека компонентов для продуктовых интерфейсов.</p></HoverCardContent>
    </HoverCard>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `HoverCardContent.align?`: `"center" | "end" | "start"`.
- `HoverCardContent.side?`: `"top" | "right" | "bottom" | "left"`.

## API

- Экспорты модуля: `HoverCard`, `HoverCardTrigger`, `HoverCardContent`.

### Props компонентов

- `HoverCard.open?`: `boolean`.
- `HoverCard.defaultOpen?`: `boolean`.
- `HoverCard.onOpenChange?`: `callback`.
- `HoverCardTrigger.asChild?`: `boolean`.
- `HoverCardContent.forceMount?`: `true`.
- `HoverCardContent.asChild?`: `boolean`.
- `HoverCardContent.align?`: `"center" | "end" | "start"`.
- `HoverCardContent.side?`: `"top" | "right" | "bottom" | "left"`.
- `HoverCardContent.sideOffset?`: `number`.
- `HoverCardContent.alignOffset?`: `number`.

### Экспорты модуля

- `HoverCard` — корневой компонент.
- `HoverCardTrigger` — триггер.
- `HoverCardContent` — контент.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
