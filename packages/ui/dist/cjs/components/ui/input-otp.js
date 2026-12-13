"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputOTP = InputOTP;
exports.InputOTPGroup = InputOTPGroup;
exports.InputOTPSlot = InputOTPSlot;
exports.InputOTPSeparator = InputOTPSeparator;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const input_otp_1 = require("input-otp");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
    return ((0, jsx_runtime_1.jsx)(input_otp_1.OTPInput, { "data-slot": "input-otp", containerClassName: (0, utils_1.cn)("flex items-center gap-2 has-disabled:opacity-50", containerClassName), className: (0, utils_1.cn)("disabled:cursor-not-allowed", className), ...props }));
}
function InputOTPGroup({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "input-otp-group", className: (0, utils_1.cn)("flex items-center", className), ...props });
}
function InputOTPSlot({ index, className, ...props }) {
    const inputOTPContext = React.useContext(input_otp_1.OTPInputContext);
    const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "input-otp-slot", "data-active": isActive, className: (0, utils_1.cn)(
        // transition-all здесь не нужен: меняются только рамка и тень
        "relative flex size-9 items-center justify-center border-y border-r border-input text-base shadow-sm first:rounded-l-[var(--radius-input)] first:border-l last:rounded-r-[var(--radius-input)]", "transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/45", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", className), ...props, children: [char, hasFakeCaret && ((0, jsx_runtime_1.jsx)("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: (0, jsx_runtime_1.jsx)("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-[1.1s]" }) }))] }));
}
function InputOTPSeparator({ ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "input-otp-separator", role: "separator", ...props, children: (0, jsx_runtime_1.jsx)(lucide_react_1.Minus, { className: "size-4 text-muted-foreground" }) }));
}