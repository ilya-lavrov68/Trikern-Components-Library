---
slug: radio-group
title: "RadioGroup"
category: "Формы"
summary: "Выбор одного значения из нескольких."
exports: "RadioGroup, RadioGroupItem"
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
import { RadioGroup, RadioGroupItem } from "@trikern/ui"

export function RadioExample() {
  return (
    <RadioGroup defaultValue="comfortable">
      <label><RadioGroupItem value="comfortable" /> Комфортная плотность</label>
      <label><RadioGroupItem value="compact" /> Компактная плотность</label>
    </RadioGroup>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `RadioGroup.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `RadioGroup`, `RadioGroupItem`.

### Props компонентов

- `RadioGroup.name?`: `string`.
- `RadioGroup.required?`: `boolean`.
- `RadioGroup.disabled?`: `boolean`.
- `RadioGroup.dir?`: `"ltr" | "rtl"`.
- `RadioGroup.orientation?`: `"vertical" | "horizontal"`.
- `RadioGroup.loop?`: `boolean`.
- `RadioGroup.defaultValue?`: `string`.
- `RadioGroup.value?`: `string`.
- `RadioGroup.onValueChange?`: `callback`.
- `RadioGroup.asChild?`: `boolean`.
- `RadioGroupItem.value`: `string`.
- `RadioGroupItem.asChild?`: `boolean`.
- `RadioGroupItem.checked?`: `boolean`.
- `RadioGroupItem.required?`: `boolean`.

### Экспорты модуля

- `RadioGroup` — корневой компонент.
- `RadioGroupItem` — элемент группы.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
