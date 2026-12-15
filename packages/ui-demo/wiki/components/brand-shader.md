---
slug: brand-shader
title: "BrandShader"
category: "Бренд и типографика"
summary: "Интерактивный фирменный градиент, собранный через HazeGlow."
exports: "BrandShader, BRAND_SHADER_CONFIG, BrandShaderConfig, BrandShaderHandle"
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
import { BrandShader } from "@trikern/ui"

export function BrandShaderExample() {
  return (
    <div className="relative min-h-64 overflow-hidden rounded-3xl bg-black">
      <BrandShader />
    </div>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет. `themeBackground` заменяет фон конфига на токен текущей темы; без него используется исходный фон градиента.

## API

- Наследует HTML props для `div`. `grain?` задаёт зерно в диапазоне 0–1, `speed?` — скорость 0–2; `paused?` останавливает анимацию, `background?` закрепляет фон на весь экран, `introOnMount?` управляет вводной анимацией.
- `themeBackground?` заменяет фон конфига на CSS-токен `var(--background)`: в светлой теме градиент подхватывает светлый фон, в тёмной сохраняет чёрный.
- `ref` имеет тип `BrandShaderHandle` и предоставляет методы `intro()` и `emphasize()`; `BrandShaderConfig` — тип конфигурации HazeGlow.
- `BRAND_SHADER_CONFIG` — стандартная конфигурация градиента, используемая по умолчанию.

### Экспорты модуля

- `BrandShader` — корневой компонент.
- `BRAND_SHADER_CONFIG` — стандартная конфигурация фирменного градиента.
- `BrandShaderConfig` — публичный TypeScript-тип конфигурации HazeGlow.
- `BrandShaderHandle` — тип ref с методами `intro()` и `emphasize()`.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
