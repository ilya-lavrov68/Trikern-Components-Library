---
slug: slider
title: "Slider"
category: "Формы"
summary: "Настройка приблизительного значения или числового диапазона."
exports: "Slider"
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
import { Slider } from "@trikern/ui"

export function SliderExample() {
  return <Slider defaultValue={[60]} max={100} step={1} aria-label="Громкость" />
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Slider.orientation?`: `"vertical" | "horizontal"`.

## API

- `value` / `defaultValue` — массив чисел; `min`, `max`, `step` задают диапазон.
- Всегда задавайте `aria-label` или связывайте контрол с `Label`.

### Экспорты модуля

- `Slider` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
