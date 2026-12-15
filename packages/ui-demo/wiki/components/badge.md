---
slug: badge
title: "Badge"
category: "Действия"
summary: "Компактная метка для категории, состояния или количества."
exports: "Badge"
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
import { Badge } from "@trikern/ui"

export function BadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Новый</Badge>
      <Badge variant="outline">Черновик</Badge>
      <Badge variant="success">Готово</Badge>
    </div>
  )
}
```

## Варианты

Варианты описывают роль метки: нейтральный, outline, успех, предупреждение и другие реальные статусы.

## API

- Экспорты модуля: `Badge`.

### Props компонентов

- `Badge.variant?`: `"default" | "destructive" | "info" | "warning" | "success" | "brand" | "secondary" | "outline" | "on-strong"`.

### Экспорты модуля

- `Badge` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
