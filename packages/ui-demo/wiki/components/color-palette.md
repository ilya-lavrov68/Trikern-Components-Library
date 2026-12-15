---
slug: color-palette
title: "ColorPalette"
category: "Бренд и типографика"
summary: "Просмотр цветовых токенов и их значений."
exports: "ColorPalette, Swatch"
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
import { ColorPalette } from "@trikern/ui"

export function PaletteExample() {
  return <ColorPalette />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `ColorPalette`, `Swatch`.

### Props компонентов

- `Swatch.token`: `string`.
- `Swatch.fgToken?`: `string`.
- `Swatch.label?`: `string`.

### Экспорты модуля

- `ColorPalette` — корневой компонент.
- `Swatch` — дополнительный публичный экспорт этого модуля.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
