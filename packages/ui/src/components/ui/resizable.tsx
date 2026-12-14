"use client"

import * as React from "react"
import { GripVerticalIcon } from "@solar-icons/react/linear"
import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "../../lib/utils"

/**
 * Resizable — панели с перетаскиваемой границей.
 *
 *   <ResizablePanelGroup direction="horizontal">
 *     <ResizablePanel defaultSize={30}><Sidebar /></ResizablePanel>
 *     <ResizableHandle withHandle />
 *     <ResizablePanel><Content /></ResizablePanel>
 *   </ResizablePanelGroup>
 *
 * Где нужен: редакторы (код слева, превью справа), админки с деревом и
 * деталями, сравнение двух версий. Где не нужен: обычный лэйаут сайта —
 * пользователь не должен подстраивать вёрстку, и на мобильном это
 * превращается в мучение.
 *
 * Размеры в процентах сохраняются при перетаскивании и пересчитываются при
 * ресайзе окна. handle — маленькая цель, поэтому делайте его шире через
 * className на тач-устройствах.
 */
const ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) => (
  <ResizablePrimitive.PanelGroup
    data-slot="resizable-panel-group"
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
)

const ResizablePanel = ResizablePrimitive.Panel

function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & { withHandle?: boolean }) {
  return (
    <ResizablePrimitive.PanelResizeHandle
      data-slot="resizable-handle"
      className={cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        "data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full",
        "data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1",
        "data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0",
        "data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90",
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-[var(--radius-micro)] border border-border bg-border">
          <GripVerticalIcon className="size-2.5" />
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
