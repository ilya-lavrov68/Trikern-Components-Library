---
slug: choice
title: "Choice"
category: "Формы"
summary: "Контрол вместе с подписью и описанием: checkbox, switch или radio."
exports: "Choice, ChoiceGroup, ChoiceProps, ChoiceGroupProps, ChoiceKind"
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
import { Choice } from "@trikern/ui"

export function ChoiceExample() {
  return <Choice label="Присылать дайджест" description="Раз в неделю" defaultChecked />
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Choice.kind?`: `"switch" | "checkbox" | "radio"`.
- `Choice.controlSide?`: `"end" | "start"`.

## API

- Экспорты модуля: `Choice`, `ChoiceGroup`.

### Props компонентов

- `Choice.kind?`: `"switch" | "checkbox" | "radio"`.
- `Choice.label`: `ReactNode`.
- `Choice.description?`: `ReactNode`.
- `Choice.checked?`: `boolean`.
- `Choice.defaultChecked?`: `boolean`.
- `Choice.onCheckedChange?`: `callback`.
- `Choice.value?`: `string`.
- `Choice.control?`: `ReactElement`.
- `Choice.disabled?`: `boolean`.
- `Choice.invalid?`: `boolean`.
- `Choice.controlSide?`: `"end" | "start"`.
- `ChoiceGroup.label?`: `ReactNode`.
- `ChoiceGroup.error?`: `ReactNode`.

### Экспорты модуля

- `Choice` — корневой компонент.
- `ChoiceGroup` — группа элементов.
- `ChoiceProps` и `ChoiceGroupProps` — типы публичных props.
- `ChoiceKind` — union: `"checkbox" | "switch" | "radio"`.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
