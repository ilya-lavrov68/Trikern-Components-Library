import * as React from "react"
import { FileText, X } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Attachment — прикреплённый файл: иконка, имя, размер, удаление.
 *
 *   <Attachment name="brief.pdf" size="248 КБ" onRemove={() => …} />
 *
 * Показывает файл до отправки — пользователь видит, что именно приложил,
 * а не полагается на память. Кнопка удаления обязательна: ошибочно
 * выбранный файл надо убрать без перезагрузки формы.
 *
 * Размер форматируйте в человекочитаемом виде (КБ, МБ), а не байтами.
 * Для изображений вместо иконки показывайте миниатюру — так проще узнать
 * файл.
 */
interface AttachmentProps extends React.ComponentProps<"div"> {
  name: string
  size?: string
  icon?: React.ReactNode
  onRemove?: () => void
  removeLabel?: string
}

function Attachment({
  name,
  size,
  icon,
  onRemove,
  removeLabel = "Удалить файл",
  className,
  ...props
}: AttachmentProps) {
  return (
    <div
      data-slot="attachment"
      className={cn(
        "flex max-w-xs items-center gap-2.5 rounded-[var(--radius-item)] border border-border bg-muted/40 px-2.5 py-2",
        className,
      )}
      {...props}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-item)] bg-background text-muted-foreground">
        {icon ?? <FileText className="size-4" aria-hidden />}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base font-medium">{name}</span>
        {size && <span className="text-nano text-muted-foreground">{size}</span>}
      </span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          // size-7 (28px): WCAG 2.2 требует цель от 24px, а p-1 вокруг
          // иконки 14px давал 22px — на тач-экране промах.
          className="ml-auto grid size-7 shrink-0 place-items-center rounded-[var(--radius-item)] text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:text-foreground active:duration-[var(--motion-instant)] focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      )}
    </div>
  )
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-group" className={cn("flex flex-wrap gap-2", className)} {...props} />
}

export { Attachment, AttachmentGroup }
export type { AttachmentProps }
