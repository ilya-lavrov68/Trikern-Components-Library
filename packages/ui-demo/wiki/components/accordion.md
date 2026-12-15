---
slug: accordion
title: "Accordion"
category: "Данные"
summary: "Сворачиваемые разделы для компактного раскрытия связанных сведений."
exports: "Accordion, AccordionContent, AccordionItem, AccordionTrigger"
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@trikern/ui"

export function AccordionExample() {
  return (
    <Accordion type="single" collapsible defaultValue="overview">
      <AccordionItem value="overview">
        <AccordionTrigger>Что входит в библиотеку?</AccordionTrigger>
        <AccordionContent>Компоненты, токены и документация Trikern.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Accordion.type`: `"single" | "multiple"`.
- `Accordion.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`.

### Props компонентов

- `Accordion.type`: `"single" | "multiple"`.
- `Accordion.value?`: `string | string[]`.
- `Accordion.defaultValue?`: `string | string[]`.
- `Accordion.onValueChange?`: `callback`.
- `Accordion.disabled?`: `boolean`.
- `Accordion.orientation?`: `"vertical" | "horizontal"`.
- `Accordion.dir?`: `"ltr" | "rtl"`.
- `Accordion.asChild?`: `boolean`.
- `AccordionContent.asChild?`: `boolean`.
- `AccordionContent.forceMount?`: `true`.
- `AccordionItem.disabled?`: `boolean`.
- `AccordionItem.value`: `string`.
- `AccordionItem.asChild?`: `boolean`.
- `AccordionTrigger.asChild?`: `boolean`.

### Экспорты модуля

- `Accordion` — корневой компонент.
- `AccordionContent` — контент.
- `AccordionItem` — элемент группы.
- `AccordionTrigger` — триггер.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
