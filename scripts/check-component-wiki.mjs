import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import ts from "typescript"

const root = process.cwd()
const componentDir = path.join(root, "packages/ui/src/components/ui")
const docsDir = path.join(root, "packages/ui-demo/wiki/components")
const indexPath = path.join(root, "packages/ui/src/index.ts")
const indexSource = fs.readFileSync(indexPath, "utf8")
const modules = [...indexSource.matchAll(/export\s+\*\s+from\s+["']\.\/components\/ui\/([^"']+)["']/g)]
  .map((match) => match[1])
  .sort()

const requiredSections = ["Установка", "Использование", "Варианты", "API", "Доступность", "Связанные компоненты"]
const errors = []
const examples = []
const expectedSlugs = new Set(modules)
const pageMetadata = new Map()

function parseValue(rawValue) {
  const value = rawValue.trim()
  if (value.startsWith('"') && value.endsWith('"')) return JSON.parse(value)
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replaceAll("''", "'")
  return value
}

function readFrontmatter(source, fileName) {
  const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/)
  if (!frontmatter) {
    errors.push(`${fileName}: missing YAML frontmatter`)
    return undefined
  }

  return Object.fromEntries(
    frontmatter[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z][a-z0-9_-]*):\s*(.*?)\s*$/))
      .filter(Boolean)
      .map(([, key, rawValue]) => [key, parseValue(rawValue)]),
  )
}

