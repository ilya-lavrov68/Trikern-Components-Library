"use client"

import * as React from "react"
// avoid-ai-design-ignore: I3 — Check/Copy — состояния кнопки копирования
import { Check, Copy } from "lucide-react"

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

  return (
    <div
      data-slot="code-block"
      className={cn("relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className)}
      {...props}
    >
      {(filename || language) && (
        <div className="flex items-center justify-between gap-2 border-b px-3 py-1.5 text-micro text-muted-foreground">
          <span className="truncate font-mono">{filename ?? language}</span>
          {filename && language && <span className="shrink-0">{language}</span>}
        </div>
      )}
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Скопировано" : "Скопировать код"}
        className="absolute top-1.5 right-1.5 rounded-[var(--radius-item)] p-1.5 text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:text-foreground active:duration-[var(--motion-instant)] focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
      <pre className="overflow-x-auto p-4 text-small leading-relaxed">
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
