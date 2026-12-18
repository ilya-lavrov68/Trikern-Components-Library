"use client"

import * as React from "react"
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "@trikern/ui/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive
      data-size={size}
      className={cn(
        "cn-switch peer group/switch relative inline-flex items-center transition-[background-color,border-color,box-shadow] duration-200 ease-out outline-none after:absolute after:-inset-x-3 after:-inset-y-2 motion-reduce:transition-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchThumb className="cn-switch-thumb pointer-events-none block ring-0 transition-transform duration-200 ease-out motion-reduce:transition-none" />
    </SwitchPrimitive>
  )
}

export { Switch }
