"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Dialog — модальное окно на Radix.
 * Поверхность: surface-container (см. --surface-container), радиус — panel.
 * Esc, клик по фону, focus-trap и возврат фокуса — из Radix.
 * Анимации отключаются при prefers-reduced-motion (motion-safe:*).
 */
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;
function DialogOverlay({ className, ...props }) {
    return (_jsx(DialogPrimitive.Overlay, { "data-slot": "dialog-overlay", className: cn("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", 
        // Открытие = base (появление поверхности), закрытие = fast.
        // Диалог не должен «уходить» дольше, чем пришёл: это ощущается как тормоз.
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]", "motion-reduce:animate-none", className), ...props }));
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
    return (_jsxs(DialogPortal, { children: [_jsx(DialogOverlay, {}), _jsxs(DialogPrimitive.Content, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4", "font-ui", "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-6 text-foreground", 
                // Вход: 8px снизу + лёгкое приближение. Выход: короче и без отскока.
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97]", "data-[state=open]:slide-in-from-bottom-2 data-[state=open]:duration-[var(--motion-base)]", "data-[state=open]:ease-[var(--ease-brand)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-100", "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]", "motion-reduce:animate-none", className), ...props, children: [children, showCloseButton && (_jsxs(DialogPrimitive.Close, { "data-slot": "dialog-close", className: cn("absolute top-4 right-4 rounded-full p-1.5 text-muted-foreground outline-none", "transition-[color,background-color,opacity] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:pointer-events-none [&_svg]:size-4"), children: [_jsx(X, {}), _jsx("span", { className: "sr-only", children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })] }))] })] }));
}
function DialogHeader({ className, ...props }) {
    return _jsx("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-1.5 pr-8", className), ...props });
}
function DialogFooter({ className, ...props }) {
    return (_jsx("div", { "data-slot": "dialog-footer", className: cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props }));
}
function DialogTitle({ className, ...props }) {
    return (_jsx(DialogPrimitive.Title, { "data-slot": "dialog-title", className: cn("text-lg leading-none font-extrabold tracking-tight", className), ...props }));
}
function DialogDescription({ className, ...props }) {
    return (_jsx(DialogPrimitive.Description, { "data-slot": "dialog-description", className: cn("text-base text-muted-foreground", className), ...props }));
}
export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, };