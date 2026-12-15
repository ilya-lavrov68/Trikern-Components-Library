---
slug: navigation-menu
title: "NavigationMenu"
category: "Навигация"
summary: "Навигационный список с раскрываемым содержимым."
exports: "NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport"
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
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@trikern/ui"

export function NavigationMenuExample() {
  return (
    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Продукт</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="#">Каталог компонентов</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="#">Документация</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `NavigationMenu.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `NavigationMenu`, `NavigationMenuContent`, `NavigationMenuIndicator`, `NavigationMenuItem`, `NavigationMenuLink`, `NavigationMenuList`, `NavigationMenuTrigger`, `NavigationMenuViewport`.

### Props компонентов

- `NavigationMenu.value?`: `string`.
- `NavigationMenu.defaultValue?`: `string`.
- `NavigationMenu.onValueChange?`: `callback`.
- `NavigationMenu.dir?`: `"ltr" | "rtl"`.
- `NavigationMenu.orientation?`: `"vertical" | "horizontal"`.
- `NavigationMenu.delayDuration?`: `number`.
- `NavigationMenu.skipDelayDuration?`: `number`.
- `NavigationMenu.activationMode?`: `"manual" | "automatic"`.
- `NavigationMenu.asChild?`: `boolean`.
- `NavigationMenu.viewport?`: `boolean`.
- `NavigationMenuContent.forceMount?`: `true`.
- `NavigationMenuContent.asChild?`: `boolean`.
- `NavigationMenuIndicator.forceMount?`: `true`.
- `NavigationMenuIndicator.asChild?`: `boolean`.
- `NavigationMenuItem.value?`: `string`.
- `NavigationMenuItem.asChild?`: `boolean`.
- `NavigationMenuLink.onSelect?`: `callback`.
- `NavigationMenuLink.asChild?`: `boolean`.
- `NavigationMenuList.asChild?`: `boolean`.
- `NavigationMenuTrigger.asChild?`: `boolean`.
- `NavigationMenuViewport.forceMount?`: `true`.
- `NavigationMenuViewport.asChild?`: `boolean`.

### Экспорты модуля

- `NavigationMenu` — корневой компонент.
- `NavigationMenuContent` — контент.
- `NavigationMenuIndicator` — составная часть (Indicator).
- `NavigationMenuItem` — элемент группы.
- `NavigationMenuLink` — ссылка.
- `NavigationMenuList` — список вариантов.
- `NavigationMenuTrigger` — триггер.
- `NavigationMenuViewport` — область просмотра.

## Доступность

Сохраняйте клавиатурную навигацию и управление фокусом. Для триггера задавайте понятный текст или `aria-label`; не скрывайте индикатор фокуса.
