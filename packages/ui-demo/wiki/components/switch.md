---
slug: switch
title: "Switch"
category: "Формы"
summary: "Переключатель настройки, которая применяется сразу."
exports: "Switch"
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
import { Switch } from "@trikern/ui"

export function SwitchExample() {
  return <Switch defaultChecked aria-label="Еженедельный отчёт" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Switch`.

### Props компонентов

- `Switch.checked?`: `boolean`.
- `Switch.defaultChecked?`: `boolean`.
- `Switch.required?`: `boolean`.
- `Switch.onCheckedChange?`: `callback`.
- `Switch.asChild?`: `boolean`.

### Экспорты модуля

- `Switch` — корневой компонент.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
