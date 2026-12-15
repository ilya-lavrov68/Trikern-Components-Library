---
slug: code-block
title: "CodeBlock"
category: "AI и сообщения"
summary: "Фрагмент исходного кода с языком, именем файла и копированием."
exports: "CodeBlock, CodeBlockProps"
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
import { CodeBlock } from "@trikern/ui"

export function CodeExample() {
  return <CodeBlock code={'const answer = 42'} language="ts" filename="example.ts" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `CodeBlock`.

### Props компонентов

- `CodeBlock.code`: `string`; `language?` и `filename?`: `string`; `children?`: `ReactNode` для готовой подсветки.
- `CodeBlockProps` расширяет HTML props `<div>` (кроме `children`, заданного как `ReactNode`).

### Экспорты модуля

- `CodeBlock` — корневой компонент.
- `CodeBlockProps` — TypeScript-тип публичных props.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
