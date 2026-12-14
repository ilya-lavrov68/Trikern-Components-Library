"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * InputOTP — поле для одноразового кода (2FA, подтверждение почты).
 *
 *   <InputOTP maxLength={6} value={code} onChange={setCode}>
 *     <InputOTPGroup>
 *       <InputOTPSlot index={0} /> … <InputOTPSlot index={5} />
 *     </InputOTPGroup>
 *   </InputOTP>
 *
 * Зачем не Input: код приходит из SMS/приложения, пользователь ожидает
 * отдельные ячейки, вставку всего кода сразу и автопереход между ними.
 * input-otp делает это без шести отдельных input'ов, поэтому автозаполнение
 * из СМС (autocomplete="one-time-code") подставляет значение целиком.
 *
 * Ошибку показывайте текстом под полем и через aria-invalid на слоте, а не
 * только красной рамкой: цвет — не единственный сигнал.
 */
function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & { containerClassName?: string }) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-otp-group" className={cn("flex items-center", className)} {...props} />
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & { index: number }) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        // transition-all здесь не нужен: меняются только рамка и тень
        "relative flex size-9 items-center justify-center border-y border-r border-input text-base first:rounded-l-[var(--radius-input)] first:border-l last:rounded-r-[var(--radius-input)]",
        "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-(length:--focus-ring-width) data-[active=true]:ring-(--focus-ring-color)",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-[1.1s] motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <MinusIcon className="size-4 text-muted-foreground" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
