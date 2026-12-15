import * as React from "react"
import { AltArrowDownIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { fieldBase, fieldStates } from "./input"

/**
 * NativeSelect — нативный `<select>` со стилями Trikern.
 *
 * Берите его для короткого списка, системного мобильного picker'а и
 * поведения браузера из коробки. Для поисковых меню, сложной навигации и
 * анимации остаётся Radix `Select`.
 *
 *   <NativeSelect defaultValue="designer" aria-label="Роль">
 *     <NativeSelectOption value="designer">Дизайнер</NativeSelectOption>
 *     <NativeSelectOption value="engineer">Инженер</NativeSelectOption>
 *   </NativeSelect>
 */
function NativeSelect({
  className,
  containerClassName,
  children,
  ...props
}: React.ComponentProps<"select"> & { containerClassName?: string }) {
  return (
    <div data-slot="native-select-wrapper" className={cn("relative w-full", containerClassName)}>
      <select
        data-slot="native-select"
        className={cn(
          "h-10 appearance-none pr-10",
          fieldBase,
          fieldStates,
          "cursor-pointer",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <AltArrowDownIcon
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
    </div>
  )
}

function NativeSelectOption({ className, ...props }: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" className={className} {...props} />
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" className={className} {...props} />
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
