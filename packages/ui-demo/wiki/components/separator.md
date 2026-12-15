---
slug: separator
title: "Separator"
category: "Компоновка"
summary: "Семантический разделитель между группами содержимого."
exports: "Separator"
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
import { Separator } from "@trikern/ui"

export function SeparatorExample() {
  return (<div><div className="flex justify-between"><span>Общие настройки</span><span>Команда</span></div><Separator className="my-4" /><p>Параметры видны участникам.</p></div>)
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Separator.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `Separator`.

### Props компонентов

- `Separator.orientation?`: `"vertical" | "horizontal"`.
- `Separator.asChild?`: `boolean`.

### Экспорты модуля

- `Separator` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
