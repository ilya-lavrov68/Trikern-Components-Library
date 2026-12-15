---
slug: questionnaire
title: "Questionnaire"
category: "AI и сообщения"
summary: "Пошаговый опрос с сохранением ответов и завершением."
exports: "Questionnaire, QuestionnaireStep, QuestionnaireProps"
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
import { Questionnaire } from "@trikern/ui"

export function QuestionnaireExample() {
  return (
    <Questionnaire steps={[
      { id: "role", title: "Ваша роль", question: "Как вы работаете с компонентами?", options: ["Дизайнер", "Инженер"] },
    ]} onComplete={(answers) => console.log(answers)} />
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- `steps: QuestionnaireStep[]` обязателен; шаг содержит `id`, `title`, `question`, `options: string[]` и необязательный `helperText`.
- `onComplete?: (answers: Record<string, string>) => void` получает ответы по `id` шага; `finishLabel?` и `className?` принимают строки.
- `QuestionnaireStep` и `QuestionnaireProps` — экспортированные TypeScript-типы структуры шага и props.

### Экспорты модуля

- `Questionnaire` — корневой компонент.
- `QuestionnaireStep` — тип шага с вопросом и вариантами ответа.
- `QuestionnaireProps` — TypeScript-тип props опроса.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
