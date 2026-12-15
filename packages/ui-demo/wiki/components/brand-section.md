---
slug: brand-section
title: "BrandSection"
category: "Бренд и типографика"
summary: "Секция с фирменным фоном и контрастной подложкой для текста."
exports: "BrandSection"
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
import { BrandSection } from "@trikern/ui"

export function BrandSectionExample() {
  return (
    <BrandSection>
      <h2>Фирменный блок</h2>
      <p>Содержимое поверх фирменного фона.</p>
    </BrandSection>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `BrandSection.glass?`: `boolean`.
- `BrandSection.bare?`: `boolean`.
- `BrandSection.intro?`: `boolean`.

## API

- `glass?`, `bare?` и `intro?`: `boolean`; они включают стеклянную подложку, убирают контентную оболочку или запускают вводный эффект.
- Остальные props наследуются от HTML-элемента `<section>`.

### Экспорты модуля

- `BrandSection` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
