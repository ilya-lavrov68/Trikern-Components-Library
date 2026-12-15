import * as React from "react"

import { CodeBlock } from "@trikern/ui"

const SECTION_IDS: Record<string, string> = {
  "Установка": "installation",
  "Пример": "example",
  "Варианты": "variants",
  "API": "api",
  "Экспорты модуля": "exports",
  "Доступность": "accessibility",
}

function inlineNodes(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean)

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={key} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">{part.slice(1, -1)}</code>
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return <a key={key} href={link[2]} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">{link[1]}</a>
    }
    return part
  })
}

function headingId(title: string) {
  return SECTION_IDS[title] ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export function WikiMarkdown({ source }: { source: string }) {
  const lines = source.split(/\r?\n/)
  const blocks: React.ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index += 1
      continue
    }

    const fence = line.match(/^```([a-z0-9_-]*)\s*$/i)
    if (fence) {
      const codeLines: string[] = []
      index += 1
      while (index < lines.length && !/^```\s*$/.test(lines[index])) {
        codeLines.push(lines[index])
        index += 1
      }
      if (index < lines.length) index += 1
      blocks.push(
        <CodeBlock
          key={`code-${blocks.length}`}
          code={codeLines.join("\n")}
          language={fence[1] || "text"}
          className="min-w-0"
        />,
      )
      continue
    }

    const heading = line.match(/^(#{2,3})\s+(.+?)\s*#*$/)
    if (heading) {
      const level = heading[1].length
      const title = heading[2].trim()
      const id = headingId(title)
      blocks.push(
        level === 2
          ? <h2 key={`heading-${blocks.length}`} id={id} className="scroll-mt-24 border-b border-border pb-2 font-heading text-h2 font-semibold tracking-tight">{title}</h2>
          : <h3 key={`heading-${blocks.length}`} id={id} className="scroll-mt-24 font-heading text-h3 font-semibold tracking-tight">{title}</h3>,
      )
      index += 1
      continue
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*]\s+/, ""))
        index += 1
      }
      blocks.push(
        <ul key={`list-${blocks.length}`} className="grid list-disc gap-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-foreground/50">
          {items.map((item, itemIndex) => <li key={itemIndex}>{inlineNodes(item, `list-${blocks.length}-${itemIndex}`)}</li>)}
        </ul>,
      )
      continue
    }

    const paragraph: string[] = [line]
    index += 1
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^```/.test(lines[index]) &&
      !/^#{2,3}\s/.test(lines[index]) &&
      !/^\s*[-*]\s+/.test(lines[index])
    ) {
      paragraph.push(lines[index])
      index += 1
    }
    blocks.push(
      <p key={`paragraph-${blocks.length}`} className="text-base leading-relaxed text-muted-foreground">
        {inlineNodes(paragraph.join(" "), `paragraph-${blocks.length}`)}
      </p>,
    )
  }

  return <div className="grid min-w-0 gap-5">{blocks}</div>
}
