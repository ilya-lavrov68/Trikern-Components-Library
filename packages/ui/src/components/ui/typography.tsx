import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Typography — шкала текста бренда.
 *
 * Две семьи: Sora для заголовков и титулов, Inter для тела, Geist Mono для
 * кода. Шкала построена на плотном трекинге заголовков (tracking-tight):
 * крупный текст без этого «рассыпается» и выглядит любительски.
 *
 * Роли, а не размеры: `display` — витринный титул, `h1`–`h4` — секции,
 * `lead`/`body`/`small` — текст, `caption` — подпись, `code` — код.
 */
const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      /* display — роль витринного шрифта (Sora у Trikern): hero, крупные титулы.
         h1–h4 — заголовки секций; при отдельном display-шрифте сознательно
         остаются на heading, иначе крупный текст «съезжает» по характеру. */
      // Шкала одна на всю систему (--text-*): та же, что у Card, Dialog и
      // Section. До этого Typography шла на дефолтных размерах Tailwind со
      // своим трекингом и интерлиньяжем — ровно тот дрейф, когда «заголовок
      // из Typography» и «заголовок секции» живут по разным правилам.
      // h4 сводим к h3: отдельного шага в шкале нет, а роль «подраздел»
      // уже закрыта h3 — лучше быть честным, чем рисовать 20px, которого
      // в шкале нет.
      display: "font-display text-display font-bold text-balance",
      h1: "font-heading text-h1 font-bold text-balance",
      h2: "font-heading text-h2 font-bold text-balance",
      h3: "font-heading text-h3 font-semibold",
      h4: "font-heading text-h3 font-semibold",
      lead: "text-lead text-muted-foreground",
      body: "text-base",
      small: "text-small",
      muted: "text-base text-muted-foreground",
      caption: "text-micro text-muted-foreground font-ui",
      code: "font-mono text-base rounded-[var(--radius-micro)] bg-muted px-1.5 py-0.5",
      blockquote: "border-l-4 border-muted-foreground pl-4 italic text-muted-foreground",
    },
  },
  defaultVariants: { variant: "body" },
})

type Variant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>

const defaultTag: Record<Variant, React.ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  small: "small",
  muted: "p",
  caption: "span",
  code: "code",
  blockquote: "blockquote",
}

interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType
  asChild?: boolean
}

function Typography({ variant = "body", as, asChild, className, ...props }: TypographyProps) {
  const Comp: React.ElementType = asChild ? Slot : as ?? defaultTag[variant ?? "body"]
  return (
    <Comp
      data-slot="typography"
      data-variant={variant}
      className={cn(typographyVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Typography, typographyVariants }
