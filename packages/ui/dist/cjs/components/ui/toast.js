"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toastVariants = exports.ToastProvider = void 0;
exports.Toast = Toast;
exports.ToastAction = ToastAction;
exports.ToastClose = ToastClose;
exports.ToastDescription = ToastDescription;
exports.ToastTitle = ToastTitle;
exports.ToastViewport = ToastViewport;
exports.useToast = useToast;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const ToastPrimitive = require("@radix-ui/react-toast");
const lucide_react_1 = require("lucide-react");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Toast — уведомление на Radix Toast.
 * Роли live-region соблюдены (Radix выставляет aria-live сам).
 * Свайп для закрытия — на тач-устройствах, Esc — с клавиатуры.
 * Использование:
 *   <ToastProvider><MyToast /><ToastViewport /></ToastProvider>
 */
const ToastProvider = ToastPrimitive.Provider;
exports.ToastProvider = ToastProvider;
function ToastViewport({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ToastPrimitive.Viewport, { "data-slot": "toast-viewport", className: (0, utils_1.cn)("fixed right-0 bottom-0 z-50 flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-sm", className), ...props }));
}
const toastVariants = (0, class_variance_authority_1.cva)([
    "group pointer-events-auto relative flex w-full items-center justify-between gap-3 overflow-hidden",
    "rounded-[var(--radius-card,var(--radius-item))] border border-border p-4 pr-10",
    "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
    "data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
    // Тост выезжает снизу за base (200 мс): его читают, а не отслеживают.
    // Уходит быстрее — интерфейс не должен ждать уведомление.
    "data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4 data-[state=open]:fade-in-0",
    "data-[state=open]:duration-[var(--motion-base)] data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-2",
    "data-[state=closed]:duration-[var(--motion-fast)]",
    "motion-reduce:animate-none",
], {
    variants: {
        variant: {
            default: "border-border bg-[var(--surface-container)] text-foreground",
            success: "border-transparent bg-success/15 text-success",
            warning: "border-transparent bg-warning/15 text-warning",
            destructive: "border-transparent bg-destructive/15 text-destructive",
            info: "border-transparent bg-info/15 text-info",
        },
    },
    defaultVariants: { variant: "default" },
});
exports.toastVariants = toastVariants;
function Toast({ className, variant, ...props }) {
    return (0, jsx_runtime_1.jsx)(ToastPrimitive.Root, { "data-slot": "toast", className: (0, utils_1.cn)(toastVariants({ variant }), className), ...props });
}
function ToastAction({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ToastPrimitive.Action, { "data-slot": "toast-action", className: (0, utils_1.cn)("inline-flex h-8 shrink-0 items-center justify-center rounded-full px-3 text-base font-bold", "bg-primary text-primary-foreground outline-none hover:opacity-90", "focus-visible:ring-[3px] focus-visible:ring-ring/45", className), ...props }));
}
function ToastClose({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ToastPrimitive.Close, { "data-slot": "toast-close", className: (0, utils_1.cn)("absolute top-3 right-3 rounded-full p-1 opacity-60 transition-opacity", "hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", "[&_svg]:size-4", className), ...props, children: (0, jsx_runtime_1.jsx)(lucide_react_1.X, {}) }));
}
function ToastTitle({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)(ToastPrimitive.Title, { "data-slot": "toast-title", className: (0, utils_1.cn)("text-base font-bold", className), ...props });
}
function ToastDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ToastPrimitive.Description, { "data-slot": "toast-description", className: (0, utils_1.cn)("text-base opacity-80", className), ...props }));
}
/** Минимальный хук-очередь: show({ title, description, variant }). */
function useToast() {
    const [toasts, setToasts] = React.useState([]);
    const idRef = React.useRef(0);
    const show = React.useCallback((props) => {
        idRef.current += 1;
        const toastKey = idRef.current;
        setToasts((prev) => [...prev, { ...props, toastKey }]);
        return toastKey;
    }, []);
    const dismiss = React.useCallback((toastKey) => {
        setToasts((prev) => (toastKey === undefined ? [] : prev.filter((t) => t.toastKey !== toastKey)));
    }, []);
    return { toasts, show, dismiss };
}