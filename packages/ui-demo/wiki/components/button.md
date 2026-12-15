---
slug: button
title: "Button"
category: "Действия"
summary: "Основное действие с фирменной pill-формой и нейтральными вариантами."
exports: "Button, ButtonProps"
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
import { Button } from "@trikern/ui"

export function ButtonExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Сохранить</Button>
      <Button variant="outline">Отмена</Button>
      <Button variant="destructive">Удалить</Button>
    </div>
  )
}
```

## Варианты

Варианты задаются `variant` и `size`. Синий используйте для главного действия, красный — только для удаления; фирменная pill-форма сохраняется.

## API

- `variant?`: `"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"`; по умолчанию `default`.
- `size?`: `"sm" | "md" | "lg" | "icon"`; по умолчанию `md`. `fullWidth?` растягивает кнопку на ширину контейнера.
- `loading?` показывает спиннер и блокирует повторное действие; `success?` временно показывает подтверждение, длительность задаёт `successDuration?` (мс).
- `disabledReason?` отключает действие с поясняющей подсказкой; `leftIcon?` и `rightIcon?` принимают `ReactNode`. `asChild?` передаёт разметку дочернему элементу.
- `ButtonProps` объединяет эти props со стандартными атрибутами `<button>`.

### Экспорты модуля

- `Button` — корневой компонент.
- `ButtonProps` — TypeScript-тип публичных props.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
