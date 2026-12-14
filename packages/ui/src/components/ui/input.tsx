import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * ── Общая фабрика полей ──────────────────────────────────────────────────
 * Input, Textarea и Select должны быть одним контролом с
 * разной обвязкой. Пока у каждого свои классы, они расходятся: в одной
 * форме оказываются залитое поле без рамки, поле с рамкой и поле на
 * другом фоне, и это читается как ошибка сборки, даже если всё «ровно».
 *
 * Здесь одно место, где заданы рамка, фон, фокус, ошибка и переход.
 * Компоненты добавляют только то, что действительно отличается: высоту
 * (Input) или ресайз (Textarea).
 */
const fieldBase = [
  "w-full min-w-0 font-ui bg-card text-base text-foreground",
  "rounded-[var(--radius-input)] border border-input",
  "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
  "outline-none",
  "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
  "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/60",
] as const

/** Состояния, которые одинаковы у всех полей: hover, фокус, кольцо ошибки. */
const fieldStates = [
  "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))]",
  // Нажатие на поле (в том числе триггер Select) чуть темнит рамку — тот же
  // отклик 90 мс, что у кнопки: поле отвечает на палец ещё до фокуса.
  "active:border-[color-mix(in_oklab,var(--input)_66%,var(--foreground))] active:duration-[var(--motion-instant)]",
  "focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
  "aria-invalid:focus-visible:ring-destructive/25",
] as const

/**
 * Input — базовое поле ввода.
 *
 * Граница — единственный сигнал, который меняется при фокусе: за 140 мс
 * до цвета акцента, плюс кольцо. Фон не заливается, чтобы поле не
 * «вспыхивало» на каждом клике.
 */
const inputVariants = cva(
  [
    "flex",
    ...fieldBase,
    ...fieldStates,
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-base file:font-medium",
  ],
  {
    variants: {
      variant: {
        outline: "",
        filled:
          "border-transparent bg-muted hover:bg-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))] active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] focus-visible:bg-card focus-visible:border-ring",
        // underline — единственный вариант без рамки, значит и без кольца:
        // ring рисует прямоугольник вокруг всего поля, и рядом с линией
        // снизу это два разных языка («рамка» и «подчёркивание»). Фокус
        // показывает сама линия: 1px → 2px и в цвет акцента.
        underline:
          "rounded-none border-0 border-b border-input bg-transparent px-0 " +
          "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))] " +
          "focus-visible:border-primary focus-visible:ring-0 " +
          "[&:focus-visible]:[border-bottom-width:2px] " +
          "transition-[color,border-color,border-bottom-width] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
      },
      inputSize: {
        sm: "h-8 px-2.5",
        md: "h-10 px-3",
        lg: "h-12 px-4",
      },
    },
    defaultVariants: {
      // outline, а не filled: рядом в форме стоит Select с рамкой и белым
      // фоном. Залитое поле без рамки рядом с ним читалось как два разных
      // компонента из двух разных библиотек. filled остаётся для плотных
      // панелей, где рамки в каждом поле — шум.
      variant: "outline",
      inputSize: "md",
    },
  }
)

/** Экспорт фабрики: Textarea и Select пользуются тем же набором. */
export { fieldBase, fieldStates }

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size">,
    VariantProps<typeof inputVariants> {
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }: InputProps) {
  const input = (
    <input
      type={type}
      data-slot="input"
      className={cn(
        inputVariants({ variant, inputSize }),
        startIcon && "pl-9",
        endIcon && "pr-9",
        className
      )}
      {...props}
    />
  )

  if (!startIcon && !endIcon) return input

  return (
    <div data-slot="input-wrapper" className="relative flex items-center">
      {startIcon && (
        <span className="pointer-events-none absolute left-3 text-muted-foreground [&_svg]:size-4">
          {startIcon}
        </span>
      )}
      {input}
      {endIcon && (
        <span className="pointer-events-none absolute right-3 text-muted-foreground [&_svg]:size-4">
          {endIcon}
        </span>
      )}
    </div>
  )
}

export { Input, inputVariants }
