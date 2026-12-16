import type { MDXContent } from "mdx/types"

import {
  COMPONENT_DOCS_BY_SLUG,
  type ComponentDocMetadata,
} from "./component-doc-index"

export interface ComponentDoc extends ComponentDocMetadata {
  Content: MDXContent
}

/** Compile documentation as MDX and load only the page opened by the reader. */
const sources = import.meta.glob("../../wiki/components/*.mdx") as Record<
  string,
  () => Promise<{ default: MDXContent }>
>

export async function loadComponentDoc(slug: string): Promise<ComponentDoc | undefined> {
  const metadata = COMPONENT_DOCS_BY_SLUG.get(slug)
  if (!metadata) return undefined

  const sourcePath = `../../wiki/components/${slug}.mdx`
  const loadSource = sources[sourcePath]
  if (!loadSource) throw new Error(`Missing component MDX source: ${slug}.mdx`)

  const { default: Content } = await loadSource()
  return { ...metadata, Content }
}
