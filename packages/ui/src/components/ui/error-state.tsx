import * as React from "react"
import { DangerCircleIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * ErrorState — состояние ошибки: что упало, почему и что делать.
 *
 * ── Почему пропсы, а не слоты ─────────────────────────────────────────────
 *
 * У Empty части собираются слотом: пустой список — нормальное состояние, и
 * его тексты пишут под контекст. Ошибка — другое дело: три части обязательны
 * всегда. Тип требует `title`, `description` и `action`, поэтому отсутствие
 * любого поля — ошибка компиляции, а не «Something went wrong» на экране.
 *
 * ── Правила текста ────────────────────────────────────────────────────────
 *
 *   title        что именно не получилось: «Не удалось загрузить заказы»
 *   description  почему и что это значит для пользователя, без кодов
 *   action       следующее действие: повторить, изменить запрос, выйти
 *
 * «Что-то пошло не так» и «Неизвестная ошибка» запрещены: они не сообщают
 * ничего. Технический код для поддержки — в `detail`, не в описании.
 */
interface ErrorStateProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Что не получилось: конкретно, без «что-то пошло не так». */
  title: React.ReactNode
  /** Почему не получилось и что это значит для пользователя. */
  description: React.ReactNode
  /** Следующее действие: кнопка «Повторить», ссылка «Изменить фильтр». */
  action: React.ReactNode
  /** Техническая подробность для поддержки: код, идентификатор запроса. */
  detail?: React.ReactNode
}

function ErrorState({ className, title, description, action, detail, ...props }: ErrorStateProps) {
  return (
    <div
      data-slot="error-state"
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[var(--radius-item)] border border-destructive/25 bg-destructive/5 px-6 py-10 text-center",
        className,
      )}
      {...props}
    >
      <div data-slot="error-state-header" className="flex max-w-sm flex-col items-center gap-2">
        <h3 data-slot="error-state-title" className="flex items-center gap-2 text-base font-semibold">
          <DangerCircleIcon aria-hidden className="size-4 shrink-0 text-destructive" />
          {title}
        </h3>
        <p data-slot="error-state-description" className="text-base text-muted-foreground">
          {description}
        </p>
      </div>
      <div data-slot="error-state-action" className="flex flex-wrap items-center justify-center gap-2">
        {action}
      </div>
      {detail && (
        <p data-slot="error-state-detail" className="font-mono text-micro text-muted-foreground">
          {detail}
        </p>
      )}
    </div>
  )
}

export { ErrorState }
export type { ErrorStateProps }
