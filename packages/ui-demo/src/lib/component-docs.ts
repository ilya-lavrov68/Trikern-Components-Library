export interface ComponentDoc {
  slug: string
  title: string
  category: string
  summary: string
  exports: string[]
  body: string
  exampleCode: string
  installCode: string
}

const sources = import.meta.glob("../../wiki/components/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>

function parseFrontmatter(source: string) {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/)
  if (!match) throw new Error("Component wiki page is missing frontmatter")

  const values = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z][a-z0-9_-]*):\s*(.*?)\s*$/))
      .filter((entry): entry is RegExpMatchArray => Boolean(entry))
      .map(([, key, rawValue]) => [key, rawValue.replace(/^\"|\"$/g, "").replaceAll('\\"', '"')]),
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

function readDoc(path: string, source: string): ComponentDoc {
  const { values, body } = parseFrontmatter(source)
  const slug = path.split("/").at(-1)?.replace(/\.md$/, "") ?? ""
  const exampleCode = firstFence(sectionBody(body, "Пример"))
  const installCode = firstFence(sectionBody(body, "Установка"))

  if (!values.title || !values.category || !values.summary || !values.exports || !exampleCode || !installCode) {
    throw new Error(`Incomplete component wiki page: ${path}`)
  }

  return {
    slug,
    title: values.title,
    category: values.category,
    summary: values.summary,
    exports: values.exports.split(",").map((name) => name.trim()).filter(Boolean),
    body,
    exampleCode,
    installCode,
  }
}

export const COMPONENT_DOCS = Object.entries(sources)
  .map(([path, source]) => readDoc(path, source))
  .sort((a, b) => a.title.localeCompare(b.title, "ru"))

export const COMPONENT_DOCS_BY_SLUG = new Map(COMPONENT_DOCS.map((doc) => [doc.slug, doc]))

export const COMPONENT_CATEGORIES = [...new Set(COMPONENT_DOCS.map((doc) => doc.category))]
  .sort((a, b) => a.localeCompare(b, "ru"))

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
