---
slug: resizable
title: "Resizable"
category: "Компоновка"
summary: "Группа панелей с перемещаемым разделителем."
exports: "ResizablePanelGroup, ResizablePanel, ResizableHandle"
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
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@trikern/ui"

export function ResizableExample() {
  return (
    <ResizablePanelGroup direction="horizontal" className="h-48 rounded-xl border">
      <ResizablePanel defaultSize={42} minSize={25}>Левая панель</ResizablePanel><ResizableHandle withHandle /><ResizablePanel defaultSize={58} minSize={30}>Правая панель</ResizablePanel>
    </ResizablePanelGroup>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `ResizablePanelGroup.direction`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`.

### Props компонентов

- `ResizablePanelGroup.dir?`: `"auto" | "ltr" | "rtl"`.
- `ResizablePanelGroup.autoSaveId?`: `string`.
- `ResizablePanelGroup.direction`: `"vertical" | "horizontal"`.
- `ResizablePanelGroup.onLayout?`: `callback`.
- `ResizablePanel.collapsible?`: `boolean`.
- `ResizablePanel.defaultSize?`: `number`.
- `ResizablePanel.maxSize?`: `number`.
- `ResizablePanel.minSize?`: `number`.
- `ResizablePanel.onResize?`: `callback`.
- `ResizableHandle.disabled?`: `boolean`.
- `ResizableHandle.withHandle?`: `boolean`.

### Экспорты модуля

- `ResizablePanelGroup` — корневой компонент.
- `ResizablePanel` — дополнительный публичный экспорт этого модуля.
- `ResizableHandle` — перетаскиваемый разделитель между панелями.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
