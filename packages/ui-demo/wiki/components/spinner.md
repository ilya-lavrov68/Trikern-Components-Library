---
slug: spinner
title: "Spinner"
category: "Компоновка"
summary: "Индикатор процесса неизвестной длительности."
exports: "Spinner"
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
import { Spinner } from "@trikern/ui"

export function SpinnerExample() {
  return (<div className="flex items-center gap-3"><Spinner /><span>Синхронизация…</span></div>)
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Spinner.size?`: `"sm" | "md" | "lg"`.

## API

- Экспорты модуля: `Spinner`.

### Props компонентов

- `Spinner.size?`: `"sm" | "md" | "lg"`.
- `Spinner.label?`: `string`.

### Экспорты модуля

- `Spinner` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
