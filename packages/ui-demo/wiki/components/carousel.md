---
slug: carousel
title: "Carousel"
category: "Данные"
summary: "Свайп-лента с клавиатурной и кнопочной навигацией."
exports: "Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselApi"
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
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@trikern/ui"

export function CarouselExample() {
  return (
    <Carousel opts={{ loop: true }}>
      <CarouselContent>
        {["Обзор", "Формы", "Данные"].map((title) => (
          <CarouselItem key={title} className="basis-4/5">
            <div className="rounded-xl border p-5">{title}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Carousel.orientation?`: `"vertical" | "horizontal"`.

## API

- Экспорты модуля: `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselApi`.
- `CarouselApi` — тип API Embla, который передаётся в callback `setApi` для управления прокруткой.

### Props компонентов

- `Carousel.opts?`: параметры Embla (`CarouselOptions`).
- `Carousel.plugins?`: `plugin[]`.
- `Carousel.orientation?`: `"vertical" | "horizontal"`.
- `Carousel.setApi?`: `callback`.

### Экспорты модуля

- `Carousel` — корневой компонент.
- `CarouselContent` — контент.
- `CarouselItem` — элемент группы.
- `CarouselPrevious` — переход назад.
- `CarouselNext` — переход вперёд.
- `CarouselApi` — TypeScript-тип API Embla.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
