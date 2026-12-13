import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Button — основная кнопка бренда.
 *
 * Характер: спокойная поверхность, один герой-цвет, ответ на нажатие
 * быстрее, чем глаз успевает заметить. Дизайн в духе Helium и Revolut:
 * кнопка не «прыгает», а сжимается на 1px и меняет цвет за 90 мс —
 * ощущение скорости даёт именно сжатие, а не длинный градиент.
 *
 * Скорость — из токенов, не «на глаз»:
 *   hover / focus  → --motion-fast (140 мс)
 *   нажатие        → --motion-instant (90 мс)
 *
 * Варианты:
 *   default      герой-цвет (один CTA на экран)
 *   secondary    нейтральная поверхность
 *   outline      контур, прозрачный фон
 *   ghost        только текст, фон по наведению
 *   link         текстовая ссылка
 *   destructive  необратимое действие
 *
 * Размеры: sm | md | lg | icon
 */
const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "font-ui text-[0.9375rem] leading-none font-semibold select-none",
    "rounded-[var(--radius-button,9999px)]",
    // Форма и цвет переключаются на fast, трансформация — на instant:
    // сжатие должно быть мгновенным, иначе кнопка «плывёт».
    "transition-[background-color,border-color,color,box-shadow,opacity]",
    "duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    // Нажатие видно цветом и тенью, но кнопка не едет и не масштабируется:
    // смещение сбивает клик по соседним элементам и выглядит дешёво.
    "active:duration-[var(--motion-instant)]",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:ring-offset-0",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-invalid:ring-destructive/25 aria-invalid:border-destructive",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // Иконки внутри кнопки дышат чуть иначе текста
    "[&_svg]:transition-transform [&_svg]:duration-[var(--motion-instant)]",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground",
          // Двойная тень: контактная (резкая, 1px) + рассеянная (широкая,
          // с подтоном самого акцента). Один слой читается как обводка,
          // два дают ощущение, что кнопка лежит на поверхности.
          "shadow-[0_1px_2px_oklch(0.221_0.013_264/0.14),0_2px_8px_-2px_color-mix(in_oklab,var(--primary)_45%,transparent)]",
          "hover:bg-[color-mix(in_oklab,var(--primary)_92%,white)]",
          "hover:shadow-[0_1px_2px_oklch(0.221_0.013_264/0.16),0_4px_14px_-3px_color-mix(in_oklab,var(--primary)_55%,transparent)]",
          "active:bg-[color-mix(in_oklab,var(--primary)_88%,black)]",
          "active:shadow-[0_1px_2px_oklch(0.221_0.013_264/0.18)]",
        ].join(" "),
        secondary:
          "bg-secondary text-secondary-foreground shadow-[var(--shadow-xs)] hover:bg-[color-mix(in_oklab,var(--secondary)_80%,var(--foreground))]",
        outline:
          "border border-border bg-card text-foreground shadow-[var(--shadow-xs)] hover:bg-accent hover:text-accent-foreground hover:border-[color-mix(in_oklab,var(--border)_60%,var(--foreground))]",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline hover:text-[color-mix(in_oklab,var(--primary)_85%,black)] px-0",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[0_1px_2px_0_oklch(0_0_0/0.12)] hover:bg-[color-mix(in_oklab,var(--destructive)_88%,black)] focus-visible:ring-destructive/35",
      },
      size: {
        // Высота и паддинги по одной сетке: 32 / 40 / 48
        sm: "h-8 gap-1.5 px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      fullWidth: false,
    },
  },
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Показывает спиннер и блокирует повторное нажатие. */
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

function Button({
  className,
  variant,
  size,
  fullWidth,
  asChild = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-loading={loading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <Loader2 className="animate-spin" aria-hidden /> : leftIcon}
          {children}
          {!loading && rightIcon}
        </>
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
