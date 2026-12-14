"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Button } from "./button"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command"

/**
 * Combobox — поле выбора с поиском.
 *
 *   <Combobox
 *     options={[{ value: "ru", label: "Россия" }, …]}
 *     value={country}
 *     onChange={setCountry}
 *     placeholder="Выберите страну"
 *   />
 *
 * Отличие от Select: вариантов десятки и сотни — в длинном списке без
 * поиска не найти. Отличие от Command: у Combobox есть выбранное значение
 * и поле, которое его показывает.
 *
 * Составной из Popover + Command — так пользователь может набрать «гер» и
 * получить Германию. Выбранный вариант помечается галочкой и
 * aria-selected.
 */
type ComboboxOption = { value: string; label: string; disabled?: boolean }

interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  emptyText?: string
  searchPlaceholder?: string
  className?: string
  disabled?: boolean
}

function Combobox({
  options,
  value,
  onChange,
  placeholder = "Выберите…",
  emptyText = "Ничего не найдено",
  searchPlaceholder = "Поиск…",
  className,
  disabled,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((o) => o.value === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label={placeholder}
          disabled={disabled}
          className={cn("w-full justify-between font-normal", !selected && "text-muted-foreground", className)}
        >
          {selected ? selected.label : placeholder}
          <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" aria-hidden />
        </Button>
      </PopoverTrigger>
      {/* PopoverContent уже несёт стекло и радиус — Command внутри него
          идёт без своей поверхности (surface="bare"). */}
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] overflow-hidden p-0" align="start">
        <Command surface="bare">
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  disabled={option.disabled}
                  onSelect={() => {
                    onChange?.(option.value)
                    setOpen(false)
                  }}
                >
                  <CheckIcon
                    className={cn("size-4", value === option.value ? "opacity-100" : "opacity-0")}
                    aria-hidden
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { Combobox }
export type { ComboboxOption, ComboboxProps }
