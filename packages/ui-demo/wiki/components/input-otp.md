---
slug: input-otp
title: "InputOTP"
category: "Формы"
summary: "Ввод одноразового кода по автоматически переключаемым ячейкам."
exports: "InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator"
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
import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@trikern/ui"

export function OTPExample() {
  const [code, setCode] = useState("")
  return (
    <InputOTP maxLength={6} value={code} onChange={setCode}>
      <InputOTPGroup>{Array.from({ length: 6 }, (_, index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup>
    </InputOTP>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`.

### Props компонентов

- `InputOTP.value?`: `string`.
- `InputOTP.maxLength`: `number`.
- `InputOTP.onComplete?`: `callback`.
- `InputOTP.containerClassName?`: `string`.
- `InputOTP.render?`: `callback`.
- `InputOTPSlot.index`: `number`.

### Экспорты модуля

- `InputOTP` — корневой компонент.
- `InputOTPGroup` — группа элементов.
- `InputOTPSlot` — слот содержимого.
- `InputOTPSeparator` — разделитель.

## Доступность

Связывайте каждый контрол с видимой подписью (`Label`/`Field`) или осмысленным `aria-label`. Ошибку и подсказку сообщайте через связанные описания, не только цветом.
