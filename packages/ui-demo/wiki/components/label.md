---
slug: label
title: "Label"
category: "Формы"
summary: "Доступная подпись поля с контролируемыми размером и состоянием."
exports: "Label"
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
import { Input, Label } from "@trikern/ui"

export function LabelExample() {
  return (<div className="grid gap-2"><Label htmlFor="project-name">Название проекта</Label><Input id="project-name" placeholder="Например, Trikern" /></div>)
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Label`.

### Props компонентов

- `Label.asChild?`: `boolean`.

### Экспорты модуля

- `Label` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
