import * as React from "react"

import { cn } from "../../lib/utils"
import { fieldBase, fieldStates } from "./input"

/**
 * Textarea — многострочное поле в том же ритме, что и Input.
 *
 * Стили берутся из общей фабрики (fieldBase/fieldStates в input.tsx),
 * а не переписываются здесь: иначе Textarea незаметно разойдётся с Input
 * по фону, рамке или фокусу — ровно это и случилось (bg-background
 * против bg-card у соседнего поля).
 *
 * Ресайз вертикальный: горизонтальный ломает сетку формы.
 * Счётчик символов — отдельным блоком рядом с label (см. Field).
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 px-3 py-2",
        fieldBase,
        fieldStates,
        "field-sizing-content resize-y",
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
