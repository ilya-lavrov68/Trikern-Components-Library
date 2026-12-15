---
slug: brand-mark
title: "BrandMark"
category: "Бренд и типографика"
summary: "Логотип Trikern в адаптивном графическом или текстовом варианте."
exports: "BrandMark, BRAND_MARK_SURFACES, BRAND_MARK_VARIANTS, BrandMarkVariant"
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
import { BrandMark } from "@trikern/ui"

export function BrandMarkExample() {
  return <BrandMark size={40} />
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `BrandMark.variant?`: `BrandMarkVariant`.
- `BrandMark.size?`: `number`.

## API

- Экспорты модуля: `BrandMark`, `BRAND_MARK_SURFACES`, `BRAND_MARK_VARIANTS`, `BrandMarkVariant`.

### Props компонентов

- `BrandMark.variant?`: `BrandMarkVariant`.
- `BrandMark.size?`: `number`.
- `BrandMark.withWordmark?`: `boolean`.
- `BrandMark.wordmark?`: `string`.
- `BrandMark.wordmarkClassName?`: `string`.

### Экспорты модуля

- `BrandMark` — корневой компонент.
- `BRAND_MARK_SURFACES` — набор цветов подложки, глифа и обводки резервного знака.
- `BRAND_MARK_VARIANTS` — имена исходных вариантов логотипа, доступных в текущей сборке.
- `BrandMarkVariant` — TypeScript-тип prop `variant`; включает варианты резервного знака и имена исходников логотипа.
- `squirclePath(size, radius, smoothing)` — экспортированная функция, возвращающая SVG-путь сквиркла.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
