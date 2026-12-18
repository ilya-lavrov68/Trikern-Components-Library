import { components } from "@/lib/catalog"
import { expect, test } from "vitest"

const uiModules = import.meta.glob<Record<string, unknown>>(
  "../../../../packages/ui/src/components/*.tsx"
)

test("the component catalog only names exports available in the UI package", async () => {
  for (const component of components) {
    if (component.base === "guide") continue

    const modulePath = Object.keys(uiModules).find((path) =>
      path.endsWith(`/${component.slug}.tsx`)
    )
    expect(
      modulePath,
      `${component.slug} should have a component module`
    ).toBeDefined()
    if (!modulePath) continue

    const componentModule = await uiModules[modulePath]()
    for (const name of component.exports) {
      expect(
        name in componentModule,
        `${component.slug} should export ${name}`
      ).toBe(true)
    }
  }
})
