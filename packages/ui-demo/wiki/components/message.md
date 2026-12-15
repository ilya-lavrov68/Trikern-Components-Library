---
slug: message
title: "Message"
category: "AI и сообщения"
summary: "Структурированное сообщение с автором, временем и содержимым."
exports: "Message, MessageGroup, MessageAvatar, MessageBody, MessageHeader, MessageAuthor, MessageTime, Bubble, BubbleContent, BubbleMeta"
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
import { Bubble, BubbleContent, Message, MessageAuthor, MessageAvatar, MessageBody, MessageHeader, MessageTime } from "@trikern/ui"

export function MessageExample() {
  return (
    <Message>
      <MessageAvatar fallback="АЛ" />
      <MessageBody>
        <MessageHeader><MessageAuthor>Анна Лебедева</MessageAuthor><MessageTime>10:42</MessageTime></MessageHeader>
        <Bubble><BubbleContent>Новый экран уже в Figma.</BubbleContent></Bubble>
      </MessageBody>
    </Message>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Message.align?`: `"end" | "start"`.

## API

- Экспорты модуля: `Message`, `MessageGroup`, `MessageAvatar`, `MessageBody`, `MessageHeader`, `MessageAuthor`, `MessageTime`, `Bubble`, `BubbleContent`, `BubbleMeta`.

### Props компонентов

- `Message.align?`: `"end" | "start"`.
- `MessageAvatar.src?`: `string`.
- `MessageAvatar.fallback?`: `string`.

### Экспорты модуля

- `Message` — корневой компонент.
- `MessageGroup` — группа элементов.
- `MessageAvatar` — аватар автора.
- `MessageBody` — тело содержимого.
- `MessageHeader` — шапка.
- `MessageAuthor` — имя автора.
- `MessageTime` — время сообщения.
- `Bubble` — дополнительный публичный экспорт этого модуля.
- `BubbleContent` — дополнительный публичный экспорт этого модуля.
- `BubbleMeta` — дополнительный публичный экспорт этого модуля.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
