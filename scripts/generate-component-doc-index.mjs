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

function readMetadata(fileName) {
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
  const slug = fileName.replace(/\.md$/, "")
  if (fields.slug !== slug) throw new Error(`${fileName}: expected slug '${slug}', got '${fields.slug ?? "(missing)"}'`)

  for (const field of ["title", "category", "summary", "exports"]) {
    if (typeof fields[field] !== "string" || !fields[field].trim()) {
      throw new Error(`${fileName}: missing frontmatter field '${field}'`)
    }
  }

  return {
    slug,
    title: fields.title,
    category: fields.category,
    summary: fields.summary,
    exports: fields.exports.split(",").map((name) => name.trim()).filter(Boolean),
  }
}

const fileNames = fs.readdirSync(docsDir).filter((fileName) => fileName.endsWith(".md")).sort()
const index = fileNames.map(readMetadata)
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
