---
slug: direction
title: "Direction"
category: "Формы"
summary: "Контекст направления текста для интерфейсов LTR и RTL."
exports: "DirectionProvider"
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
import { DirectionProvider, Input } from "@trikern/ui"

export function DirectionExample() {
  return (
    <DirectionProvider dir="rtl">
      <div dir="rtl"><label htmlFor="rtl-name">الاسم</label><Input id="rtl-name" placeholder="اكتب هنا" /></div>
    </DirectionProvider>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `DirectionProvider`.

### Props компонентов

- `DirectionProvider.dir`: `"ltr" | "rtl"`.

### Экспорты модуля

- `DirectionProvider` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
