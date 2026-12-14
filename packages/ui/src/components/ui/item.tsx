import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Item — строка списка с медиа слева, текстом и действиями справа.
 *
 *   <ItemGroup>
 *     <Item variant="outline">
 *       <ItemMedia variant="icon"><User /></ItemMedia>
 *       <ItemContent>
 *         <ItemTitle>Иван Петров</ItemTitle>
 *         <ItemDescription>Администратор</ItemDescription>
 *       </ItemContent>
 *       <ItemActions><Button size="icon">…</Button></ItemActions>
 *     </Item>
 *   </ItemGroup>
 *
 * Заменяет ручные div-конструкции вроде «flex items-center gap-3 rounded-lg
 * border p-4»: одинаковые отступы, выравнивание медиа по центру или по
 * первой строке текста (align="start" — когда описание в две строки и иконку
 * нужно держать у заголовка), единая обработка hover и выбранного состояния.
 *
 * Item — это <li>: оборачивайте в ItemGroup (<ul>), чтобы скринридер
 * сообщал «список, 5 элементов».
 */
function ItemGroup({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="item-group" role="list" className={cn("flex flex-col gap-1", className)} {...props} />
}

const itemVariants = cva(
  "group/item flex w-full items-center gap-3 rounded-[var(--radius-item)] text-base outline-none transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
  {
    variants: {
      variant: {
        default: "hover:bg-muted/60 active:bg-muted/80",
        outline: "border border-border hover:bg-muted/40 active:bg-muted/60",
        muted: "bg-muted/50 hover:bg-muted/70 active:bg-muted/90",
      },
      size: {
        sm: "px-2.5 py-2",
        md: "px-3 py-2.5",
        lg: "px-4 py-3",
      },
      align: {
        center: "items-center",
        start: "items-start",
      },
    },
    defaultVariants: { variant: "default", size: "md", align: "center" },
  },
)

function Item({
  className,
  variant,
  size,
  align,
  asChild = false,
  ...props
}: React.ComponentProps<"li"> & VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "li"
  return (
    <Comp
      data-slot="item"
      className={cn(itemVariants({ variant, size, align }), className)}
      {...props}
    />
  )
}

const mediaVariants = cva("flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "",
      icon: "size-9 rounded-[var(--radius-item)] bg-muted text-muted-foreground [&_svg]:size-4",
      image: "size-10 overflow-hidden rounded-[var(--radius-item)]",
    },
  },
  defaultVariants: { variant: "default" },
})

function ItemMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof mediaVariants>) {
  return <div data-slot="item-media" className={cn(mediaVariants({ variant }), className)} {...props} />
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)} {...props} />
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("truncate font-medium leading-snug", className)} {...props} />
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="item-description" className={cn("line-clamp-2 text-micro text-muted-foreground", className)} {...props} />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("flex shrink-0 items-center gap-1", className)} {...props} />
}

function ItemSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-separator" role="separator" className={cn("mx-3 h-px bg-border", className)} {...props} />
}

export {
  Item,
  ItemGroup,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemSeparator,
}
