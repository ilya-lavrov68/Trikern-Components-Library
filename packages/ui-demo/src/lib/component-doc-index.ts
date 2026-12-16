import componentDocIndex from "./component-doc-index.json"

export interface ComponentDocSection {
  id: string
  label: string
}

export interface ComponentDocMetadata {
  slug: string
  title: string
  category: string
  summary: string
  exports: string[]
  related: string[]
  sections: ComponentDocSection[]
}

/** Small catalog data used by navigation and search before a page is opened. */
export const COMPONENT_DOCS: ComponentDocMetadata[] = [...componentDocIndex]
  .sort((a, b) => a.title.localeCompare(b.title, "ru"))
export const COMPONENT_DOCS_BY_SLUG = new Map(COMPONENT_DOCS.map((doc) => [doc.slug, doc]))
export const COMPONENT_CATEGORIES = [...new Set(COMPONENT_DOCS.map((doc) => doc.category))]
  .sort((a, b) => a.localeCompare(b, "ru"))

export function componentCountLabel(count: number) {
  const lastTwoDigits = count % 100
  const lastDigit = count % 10
  const noun = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? "компонентов"
    : lastDigit === 1
      ? "компонент"
      : lastDigit >= 2 && lastDigit <= 4
        ? "компонента"
        : "компонентов"
  return `${count} ${noun}`
}
