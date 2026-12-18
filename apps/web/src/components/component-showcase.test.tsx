import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { IconPlaceholder } from "@trikern/ui/components/icon-placeholder"
import { ComponentShowcase } from "@/components/component-showcase"
import { SiteSearchDialog } from "@/components/site-search-dialog"

function CurrentPath() {
  const { pathname } = useLocation()
  return <output aria-label="Current path">{pathname}</output>
}

test("the Accordion demo opens and closes its panels without stale state", async () => {
  const user = userEvent.setup()
  const { container } = render(<ComponentShowcase slug="accordion" />)

  const installation = screen.getByRole("button", {
    name: "Как добавить компонент?",
  })
  const accessibility = screen.getByRole("button", {
    name: "Что с доступностью?",
  })

  expect(installation.getAttribute("aria-expanded")).toBe("true")
  expect(accessibility.getAttribute("aria-expanded")).toBe("false")

  await user.click(accessibility)

  await waitFor(() => {
    expect(accessibility.getAttribute("aria-expanded")).toBe("true")
    expect(installation.getAttribute("aria-expanded")).toBe("false")
  })
  expect(screen.getByText(/Поведение и семантика построены/)).toBeTruthy()
  expect(
    container.querySelectorAll('[data-slot="accordion-trigger-icon"]')
  ).toHaveLength(4)
})

test("the Carousel demo uses the Base UI registry structure and labels", () => {
  render(<ComponentShowcase slug="carousel" />)

  expect(screen.getByRole("region", { name: "Пример карусели" })).toBeTruthy()
  expect(screen.getAllByRole("group")).toHaveLength(3)
  expect(screen.getByRole("button", { name: "Предыдущий слайд" })).toBeTruthy()
  expect(screen.getByRole("button", { name: "Следующий слайд" })).toBeTruthy()
})

test("the site search navigates from a result and closes", async () => {
  const user = userEvent.setup()
  const onClose = vi.fn()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={onClose} />
      <CurrentPath />
    </MemoryRouter>
  )

  const input = screen.getByRole("combobox", {
    name: "Поиск по документации и компонентам",
  })
  await user.type(input, "carousel")
  expect(await screen.findByRole("option", { name: /Carousel/ })).toBeTruthy()
  await user.keyboard("{Enter}")

  await waitFor(() => {
    expect(screen.getByLabelText("Current path").textContent).toBe(
      "/components/carousel"
    )
    expect(onClose).toHaveBeenCalledOnce()
  })
})

test("the configured Lucide placeholder renders icons used by Base UI components", () => {
  const { container } = render(
    <IconPlaceholder lucide="ChevronDownIcon" data-testid="chevron" />
  )

  const icon = container.querySelector("svg")
  expect(icon).toBeTruthy()
  expect(icon?.getAttribute("aria-hidden")).toBe("true")
})
