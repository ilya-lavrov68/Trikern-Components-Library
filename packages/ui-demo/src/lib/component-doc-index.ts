import componentDocIndex from "./component-doc-index.json"

export interface ComponentDocMetadata {
  slug: string
  title: string
  category: string
  summary: string
  exports: string[]
}

/** Small catalog data used by navigation and search before a page is opened. */
export const COMPONENT_DOCS: ComponentDocMetadata[] = [...componentDocIndex]
  .sort((a, b) => a.title.localeCompare(b.title, "ru"))
export const COMPONENT_DOCS_BY_SLUG = new Map(COMPONENT_DOCS.map((doc) => [doc.slug, doc]))
export const COMPONENT_CATEGORIES = [...new Set(COMPONENT_DOCS.map((doc) => doc.category))]
  .sort((a, b) => a.localeCompare(b, "ru"))
