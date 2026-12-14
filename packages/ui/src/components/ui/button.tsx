import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
// avoid-ai-design-ignore: I3 — Check — галочка состояния success, не декор
import { Check, Loader2 } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Button — основная кнопка бренда.
 *
 * Характер: спокойная поверхность, один герой-цвет, ответ на нажатие
 * быстрее, чем глаз успевает заметить. Кнопка не «прыгает» и не съезжает:
 * нажатие видно цветом за 90 мс. Сдвиг сбивает клик по соседям и читается
 * как дешёвый эффект.
 *
 * Скорость — из токенов:
 *   нажатие        → --motion-instant (90 мс)
 *   hover / фокус  → --motion-fast (140 мс)
 *
 * ── Чем отличается от shadcn ──────────────────────────────────────────────
 *
 * У shadcn Button — это набор классов. Здесь кнопка знает своё состояние:
 *
 *   loading        спиннер, блокировка повторного нажатия, aria-busy
 *   success        галочка на 1.5 с после действия, затем возврат
 *   disabledReason причина отключения в подсказке вместо немого disabled
 *
 * Три состояния — ровно те, которые на каждом экране пишут заново
 * («а если загрузка? а как показать, что сработало? а почему нельзя?»).
 * Кнопка берёт их на себя: UX одинаков во всём продукте, а не зависит от
 * того, вспомнил ли автор экрана.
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
    "font-ui text-base leading-none font-semibold select-none",
    "rounded-[var(--radius-button)]",
    "transition-[background-color,border-color,color,opacity]",
    "duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    // Нажатие отвечает за 90 мс — быстрее, чем глаз успевает заметить
    "active:duration-[var(--motion-instant)]",
    "outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:ring-offset-0",
    // aria-disabled, а не disabled: у настоящего disabled браузер не
    // показывает подсказку, и причина отключения остаётся неизвестной.
    "aria-disabled:opacity-45 aria-disabled:cursor-not-allowed",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-invalid:ring-destructive/25 aria-invalid:border-destructive",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "[&_svg]:transition-transform [&_svg]:duration-[var(--motion-instant)]",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground",
          // Без тени: кнопку держат цвет и контраст, а не объём.
          "hover:bg-[color-mix(in_oklab,var(--primary)_92%,white)]",
          "active:bg-[color-mix(in_oklab,var(--primary)_88%,black)]",
        ].join(" "),
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklab,var(--secondary)_80%,var(--foreground))] active:bg-[color-mix(in_oklab,var(--secondary)_70%,var(--foreground))]",
        outline:
          "border border-border bg-card text-foreground hover:bg-accent hover:text-accent-foreground hover:border-[color-mix(in_oklab,var(--border)_60%,var(--foreground))] active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground active:border-[color-mix(in_oklab,var(--border)_40%,var(--foreground))]",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline hover:text-[color-mix(in_oklab,var(--primary)_85%,black)] active:text-[color-mix(in_oklab,var(--primary)_72%,var(--foreground))] px-0",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-[color-mix(in_oklab,var(--destructive)_88%,black)] active:bg-[color-mix(in_oklab,var(--destructive)_80%,black)] focus-visible:ring-destructive/35",
      },
      size: {
        // Высота и паддинги по одной сетке: 32 / 40 / 48
        sm: "h-8 gap-1.5 px-3 text-micro [&_svg:not([class*='size-'])]:size-3.5",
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
  /** Показывает спиннер, блокирует повторное нажатие, ставит aria-busy. */
  loading?: boolean
  /**
   * Подтверждение: на 1.5 с кнопка показывает галочку и не реагирует на клики.
   * Ставится вызывающим кодом после успешного действия — кнопка не угадывает,
   * когда операция завершилась.
   */
  success?: boolean
  /**
   * Причина отключения. Если задана, кнопка получает aria-disabled и
   * подсказку: пользователь видит, чего не хватает, а не молча мёртвую кнопку.
   */
  disabledReason?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  /** Как долго держится состояние success (мс). */
  successDuration?: number
}

/** Длительность подтверждения: дольше — мешает, короче — не заметно. */
const SUCCESS_MS = 1500

function Button({
  className,
  variant,
  size,
  fullWidth,
  asChild = false,
  loading = false,
  success = false,
  disabledReason,
  leftIcon,
  rightIcon,
  disabled,
  children,
  successDuration = SUCCESS_MS,
  onClick,
  onMouseEnter,
  onFocus,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"
  const [hovered, setHovered] = React.useState(false)

  // Успех держится недолго и гаснет сам: это подтверждение, а не режим.
  const [showSuccess, setShowSuccess] = React.useState(success)
  React.useEffect(() => {
    if (!success) {
      setShowSuccess(false)
      return
    }
    setShowSuccess(true)
    const t = setTimeout(() => setShowSuccess(false), successDuration)
    return () => clearTimeout(t)
  }, [success, successDuration])

  // Отключение по причине: клик не проходит, но элемент остаётся
  // фокусируемым — иначе причину не узнать ни мышью, ни клавиатурой.
  const blocked = Boolean(disabled || disabledReason)
  const locked = loading || showSuccess

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (blocked || locked) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    onClick?.(e)
  }

  const button = (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-loading={loading || undefined}
      data-success={showSuccess || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      disabled={disabled && !disabledReason ? true : undefined}
      aria-disabled={blocked && !disabled ? true : undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
        setHovered(true)
        onMouseEnter?.(e)
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e: React.FocusEvent<HTMLButtonElement>) => {
        setHovered(true)
        onFocus?.(e)
      }}
      onBlur={() => setHovered(false)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? (
            <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden />
          ) : showSuccess ? (
            <Check className="animate-in zoom-in-50 duration-[var(--motion-fast)] motion-reduce:animate-none" aria-hidden />
          ) : (
            leftIcon
          )}
          {children}
          {!loading && !showSuccess && rightIcon}
        </>
      )}
    </Comp>
  )

  // Подсказку показываем и при наведении, и при фокусе с клавиатуры —
  // поэтому оборачиваем в собственный лёгкий тултип, а не полагаемся на
  // нативный title (он медленный и не стилизуется).
  if (!disabledReason) return button

  return (
    <span className="relative inline-flex">
      {button}
      {hovered && (
        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute bottom-[calc(100%+6px)] left-0 z-50",
            "w-max max-w-xs rounded-[var(--radius-micro)] px-2.5 py-1.5 font-ui text-micro font-medium",
            "bg-[var(--on-dark)] text-[var(--ink)]",
            "animate-in fade-in-0 duration-[var(--motion-fast)] ease-[var(--ease-brand)] motion-reduce:animate-none",
          )}
        >
          {disabledReason}
        </span>
      )}
    </span>
  )
}

export { Button, buttonVariants }
