import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

Object.assign(HTMLElement.prototype, {
  showPopover() {},
  hidePopover() {},
})

Object.assign(Element.prototype, {
  getAnimations: () => [],
  scrollIntoView() {},
  checkVisibility: () => true,
  getClientRects: () => [] as unknown as DOMRectList,
})

document.elementFromPoint = () => null
document.elementsFromPoint = () => []
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
} as unknown as typeof IntersectionObserver

document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  })
)

afterEach(cleanup)
