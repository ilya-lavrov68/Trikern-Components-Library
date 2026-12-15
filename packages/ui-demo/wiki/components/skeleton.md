---
slug: skeleton
title: "Skeleton"
category: "Компоновка"
summary: "Нейтральная заглушка на время загрузки содержимого."
exports: "Skeleton, SkeletonGroup"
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
import { Skeleton, SkeletonGroup } from "@trikern/ui"

export function SkeletonExample() {
  return (<SkeletonGroup><Skeleton className="h-5 w-1/3" /><Skeleton className="mt-3 h-4 w-full" /><Skeleton className="mt-2 h-4 w-4/5" /><Skeleton className="mt-5 h-20 w-full rounded-xl" /></SkeletonGroup>)
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `Skeleton`, `SkeletonGroup`.

### Props компонентов

- `SkeletonGroup.loading?`: `boolean`.
- `SkeletonGroup.label?`: `string`.

### Экспорты модуля

- `Skeleton` — корневой компонент.
- `SkeletonGroup` — группа элементов.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
