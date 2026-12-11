import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Card — brand variants.
 * Сгенерировано brandbook. Варианты: {{card.variantsList}}
 */
const cardVariants = cva(
  "flex flex-col gap-{{card.gap}} rounded-[var(--radius-card,var(--radius-item))] bg-card text-card-foreground",
  {
    variants: {
      variant: {
{{card.variantEntries}}
      },
      padding: {
        compact: "{{card.paddingCompact}}",
        normal: "{{card.paddingNormal}}",
        spacious: "{{card.paddingSpacious}}",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "{{card.padding}}",
    },
  }
)

interface CardProps extends React.ComponentProps<"div">, VariantProps<typeof cardVariants> {}

function Card({ className, variant, padding, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    />
  )
}

{{#if card.hasMedia}}
/**
 * CardMedia — изображение от края до края.
 * Внешние отступы компенсируют padding карточки через переменную --card-px.
 */
function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        "overflow-hidden rounded-t-[inherit] {{card.mediaMargin}}",
        className
      )}
      {...props}
    />
  )
}
{{/if}}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 {{card.headerPx}} {{card.headerLayout}}",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("font-heading text-lg leading-tight font-semibold", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("{{card.headerPx}}", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-2 {{card.footerPad}}", className)}
      {...props}
    />
  )
}

export {
  Card{{#if card.hasMedia}}, CardMedia{{/if}},
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
  cardVariants,
}
