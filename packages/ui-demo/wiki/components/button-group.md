---
slug: button-group
title: "ButtonGroup"
category: "Действия"
summary: "Связанные действия, собранные в одну pill-группу."
exports: "ButtonGroup, ButtonGroupSeparator"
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
import { Button, ButtonGroup } from "@trikern/ui"

export function ButtonGroupExample() {
  return <ButtonGroup><Button>Сохранить</Button><Button variant="outline">Отмена</Button></ButtonGroup>
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `ButtonGroup.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `ButtonGroup`, `ButtonGroupSeparator`.

### Props компонентов

- `ButtonGroup.orientation?`: `"vertical" | "horizontal"`.

### Экспорты модуля

- `ButtonGroup` — корневой компонент.
- `ButtonGroupSeparator` — разделитель.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
