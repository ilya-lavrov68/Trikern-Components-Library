"use client"

import * as React from "react"
import { ArrowDown } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * MessageScroller — лента сообщений, которая держится у нижнего края.
 *
 *   <MessageScroller>
 *     <MessageGroup>{messages.map(...)}</MessageGroup>
 *   </MessageScroller>
 *
 * Проблема, которую решает: при появлении нового сообщения лента не
 * прыгает вниз, если пользователь читает историю выше. Кнопка «вниз»
 * появляется только когда есть что прокручивать — и исчезает, когда
 * пользователь вернулся к последнему сообщению.
 *
 * Почему не ScrollArea: нужна логика «прилипания» к низу и собственная
 * кнопка. Прокрутка слушается через onScroll, поэтому автоскролл срабатывает
 * только когда пользователь уже внизу.
 */
interface MessageScrollerProps extends React.ComponentProps<"div"> {
  autoScroll?: boolean
  bottomLabel?: string
}

function MessageScroller({ className, children, autoScroll = true, bottomLabel = "Вниз", ...props }: MessageScrollerProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [atBottom, setAtBottom] = React.useState(true)

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = ref.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior })
  }, [])

  const handleScroll = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight
    setAtBottom(distance < 24)
  }, [])

  React.useEffect(() => {
    if (autoScroll && atBottom) scrollToBottom("auto")
  }, [autoScroll, atBottom, scrollToBottom, children])

  return (
    <div className={cn("relative", className)}>
      <div
        ref={ref}
        onScroll={handleScroll}
        data-slot="message-scroller"
        role="log"
        aria-live="polite"
        className="max-h-[32rem] overflow-y-auto overscroll-contain px-1"
        {...props}
      >
        {children}
      </div>
      {!atBottom && (
        <button
          type="button"
          onClick={() => scrollToBottom()}
          className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-micro transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:duration-[var(--motion-instant)] focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none"
        >
          <ArrowDown className="size-3" aria-hidden />
          {bottomLabel}
        </button>
      )}
    </div>
  )
}

export { MessageScroller }
export type { MessageScrollerProps }
