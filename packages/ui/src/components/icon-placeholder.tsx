import {
  RiArrowDownLine,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowUpSLine,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiFileCopyLine,
  RiInformationLine,
  RiLoaderLine,
  RiMoreLine,
  RiSearchLine,
  RiSideBarLine,
  RiSubtractLine,
} from "@remixicon/react"
import type * as React from "react"

const icons = {
  RiArrowDownLine,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowUpSLine,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiFileCopyLine,
  RiInformationLine,
  RiLoaderLine,
  RiMoreLine,
  RiSearchLine,
  RiSideBarLine,
  RiSubtractLine,
}

type IconPlaceholderProps = Omit<React.SVGProps<SVGSVGElement>, "children"> & {
  lucide?: string
  tabler?: string
  hugeicons?: string
  phosphor?: string
  remixicon?: keyof typeof icons
}

const NON_SVG_PROPS = new Set([
  "lucide",
  "tabler",
  "hugeicons",
  "phosphor",
  "remixicon",
])

export function IconPlaceholder(props: IconPlaceholderProps) {
  const Icon = props.remixicon ? icons[props.remixicon] : null
  if (!Icon) return null

  const svgProps = Object.fromEntries(
    Object.entries(props).filter(([key]) => !NON_SVG_PROPS.has(key))
  ) as Omit<React.SVGProps<SVGSVGElement>, "children">

  return <Icon aria-hidden="true" {...svgProps} />
}
