import * as React from "react"
import { AltArrowRightIcon } from "@solar-icons/react/linear"
import { CodeBlock, cn } from "@trikern/ui"
import type { MDXComponents } from "mdx/types"

import ComponentPreview from "../components/ComponentPreview"
import {
  COMPONENT_DOCS_BY_SLUG,
  type ComponentDocMetadata,
} from "./component-doc-index"

const INSTALLATION_CODE = `# Из корня монорепозитория
npm pack -w @trikern/ui
npm install /path/to/trikern-ui-0.1.0.tgz`
const STYLES_CODE = `import "@trikern/ui/styles.css"`

function textContent(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textContent).join("")
  if (React.isValidElement(node)) {
    return textContent((node.props as { children?: React.ReactNode }).children)
  }
  return ""
}

function headingId(label: string) {
  return label
    .normalize("NFC")
    .toLocaleLowerCase("ru")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")
}

function RelatedComponents({ metadata }: { metadata: ComponentDocMetadata }) {
  const related = metadata.related
    .map((slug) => COMPONENT_DOCS_BY_SLUG.get(slug))
    .filter((doc): doc is ComponentDocMetadata => Boolean(doc))

  if (related.length === 0) return null

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {related.map((doc) => (
        <a
          key={doc.slug}
          href={`#/components/${doc.slug}`}
          className="group min-w-0 rounded-[var(--radius-item)] border border-border p-4 outline-none transition-colors hover:border-foreground/25 hover:bg-muted/30 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
        >
          <span className="flex items-center justify-between gap-3 text-small font-semibold text-foreground">
            <span className="min-w-0 truncate">{doc.title}</span>
            <AltArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="mt-1 block text-micro leading-relaxed text-muted-foreground">{doc.summary}</span>
        </a>
      ))}
    </div>
  )
}

/** Components used inside the real MDX source pages for consistent site chrome. */
export function createComponentDocMdxComponents(metadata: ComponentDocMetadata): MDXComponents {
  return {
    h1: ({ children, className, ...props }: React.ComponentProps<"h1">) => (
      <h1 className={cn("font-heading text-h2 font-semibold tracking-tight", className)} {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, className, id, ...props }: React.ComponentProps<"h2">) => {
      const label = textContent(children).trim()
      const section = metadata.sections.find((entry) => entry.label === label)
      return (
        <h2
          {...props}
          id={section?.id ?? id ?? headingId(label)}
          className={cn("scroll-mt-24 border-b border-border pb-2 font-heading text-h2 font-semibold tracking-tight", className)}
        >
          {children}
        </h2>
      )
    },
    h3: ({ children, className, id, ...props }: React.ComponentProps<"h3">) => (
      <h3
        {...props}
        id={id ?? headingId(textContent(children).trim())}
        className={cn("scroll-mt-24 font-heading text-h3 font-semibold tracking-tight", className)}
      >
        {children}
      </h3>
    ),
    p: ({ children, className, ...props }: React.ComponentProps<"p">) => (
      <p className={cn("text-base leading-relaxed text-muted-foreground", className)} {...props}>{children}</p>
    ),
    ul: ({ children, className, ...props }: React.ComponentProps<"ul">) => (
      <ul className={cn("grid list-disc gap-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-foreground/50", className)} {...props}>{children}</ul>
    ),
    ol: ({ children, className, ...props }: React.ComponentProps<"ol">) => (
      <ol className={cn("grid list-decimal gap-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-foreground/60", className)} {...props}>{children}</ol>
    ),
    li: ({ children, className, ...props }: React.ComponentProps<"li">) => (
      <li className={cn("pl-1", className)} {...props}>{children}</li>
    ),
    a: ({ children, className, href, ...props }: React.ComponentProps<"a">) => {
      const external = Boolean(href && /^https?:\/\//i.test(href))
      return (
        <a
          {...props}
          href={href}
          target={external ? "_blank" : props.target}
          rel={external ? "noreferrer" : props.rel}
          className={cn("font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground", className)}
        >
          {children}
        </a>
      )
    },
    blockquote: ({ children, className, ...props }: React.ComponentProps<"blockquote">) => (
      <blockquote className={cn("border-l-2 border-border pl-4 text-muted-foreground", className)} {...props}>{children}</blockquote>
    ),
    code: ({ children, className, ...props }: React.ComponentProps<"code">) => (
      <code
        className={cn("rounded-[var(--radius-control)] bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground", className)}
        {...props}
      >
        {children}
      </code>
    ),
    pre: ({ children }: React.ComponentProps<"pre">) => {
      const codeElement = React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)
        ? children
        : undefined
      const languageClass = codeElement?.props.className ?? "language-text"
      const language = languageClass.match(/language-([\w.+-]+)/)?.[1] ?? "text"
      const code = textContent(codeElement?.props.children ?? children).replace(/\n$/, "")
      return <CodeBlock code={code} language={language} className="min-w-0" />
    },
    table: ({ children, className, ...props }: React.ComponentProps<"table">) => (
      <div className="my-4 min-w-0 overflow-x-auto rounded-[var(--radius-item)] border border-border">
        <table className={cn("w-full border-collapse text-left text-small", className)} {...props}>{children}</table>
      </div>
    ),
    thead: ({ children, className, ...props }: React.ComponentProps<"thead">) => (
      <thead className={cn("bg-muted/60", className)} {...props}>{children}</thead>
    ),
    tr: ({ children, className, ...props }: React.ComponentProps<"tr">) => (
      <tr className={cn("border-b border-border last:border-0", className)} {...props}>{children}</tr>
    ),
    th: ({ children, className, ...props }: React.ComponentProps<"th">) => (
      <th className={cn("whitespace-nowrap px-3 py-2.5 font-semibold text-foreground sm:px-4", className)} {...props}>{children}</th>
    ),
    td: ({ children, className, ...props }: React.ComponentProps<"td">) => (
      <td className={cn("min-w-28 px-3 py-2.5 align-top text-muted-foreground sm:px-4", className)} {...props}>{children}</td>
    ),
    hr: ({ className, ...props }: React.ComponentProps<"hr">) => (
      <hr className={cn("my-2 border-border", className)} {...props} />
    ),
    Preview: ({ slug }: { slug?: string }) => (
      <div className="my-6 min-w-0 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-muted/30 p-3 sm:p-4">
        <p className="mb-3 text-micro font-medium text-muted-foreground">Живой пример</p>
        <ComponentPreview slug={slug ?? metadata.slug} />
      </div>
    ),
    Installation: () => (
      <div className="grid gap-3">
        <p className="text-base leading-relaxed text-muted-foreground">
          Пакет пока не опубликован в npm. Соберите архив из корня монорепозитория, установите его и подключите стили один раз в точке входа приложения.
        </p>
        <CodeBlock code={INSTALLATION_CODE} language="bash" filename="Terminal" className="min-w-0" />
        <p className="text-micro text-muted-foreground">В том же файле импортируйте стили библиотеки:</p>
        <CodeBlock code={STYLES_CODE} language="tsx" filename="src/main.tsx" className="min-w-0" />
      </div>
    ),
    RelatedComponents: () => <RelatedComponents metadata={metadata} />,
  }
}
