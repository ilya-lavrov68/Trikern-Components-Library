import * as React from "react";
import { OTPInput } from "input-otp";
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
declare function InputOTP({ className, containerClassName, ...props }: React.ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
}): React.JSX.Element;
declare function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & {
    index: number;
}): React.JSX.Element;
declare function InputOTPSeparator({ ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
//# sourceMappingURL=input-otp.d.ts.map