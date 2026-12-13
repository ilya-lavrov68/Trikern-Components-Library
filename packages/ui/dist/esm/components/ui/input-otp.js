"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { Minus } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
function InputOTP({ className, containerClassName, ...props }) {
    return (_jsx(OTPInput, { "data-slot": "input-otp", containerClassName: cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName), className: cn("disabled:cursor-not-allowed", className), ...props }));
}
function InputOTPGroup({ className, ...props }) {
    return _jsx("div", { "data-slot": "input-otp-group", className: cn("flex items-center", className), ...props });
}
function InputOTPSlot({ index, className, ...props }) {
    const inputOTPContext = React.useContext(OTPInputContext);
    const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};
    return (_jsxs("div", { "data-slot": "input-otp-slot", "data-active": isActive, className: cn(
        // transition-all здесь не нужен: меняются только рамка и тень
        "relative flex size-9 items-center justify-center border-y border-r border-input text-base shadow-sm first:rounded-l-[var(--radius-input)] first:border-l last:rounded-r-[var(--radius-input)]", "transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/45", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", className), ...props, children: [char, hasFakeCaret && (_jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: _jsx("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-[1.1s]" }) }))] }));
}
function InputOTPSeparator({ ...props }) {
    return (_jsx("div", { "data-slot": "input-otp-separator", role: "separator", ...props, children: _jsx(Minus, { className: "size-4 text-muted-foreground" }) }));
}
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };