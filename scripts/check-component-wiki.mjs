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

const requiredSections = ["Установка", "Пример", "Варианты", "API", "Доступность"]
const errors = []
const examples = []
const expectedSlugs = new Set(modules)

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

  const docPath = path.join(docsDir, `${slug}.md`)
  if (!fs.existsSync(docPath)) {
    errors.push(`Missing wiki page: packages/ui-demo/wiki/components/${slug}.md`)
    continue
  }

  const doc = fs.readFileSync(docPath, "utf8")
  const frontmatter = doc.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/)
  if (!frontmatter) {
    errors.push(`${slug}.md: missing YAML frontmatter`)
    continue
  }

  const metadata = Object.fromEntries(
    frontmatter[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z][a-z0-9_-]*):\s*(.*?)\s*$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.replace(/^['"]|['"]$/g, "")]),
  )

  for (const key of ["slug", "title", "category", "summary", "exports"]) {
    if (!metadata[key]) errors.push(`${slug}.md: missing frontmatter field '${key}'`)
  }
  if (metadata.slug && metadata.slug !== slug) {
    errors.push(`${slug}.md: frontmatter slug is '${metadata.slug}', expected '${slug}'`)
  }

  const missingSections = requiredSections.filter((heading) => !new RegExp(`^## ${heading}\\s*$`, "m").test(doc))
  if (missingSections.length) errors.push(`${slug}.md: missing sections ${missingSections.join(", ")}`)

  const example = doc.match(/^## Пример\s*\r?\n[\s\S]*?```(?:tsx|ts|jsx)\s*\r?\n([\s\S]*?)\r?\n```/m)
  if (!example || !example[1].trim()) errors.push(`${slug}.md: add a non-empty TS/TSX code example under '## Пример'`)
  else examples.push({ slug, code: example[1] })

  if (/Корневой элемент принимает типизированные props соответствующего HTML-элемента или Radix-примитива/.test(doc)) {
    errors.push(`${slug}.md: replace the generic API placeholder with component-specific props`)
  }
  if (/Составляйте состояние из публичных props и экспортированных частей компонента/.test(doc)
    || /Состояния задаются базовым компонентом, а дополнительные возможности/.test(doc)) {
    errors.push(`${slug}.md: replace the generic Variants placeholder with documented modes or state behavior`)
  }

  const source = fs.readFileSync(sourcePath, "utf8")
  const exportedNames = getExportedNames(source)
  const documentedNames = new Set((metadata.exports ?? "").split(/[,|]/).map((name) => name.trim()).filter(Boolean))
  const missingExports = exportedNames.filter((name) => !documentedNames.has(name))
  if (missingExports.length) {
    errors.push(`${slug}.md: exports missing from frontmatter: ${missingExports.join(", ")}`)
  }
  const staleExports = [...documentedNames].filter((name) => /^[A-Z]/.test(name) && !exportedNames.includes(name))
  if (staleExports.length) {
    errors.push(`${slug}.md: exports not found in source module: ${staleExports.join(", ")}`)
  }
}

if (fs.existsSync(docsDir)) {
  for (const entry of fs.readdirSync(docsDir)) {
    if (!entry.endsWith(".md")) continue
    const slug = entry.slice(0, -3)
    if (!expectedSlugs.has(slug)) errors.push(`Orphan wiki page: ${entry} (no exported UI module '${slug}')`)
  }
} else {
  errors.push(`Missing wiki directory: ${path.relative(root, docsDir)}`)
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
      ? `${slug}.md: TS${diagnostic.code}: ${message}`
      : `Wiki example typecheck: TS${diagnostic.code}: ${message}`)
  }
}

checkExampleTypes()

if (errors.length) {
  console.error(`Component wiki check failed (${errors.length} issue${errors.length === 1 ? "" : "s"}):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`Component wiki check passed: ${modules.length} exported UI modules documented; ${examples.length} examples typechecked.`)
