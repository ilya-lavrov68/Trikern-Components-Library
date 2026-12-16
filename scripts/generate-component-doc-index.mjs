import fs from "node:fs"
import path from "node:path"
import process from "node:process"

const root = process.cwd()
const docsDir = path.join(root, "packages/ui-demo/wiki/components")
const outputPath = path.join(root, "packages/ui-demo/src/lib/component-doc-index.json")
const checkOnly = process.argv.includes("--check")

function parseValue(rawValue) {
  const value = rawValue.trim()
  if (value.startsWith('"') && value.endsWith('"')) return JSON.parse(value)
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replaceAll("''", "'")
  return value
}

function headingId(label) {
  const knownIds = {
    Установка: "installation",
    Пример: "example",
    Использование: "usage",
    Варианты: "variants",
    API: "api",
    Доступность: "accessibility",
    "Экспорты модуля": "exports",
    "Связанные компоненты": "related",
  }
  if (knownIds[label]) return knownIds[label]

  return label
    .normalize("NFC")
    .toLocaleLowerCase("ru")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")
}

function readPage(fileName) {
  const source = fs.readFileSync(path.join(docsDir, fileName), "utf8")
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/)
  if (!match) throw new Error(`${fileName}: missing YAML frontmatter`)

  const fields = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z][a-z0-9_-]*):\s*(.*?)\s*$/))
      .filter(Boolean)
      .map(([, key, rawValue]) => [key, parseValue(rawValue)]),
  )
  const slug = fileName.replace(/\.mdx$/, "")
  if (fields.slug !== slug) throw new Error(`${fileName}: expected slug '${slug}', got '${fields.slug ?? "(missing)"}'`)

  for (const field of ["title", "category", "summary", "exports", "related"]) {
    if (typeof fields[field] !== "string" || !fields[field].trim()) {
      throw new Error(`${fileName}: missing frontmatter field '${field}'`)
    }
  }

  const body = source.slice(match[0].length)
  const labels = [...body.matchAll(/^##\s+(.+?)\s*#*\s*$/gm)].map((heading) => heading[1].trim())
  const sections = labels.map((label) => ({ id: headingId(label), label }))
  const duplicateIds = sections.filter((section, index) => sections.findIndex((item) => item.id === section.id) !== index)
  if (duplicateIds.length) throw new Error(`${fileName}: duplicate section headings: ${[...new Set(duplicateIds.map(({ label }) => label))].join(", ")}`)

  return {
    slug,
    title: fields.title,
    category: fields.category,
    summary: fields.summary,
    exports: fields.exports.split(",").map((name) => name.trim()).filter(Boolean),
    related: fields.related.split(",").map((name) => name.trim()).filter(Boolean),
    sections,
  }
}

const fileNames = fs.readdirSync(docsDir).filter((fileName) => fileName.endsWith(".mdx")).sort()
const index = fileNames.map(readPage)
const generated = `${JSON.stringify(index, null, 2)}\n`

if (checkOnly) {
  if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== generated) {
    console.error("Component metadata index is stale. Run npm run docs:index.")
    process.exit(1)
  }
  console.log(`Component metadata index is current: ${index.length} pages.`)
} else {
  fs.writeFileSync(outputPath, generated)
  console.log(`Generated component metadata index: ${index.length} pages.`)
}
