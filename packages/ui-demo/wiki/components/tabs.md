---
slug: tabs
title: "Tabs"
category: "Навигация"
summary: "Переключение между равнозначными представлениями."
exports: "Tabs, TabsContent, TabsList, TabsTrigger"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@trikern/ui"

export function TabsExample() {
  return (
    <Tabs defaultValue="overview">
      <TabsList><TabsTrigger value="overview">Обзор</TabsTrigger><TabsTrigger value="activity">Активность</TabsTrigger></TabsList>
      <TabsContent value="overview">Сводка проекта</TabsContent>
      <TabsContent value="activity">Последние изменения</TabsContent>
    </Tabs>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Tabs.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`.

### Props компонентов

- `Tabs.value?`: `string`.
- `Tabs.defaultValue?`: `string`.
- `Tabs.onValueChange?`: `callback`.
- `Tabs.orientation?`: `"vertical" | "horizontal"`.
- `Tabs.dir?`: `"ltr" | "rtl"`.
- `Tabs.activationMode?`: `"manual" | "automatic"`.
- `Tabs.asChild?`: `boolean`.
- `TabsContent.value`: `string`.
- `TabsContent.forceMount?`: `true`.
- `TabsContent.asChild?`: `boolean`.
- `TabsList.loop?`: `boolean`.
- `TabsList.asChild?`: `boolean`.
- `TabsTrigger.value`: `string`.
- `TabsTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Tabs` — корневой компонент.
- `TabsContent` — контент.
- `TabsList` — список вариантов.
- `TabsTrigger` — триггер.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
