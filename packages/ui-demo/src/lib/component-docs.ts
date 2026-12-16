import {
  COMPONENT_DOCS_BY_SLUG,
  type ComponentDocMetadata,
} from "./component-doc-index"

export interface ComponentDoc extends ComponentDocMetadata {
  body: string
  exampleCode: string
  installCode: string
}

/** Keep Wiki source out of the app shell; only the selected page is imported. */
const sources = import.meta.glob("../../wiki/components/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>

function parseFrontmatter(source: string) {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/)
  if (!match) throw new Error("Component wiki page is missing frontmatter")

  const values = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z][a-z0-9_-]*):\s*(.*?)\s*$/))
      .filter((entry): entry is RegExpMatchArray => Boolean(entry))
      .map(([, key, rawValue]) => {
        const value = rawValue.trim()
        if (value.startsWith('"') && value.endsWith('"')) return [key, JSON.parse(value)]
        if (value.startsWith("'") && value.endsWith("'")) return [key, value.slice(1, -1).replaceAll("''", "'")]
        return [key, value]
      }),
  )

  return { values, body: source.slice(match[0].length).trim() }
}

function sectionBody(markdown: string, heading: string) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const match = markdown.match(new RegExp(`^## ${escaped}\\s*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"))
  return match?.[1]?.trim() ?? ""
}

function firstFence(markdown: string) {
  return markdown.match(/^```[a-z0-9_-]*\s*\r?\n([\s\S]*?)\r?\n```/im)?.[1]?.trim() ?? ""
}

function readDoc(metadata: ComponentDocMetadata, source: string): ComponentDoc {
  const { values, body } = parseFrontmatter(source)
  const exampleCode = firstFence(sectionBody(body, "Пример"))
  const installCode = firstFence(sectionBody(body, "Установка"))
  const documentedExports = typeof values.exports === "string" ? values.exports : ""
  const exports = documentedExports.split(",").map((name: string) => name.trim()).filter(Boolean)

  const hasStaleMetadata =
    values.slug !== metadata.slug ||
    values.title !== metadata.title ||
    values.category !== metadata.category ||
    values.summary !== metadata.summary ||
    exports.join("\0") !== metadata.exports.join("\0")

  if (hasStaleMetadata || !exampleCode || !installCode) {
    throw new Error(`Component wiki metadata is incomplete or stale: ${metadata.slug}`)
  }

  return { ...metadata, body, exampleCode, installCode }
}

export async function loadComponentDoc(slug: string): Promise<ComponentDoc | undefined> {
  const metadata = COMPONENT_DOCS_BY_SLUG.get(slug)
  if (!metadata) return undefined

  const sourcePath = `../../wiki/components/${slug}.md`
  const loadSource = sources[sourcePath]
  if (!loadSource) throw new Error(`Missing component wiki source: ${slug}.md`)

  return readDoc(metadata, await loadSource())
}

export const COMPONENT_DOC_SECTIONS = [
  { id: "example", label: "Пример" },
  { id: "installation", label: "Установка" },
  { id: "variants", label: "Варианты" },
  { id: "api", label: "API" },
  { id: "exports", label: "Экспорты модуля" },
  { id: "accessibility", label: "Доступность" },
] as const

export function getComponentDocSections(markdown: string) {
  const headings = [...markdown.matchAll(/^## (.+?)\s*$/gm)].map((match) => match[1].trim())
  return headings.map((heading) => {
    const known = COMPONENT_DOC_SECTIONS.find((section) => section.label === heading)
    const id = known?.id ?? heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    return { id, label: heading }
  })
}

export function markdownWithoutSections(markdown: string, excluded: string[]) {
  const lines = markdown.split(/\r?\n/)
  const result: string[] = []
  let skipping = false

  for (const line of lines) {
    const heading = line.match(/^## (.+?)\s*$/)?.[1]?.trim()
    if (heading) skipping = excluded.includes(heading)
    if (!skipping) result.push(line)
  }

  return result.join("\n").trim()
}
