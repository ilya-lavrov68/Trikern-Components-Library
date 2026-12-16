import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@trikern/ui/components/command"
import { components } from "@/lib/catalog"

export function SiteSearchDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const searchItems = useMemo(
    () => [
      { title: "Начало работы", path: "/docs", group: "Документация" },
      { title: "Установка", path: "/installation", group: "Документация" },
      {
        title: "Переход с shadcn/ui",
        path: "/docs/migration",
        group: "Документация",
      },
      { title: "Компоненты", path: "/components", group: "Разделы" },
      { title: "Blocks", path: "/blocks", group: "Разделы" },
      { title: "Charts", path: "/charts", group: "Разделы" },
      { title: "Темы", path: "/themes", group: "Разделы" },
      ...components.map((component) => ({
        title: component.name,
        path: `/components/${component.slug}`,
        group: "Компоненты",
      })),
    ],
    []
  )

  return (
    <CommandDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      title="Поиск по Trikern UI"
      description="Найдите раздел документации или компонент"
    >
      <Command
        onAction={(path) => {
          navigate(path)
          onClose()
        }}
        className="h-[min(70vh,460px)]"
      >
        <div className="border-b px-3">
          <CommandInput
            aria-label="Поиск по документации"
            placeholder="Компонент, раздел или инструкция…"
          />
        </div>
        <CommandList className="max-h-[min(60vh,380px)] p-2">
          <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
            Ничего не найдено. Попробуйте другое название.
          </CommandEmpty>
          {["Документация", "Разделы", "Компоненты"].map((group) => (
            <CommandGroup key={group} heading={group}>
              {searchItems
                .filter((item) => item.group === group)
                .map((item) => (
                  <CommandItem
                    key={item.path}
                    value={item.path}
                    label={item.title}
                  >
                    <span>{item.title}</span>
                    <span className="ml-auto font-mono text-xs text-muted-foreground">
                      ↵
                    </span>
                  </CommandItem>
                ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
