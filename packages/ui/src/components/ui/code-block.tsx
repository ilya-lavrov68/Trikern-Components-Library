"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * CodeBlock — блок кода с кнопкой копирования.
 *
 *   <CodeBlock code={snippet} language="tsx" filename="button.tsx" />
 *
 * Копирование — главное действие: без него пользователь выделяет текст
 * мышью и ловит лишние отступы. Кнопка меняется на галочку на 2 секунды
 * и объявляет результат через aria-live — иначе разница не видна
 * скринридеру.
 *
 * Подсветку синтаксиса не навязываем: подключите shiki или prism-react-renderer
 * и передайте готовый ReactNode в children. Это оставляет библиотеку
 * свободной от тяжёлых зависимостей.
 */
interface CodeBlockProps extends Omit<React.ComponentProps<"div">, "children"> {
  code: string
  language?: string
  filename?: string
  children?: React.ReactNode
}

function CodeBlock({ code, language, filename, children, className, ...props }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [code])

  const hasHeader = Boolean(filename || language)

  const copyButton = (className?: string) => (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Скопировано" : "Скопировать код"}
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-item)] text-muted-foreground outline-none",
        "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        className,
      )}
    >
      {copied ? <CheckIcon className="size-4" aria-hidden /> : <CopyIcon className="size-4" aria-hidden />}
    </button>
  )

  return (
    <div
      data-slot="code-block"
      className={cn("relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className)}
      {...props}
    >
      {hasHeader ? (
        <div className="flex min-h-8 shrink-0 items-center gap-2 border-b border-border px-3 py-0.5 text-micro text-muted-foreground">
          <span className="min-w-0 flex-1 truncate font-mono">{filename ?? language}</span>
          {filename && language && <span className="shrink-0">{language}</span>}
          {copyButton("ml-1")}
        </div>
      ) : (
        copyButton("absolute top-2 right-2")
      )}
      <pre className={cn("overflow-x-auto p-4 text-small leading-relaxed", !hasHeader && "pt-12")}>
        <code className="font-mono">{children ?? code}</code>
      </pre>
      <span aria-live="polite" className="sr-only">
        {copied ? "Код скопирован" : ""}
      </span>
    </div>
  )
}

export { CodeBlock }
export type { CodeBlockProps }
