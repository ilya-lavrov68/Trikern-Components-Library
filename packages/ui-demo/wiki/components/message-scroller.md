---
slug: message-scroller
title: "MessageScroller"
category: "AI и сообщения"
summary: "Лента сообщений, которая управляет прокруткой к новым данным."
exports: "MessageScroller, MessageScrollerProps"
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
import { Bubble, BubbleContent, Message, MessageAuthor, MessageAvatar, MessageBody, MessageHeader, MessageScroller, MessageTime } from "@trikern/ui"

export function MessageScrollerExample() {
  return (
    <MessageScroller className="h-56">
      <Message>
        <MessageAvatar fallback="АЛ" />
        <MessageBody>
          <MessageHeader><MessageAuthor>Анна</MessageAuthor><MessageTime>10:42</MessageTime></MessageHeader>
          <Bubble><BubbleContent>Привет! Макет готов.</BubbleContent></Bubble>
        </MessageBody>
      </Message>
    </MessageScroller>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `MessageScroller`.

### Props компонентов

- `MessageScroller.autoScroll?`: `boolean`; `bottomLabel?`: `string`.
- `MessageScrollerProps` включает эти настройки и стандартные props `<div>`.

### Экспорты модуля

- `MessageScroller` — корневой компонент.
- `MessageScrollerProps` — TypeScript-тип публичных props.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
