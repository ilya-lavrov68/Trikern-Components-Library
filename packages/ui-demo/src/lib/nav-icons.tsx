import * as React from "react"
import {
  AltArrowRightIcon,
  ChatRoundLineIcon,
  CodeIcon,
  DocumentTextIcon,
  HomeIcon,
  InfoCircleIcon,
  LayersIcon,
  LetterIcon,
  ListCheckIcon,
  PaletteIcon,
  Widget4Icon,
  WidgetIcon,
  WindowFrameIcon,
} from "@solar-icons/react/linear"

import type { PageId } from "./nav"

const ICONS: Record<PageId, React.ElementType> = {
  home: HomeIcon,
  docs: DocumentTextIcon,
  components: Widget4Icon,
  brand: PaletteIcon,
  buttons: WidgetIcon,
  forms: ListCheckIcon,
  data: DocumentTextIcon,
  overlays: WindowFrameIcon,
  feedback: InfoCircleIcon,
  tokens: PaletteIcon,
  typography: LetterIcon,
  navigation: AltArrowRightIcon,
  layout: LayersIcon,
  advanced: CodeIcon,
  ai: ChatRoundLineIcon,
  showcase: Widget4Icon,
}

export function PageIcon({ pageId, className }: { pageId: PageId; className?: string }) {
  const Icon = ICONS[pageId]
  return <Icon aria-hidden="true" className={className} />
}
