---
slug: aspect-ratio
title: "AspectRatio"
category: "Компоновка"
summary: "Контейнер, удерживающий заданное соотношение сторон."
exports: "AspectRatio"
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
import { AspectRatio } from "@trikern/ui"

export function AspectRatioExample() {
  return <AspectRatio ratio={16 / 9}><div className="grid h-full place-items-center bg-muted">16:9</div></AspectRatio>
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `AspectRatio`.

### Props компонентов

- `AspectRatio.asChild?`: `boolean`.

### Экспорты модуля

- `AspectRatio` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
