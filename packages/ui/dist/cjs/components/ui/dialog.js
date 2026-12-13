"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DialogTrigger = exports.DialogPortal = exports.DialogClose = exports.Dialog = void 0;
exports.DialogContent = DialogContent;
exports.DialogDescription = DialogDescription;
exports.DialogFooter = DialogFooter;
exports.DialogHeader = DialogHeader;
exports.DialogOverlay = DialogOverlay;
exports.DialogTitle = DialogTitle;
const jsx_runtime_1 = require("react/jsx-runtime");
const DialogPrimitive = require("@radix-ui/react-dialog");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Dialog — модальное окно на Radix.
 * Поверхность: surface-container (см. --surface-container), радиус — panel.
 * Esc, клик по фону, focus-trap и возврат фокуса — из Radix.
 * Анимации отключаются при prefers-reduced-motion (motion-safe:*).
 */
const Dialog = DialogPrimitive.Root;
exports.Dialog = Dialog;
const DialogTrigger = DialogPrimitive.Trigger;
exports.DialogTrigger = DialogTrigger;
const DialogPortal = DialogPrimitive.Portal;
exports.DialogPortal = DialogPortal;
const DialogClose = DialogPrimitive.Close;
exports.DialogClose = DialogClose;
function DialogOverlay({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Overlay, { "data-slot": "dialog-overlay", className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", 
        // Открытие = base (появление поверхности), закрытие = fast.
        // Диалог не должен «уходить» дольше, чем пришёл: это ощущается как тормоз.
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]", "motion-reduce:animate-none", className), ...props }));
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(DialogPortal, { children: [(0, jsx_runtime_1.jsx)(DialogOverlay, {}), (0, jsx_runtime_1.jsxs)(DialogPrimitive.Content, { "data-slot": "dialog-content", className: (0, utils_1.cn)("fixed top-1/2 left-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4", "font-ui", "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-6 text-foreground", 
                // Вход: 8px снизу + лёгкое приближение. Выход: короче и без отскока.
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97]", "data-[state=open]:slide-in-from-bottom-2 data-[state=open]:duration-[var(--motion-base)]", "data-[state=open]:ease-[var(--ease-brand)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-100", "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]", "motion-reduce:animate-none", className), ...props, children: [children, showCloseButton && ((0, jsx_runtime_1.jsxs)(DialogPrimitive.Close, { "data-slot": "dialog-close", className: (0, utils_1.cn)("absolute top-4 right-4 rounded-full p-1.5 text-muted-foreground outline-none", "transition-[color,background-color,opacity] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:pointer-events-none [&_svg]:size-4"), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.X, {}), (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })] }))] })] }));
}
function DialogHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "dialog-header", className: (0, utils_1.cn)("flex flex-col gap-1.5 pr-8", className), ...props });
}
function DialogFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "dialog-footer", className: (0, utils_1.cn)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props }));
}
function DialogTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Title, { "data-slot": "dialog-title", className: (0, utils_1.cn)("text-lg leading-none font-extrabold tracking-tight", className), ...props }));
}
function DialogDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Description, { "data-slot": "dialog-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}