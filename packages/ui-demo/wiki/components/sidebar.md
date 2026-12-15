---
slug: sidebar
title: "Sidebar"
category: "Навигация"
summary: "Адаптивный каркас навигационной боковой панели."
exports: "Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarSeparator, SidebarTrigger"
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
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@trikern/ui"

export function SidebarExample() {
  return (
    <SidebarProvider><Sidebar><SidebarHeader>Рабочее пространство</SidebarHeader><SidebarContent><SidebarGroup><SidebarGroupLabel>Проекты</SidebarGroupLabel><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive>Главный проект</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroup></SidebarContent></Sidebar></SidebarProvider>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Sidebar.side?`: `"right" | "left"`.

## API

- Экспорты модуля: `Sidebar`, `SidebarContent`, `SidebarContext`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInset`, `SidebarMenu`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarProvider`, `SidebarSeparator`, `SidebarTrigger`.

### Props компонентов

- `Sidebar.side?`: `"right" | "left"`.
- `Sidebar.collapsible?`: `"icon" | "offcanvas"`.
- `SidebarMenuButton.isActive?`: `boolean`.
- `SidebarMenuButton.asChild?`: `boolean`.
- `SidebarMenuButton.tooltip?`: `string`.
- `SidebarProvider.defaultOpen?`: `boolean`.

### Экспорты модуля

- `Sidebar` — корневой компонент.
- `SidebarContent` — контент.
- `SidebarContext` — составная часть (Context).
- `SidebarFooter` — подвал.
- `SidebarGroup` — группа элементов.
- `SidebarGroupLabel` — заголовок группы.
- `SidebarHeader` — шапка.
- `SidebarInset` — составная часть (Inset).
- `SidebarMenu` — меню.
- `SidebarMenuBadge` — метка пункта меню.
- `SidebarMenuButton` — кнопка пункта меню.
- `SidebarMenuItem` — пункт меню.
- `SidebarProvider` — поставщик контекста.
- `SidebarSeparator` — разделитель.
- `SidebarTrigger` — триггер.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
