---
slug: marker
title: "Marker"
category: "AI и сообщения"
summary: "Небольшая статусная метка, встроенная в текстовый контекст."
exports: "Marker"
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
import { Marker } from "@trikern/ui"

export function MarkerExample() {
  return (<div className="flex gap-5"><Marker variant="success">Проверено</Marker><Marker variant="warning">Ожидает проверки</Marker><Marker variant="danger">Требует внимания</Marker></div>)
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Marker.variant?`: `"default" | "info" | "warning" | "success" | "danger"`.

## API

- Экспорты модуля: `Marker`.

### Props компонентов

- `Marker.variant?`: `"default" | "info" | "warning" | "success" | "danger"`.
- `Marker.icon?`: `ReactNode`.

### Экспорты модуля

- `Marker` — корневой компонент.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