function sectionContent(source, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const match = source.match(new RegExp(`^## ${escaped}\\s*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"))
  return match?.[1] ?? ""
}

function getExportedNames(source) {
  const names = new Set()
  for (const match of source.matchAll(/export\s+(?:type\s+)?\{([\s\S]*?)\}/g)) {
    for (const item of match[1].split(",")) {
      const declaration = item.trim().replace(/^type\s+/, "")
      const [original, alias] = declaration.split(/\s+as\s+/)
      const name = (alias ?? original).trim()
      if (/^[A-Za-z_$][\w$]*$/.test(name)) names.add(name)
    }
  }
  for (const match of source.matchAll(/^export\s+(?:const|function|class|type|interface)\s+([A-Za-z_$][\w$]*)/gm)) {
    names.add(match[1])
  }
  // The catalog frontmatter lists React/TypeScript exports. Lowercase helpers
  // remain available in the API notes, but do not create component pages.
  return [...names].filter((name) => /^[A-Z]/.test(name))
}

for (const slug of modules) {
  const sourcePath = path.join(componentDir, `${slug}.tsx`)
  if (!fs.existsSync(sourcePath)) {
    errors.push(`Missing source module: ${slug}.tsx`)
    continue
  }

  const docFile = `${slug}.mdx`
  const docPath = path.join(docsDir, docFile)
  if (!fs.existsSync(docPath)) {
    errors.push(`Missing component MDX page: packages/ui-demo/wiki/components/${docFile}`)
    continue
  }

  const doc = fs.readFileSync(docPath, "utf8")
  const metadata = readFrontmatter(doc, docFile)
  if (!metadata) continue
  pageMetadata.set(slug, metadata)

  for (const key of ["slug", "title", "category", "summary", "exports", "related"]) {
    if (!metadata[key]) errors.push(`${docFile}: missing frontmatter field '${key}'`)
  }
  if (metadata.slug && metadata.slug !== slug) {
    errors.push(`${docFile}: frontmatter slug is '${metadata.slug}', expected '${slug}'`)
  }

  const missingSections = requiredSections.filter((heading) => !new RegExp(`^## ${heading}\\s*$`, "m").test(doc))
  if (missingSections.length) errors.push(`${docFile}: missing sections ${missingSections.join(", ")}`)
  const sectionPositions = requiredSections.map((heading) => doc.indexOf(`## ${heading}`))
  if (sectionPositions.every((position) => position >= 0)
    && sectionPositions.some((position, index) => index > 0 && position <= sectionPositions[index - 1])) {
    errors.push(`${docFile}: component sections are out of order`)
  }
  const previewPattern = new RegExp(`<Preview\\s+slug=["']${slug}["']\\s*\\/>`)
  const previewPosition = doc.search(previewPattern)
  if (previewPosition < 0) {
    errors.push(`${docFile}: add the component's live <Preview slug="${slug}" /> near the top`)
  } else if (previewPosition > doc.indexOf("## Установка")) {
    errors.push(`${docFile}: place the live preview before installation`)
  }
  if (!/<Installation\s*\/>/.test(doc)) errors.push(`${docFile}: render the shared installation instructions with <Installation />`)
  if (!/<RelatedComponents\s*\/>/.test(doc)) errors.push(`${docFile}: render related component links with <RelatedComponents />`)

  const usage = sectionContent(doc, "Использование")
  const example = usage.match(/```(?:tsx|ts|jsx)\s*\r?\n([\s\S]*?)\r?\n```/i)
  if (!example || !example[1].trim()) errors.push(`${docFile}: add a non-empty TS/TSX code example under '## Использование'`)
  else examples.push({ slug, code: example[1] })

  if (/Корневой элемент принимает типизированные props соответствующего HTML-элемента или Radix-примитива/.test(doc)) {
    errors.push(`${docFile}: replace the generic API placeholder with component-specific props`)
  }
  if (/Составляйте состояние из публичных props и экспортированных частей компонента/.test(doc)
    || /Состояния задаются базовым компонентом, а дополнительные возможности/.test(doc)) {
    errors.push(`${docFile}: replace the generic Variants placeholder with documented modes or state behavior`)
  }

  const related = typeof metadata.related === "string"
    ? metadata.related.split(",").map((name) => name.trim()).filter(Boolean)
    : []
  if (related.length === 0) errors.push(`${docFile}: add at least one related component slug to frontmatter`)
  if (related.includes(slug)) errors.push(`${docFile}: related components must not include the page itself`)
  const duplicateRelated = related.filter((name, index) => related.indexOf(name) !== index)
  if (duplicateRelated.length) errors.push(`${docFile}: duplicate related slugs: ${[...new Set(duplicateRelated)].join(", ")}`)

  const source = fs.readFileSync(sourcePath, "utf8")
  const exportedNames = getExportedNames(source)
  const documentedNames = new Set((metadata.exports ?? "").split(/[,|]/).map((name) => name.trim()).filter(Boolean))
  const missingExports = exportedNames.filter((name) => !documentedNames.has(name))
  if (missingExports.length) {
    errors.push(`${docFile}: exports missing from frontmatter: ${missingExports.join(", ")}`)
  }
  const staleExports = [...documentedNames].filter((name) => /^[A-Z]/.test(name) && !exportedNames.includes(name))
  if (staleExports.length) {
    errors.push(`${docFile}: exports not found in source module: ${staleExports.join(", ")}`)
  }
}

for (const [slug, metadata] of pageMetadata) {
  const related = typeof metadata.related === "string"
    ? metadata.related.split(",").map((name) => name.trim()).filter(Boolean)
    : []
  for (const relatedSlug of related) {
    if (!expectedSlugs.has(relatedSlug)) {
      errors.push(`${slug}.mdx: related component '${relatedSlug}' has no exported UI page`)
    }
  }
}

if (fs.existsSync(docsDir)) {
  for (const entry of fs.readdirSync(docsDir)) {
    if (entry.endsWith(".md")) errors.push(`Legacy Markdown page: ${entry}; component docs must use MDX`)
    if (!entry.endsWith(".mdx")) continue
    const slug = entry.slice(0, -4)
    if (!expectedSlugs.has(slug)) errors.push(`Orphan component MDX page: ${entry} (no exported UI module '${slug}')`)
  }
} else {
  errors.push(`Missing component documentation directory: ${path.relative(root, docsDir)}`)
}

function checkExampleTypes() {
  if (examples.length === 0) return

  const virtualFiles = new Map(
    examples.map(({ slug, code }) => [path.join(root, "packages/ui-demo/src/.wiki-check", `${slug}.tsx`), code]),
  )
  const options = {
    target: ts.ScriptTarget.ES2022,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    baseUrl: root,
    paths: { "@trikern/ui": ["packages/ui/src/index.ts"] },
    types: ["react", "react-dom"],
  }
  const host = ts.createCompilerHost(options)
  const fileExists = host.fileExists.bind(host)
  const readFile = host.readFile.bind(host)
  const getSourceFile = host.getSourceFile.bind(host)
  const virtualFile = (fileName) => virtualFiles.get(path.resolve(fileName))

  host.fileExists = (fileName) => virtualFile(fileName) !== undefined || fileExists(fileName)
  host.readFile = (fileName) => virtualFile(fileName) ?? readFile(fileName)
  host.getSourceFile = (fileName, languageVersion, onError, shouldCreateNewSourceFile) => {
    const source = virtualFile(fileName)
    return source === undefined
      ? getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile)
      : ts.createSourceFile(fileName, source, languageVersion, true)
  }

  const program = ts.createProgram([...virtualFiles.keys()], options, host)
  for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
    if (diagnostic.category !== ts.DiagnosticCategory.Error) continue
    const location = diagnostic.file?.fileName
    const slug = location ? path.basename(location, ".tsx") : null
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")
    errors.push(slug && virtualFiles.has(location)
      ? `${slug}.mdx: TS${diagnostic.code}: ${message}`
      : `Component MDX example typecheck: TS${diagnostic.code}: ${message}`)
  }
}

checkExampleTypes()

if (errors.length) {
  console.error(`Component documentation check failed (${errors.length} issue${errors.length === 1 ? "" : "s"}):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`Component documentation check passed: ${modules.length} exported UI modules documented; ${examples.length} usage examples typechecked.`)
