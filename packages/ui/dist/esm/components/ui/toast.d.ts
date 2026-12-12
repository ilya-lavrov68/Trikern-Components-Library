import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { type VariantProps } from "class-variance-authority";
/**
 * Toast — уведомление на Radix Toast.
 * Роли live-region соблюдены (Radix выставляет aria-live сам).
 * Свайп для закрытия — на тач-устройствах, Esc — с клавиатуры.
 * Использование:
 *   <ToastProvider><MyToast /><ToastViewport /></ToastProvider>
 */
declare const ToastProvider: React.FC<ToastPrimitive.ToastProviderProps>;
declare function ToastViewport({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Viewport>): React.JSX.Element;
declare const toastVariants: (props?: ({
    variant?: "default" | "destructive" | "success" | "warning" | "info" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Toast({ className, variant, ...props }: React.ComponentProps<typeof ToastPrimitive.Root> & VariantProps<typeof toastVariants>): React.JSX.Element;
declare function ToastAction({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Action>): React.JSX.Element;
declare function ToastClose({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Close>): React.JSX.Element;
declare function ToastTitle({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Title>): React.JSX.Element;
declare function ToastDescription({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Description>): React.JSX.Element;
type ToastProps = React.ComponentProps<typeof Toast>;
/**
 * Элемент очереди. Radix Root принимает id?: string, поэтому свой
 * числовой ключ очереди храним в toastKey — конфликта типов нет.
 */
type ToastInput = Omit<ToastProps, "id" | "title"> & {
    /** Заголовок уведомления (рендерится в ToastTitle). */
    title?: React.ReactNode;
    /** Текст уведомления (рендерится в ToastDescription). */
    description?: React.ReactNode;
};
type ToastItem = ToastInput & {
    toastKey: number;
};
/** Минимальный хук-очередь: show({ title, description, variant }). */
declare function useToast(): {
    toasts: ToastItem[];
    show: (props: ToastInput) => number;
    dismiss: (toastKey?: number) => void;
};
export { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport, toastVariants, useToast, };
//# sourceMappingURL=toast.d.ts.map