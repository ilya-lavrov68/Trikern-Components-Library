---
slug: attachment
title: "Attachment"
category: "Формы"
summary: "Прикреплённый файл с именем, размером и действием удаления."
exports: "Attachment, AttachmentGroup, AttachmentProps"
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
import { Attachment } from "@trikern/ui"

export function AttachmentExample() {
  return <Attachment name="brief.pdf" size="248 КБ" onRemove={() => {}} />
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Attachment.size?`: `string`.

## API

- `name: string` обязателен; `size?: string`, `icon?: ReactNode`, `onRemove?: () => void` и `removeLabel?: string` настраивают файл и доступное имя кнопки удаления.
- `AttachmentProps` — публичный тип props (`div` и свойства файла); `AttachmentGroup` наследует стандартные props `<div>`.

### Экспорты модуля

- `Attachment` — корневой компонент.
- `AttachmentGroup` — группа элементов.
- `AttachmentProps` — TypeScript-тип props файла.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
