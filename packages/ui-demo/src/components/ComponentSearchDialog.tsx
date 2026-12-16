import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@trikern/ui"

import { COMPONENT_CATEGORIES, COMPONENT_DOCS } from "../lib/component-doc-index"
import { NAV, NAV_SECTIONS } from "../lib/nav"
import { PageIcon } from "../lib/nav-icons"

const NAV_BY_ID = Object.fromEntries(NAV.map((item) => [item.id, item])) as Record<(typeof NAV)[number]["id"], (typeof NAV)[number]>

type ComponentSearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (id: string) => void
}

export default function ComponentSearchDialog({ open, onOpenChange, onNavigate }: ComponentSearchDialogProps) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Поиск по компонентам и разделам"
      description="Найдите страницу по названию или компоненту."
    >
      <CommandInput placeholder="Например: кнопки, таблица, токены…" />
      <CommandList>
        <CommandEmpty>Ничего не найдено.</CommandEmpty>
        {NAV_SECTIONS.map((section) => (
          <CommandGroup key={section.title} heading={section.title}>
            {section.items.map((id) => {
              const item = NAV_BY_ID[id]
              return (
                <CommandItem
                  key={item.id}
                  value={`${item.title} ${item.description} ${item.components.join(" ")}`}
                  onSelect={() => onNavigate(item.id)}
                >
                  <PageIcon pageId={item.id} className="size-4 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate">{item.title}</span>
                  <span className="hidden max-w-[45%] truncate text-nano text-muted-foreground sm:inline">{item.description}</span>
                </CommandItem>
              )
            })}
          </CommandGroup>
        ))}
        {COMPONENT_CATEGORIES.map((category) => (
          <CommandGroup key={category} heading={category}>
            {COMPONENT_DOCS.filter((doc) => doc.category === category).map((doc) => (
              <CommandItem
                key={doc.slug}
                value={`${doc.title} ${doc.slug} ${doc.category} ${doc.summary} ${doc.exports.join(" ")}`}
                onSelect={() => onNavigate(`components/${doc.slug}`)}
              >
                <PageIcon pageId="components" className="size-4 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate">{doc.title}</span>
                <span className="hidden max-w-[45%] truncate text-nano text-muted-foreground sm:inline">{doc.summary}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
