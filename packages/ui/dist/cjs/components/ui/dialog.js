"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dialogIconVariants = exports.dialogContentVariants = exports.DialogTrigger = exports.DialogPortal = exports.DialogClose = exports.Dialog = void 0;
exports.DialogBody = DialogBody;
exports.DialogContent = DialogContent;
exports.DialogDescription = DialogDescription;
exports.DialogFooter = DialogFooter;
exports.DialogHeader = DialogHeader;
exports.DialogOverlay = DialogOverlay;
exports.DialogTitle = DialogTitle;
const jsx_runtime_1 = require("react/jsx-runtime");
const DialogPrimitive = require("@radix-ui/react-dialog");
const class_variance_authority_1 = require("class-variance-authority");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Dialog — модальное окно на Radix.
 *
 *   <Dialog>
 *     <DialogTrigger asChild><Button>Удалить</Button></DialogTrigger>
 *     <DialogContent size="sm" busy={deleting}>
 *       <DialogHeader icon={<Trash2 />} tone="destructive">
 *         <DialogTitle>Удалить проект?</DialogTitle>
 *         <DialogDescription>Восстановить не получится.</DialogDescription>
 *       </DialogHeader>
 *       <DialogFooter>
 *         <DialogClose asChild><Button variant="ghost">Отмена</Button></DialogClose>
 *         <Button variant="destructive" loading={deleting}>Удалить</Button>
 *       </DialogFooter>
 *     </DialogContent>
 *   </Dialog>
 *
 * Esc, клик по фону, focus-trap и возврат фокуса — из Radix.
 * Анимации отключаются при prefers-reduced-motion.
 *
 * Три вещи, которые диалог берёт на себя, чтобы их не повторять в каждом окне:
 *
 *   размеры   sm / md / lg — по типу содержимого, а не max-w-lg на каждом;
 *   прокрутка DialogBody прокручивается, заголовок и действия стоят на месте.
 *             Иначе в длинной форме кнопки уезжают вверх, и «Сохранить»
 *             приходится искать прокруткой;
 *   busy      пока идёт запрос, диалог не закрывается ни по Esc, ни кликом
 *             мимо, ни крестиком. Случайный Esc посреди сохранения — это
 *             потерянная работа, а не «передумал».
 */
const Dialog = DialogPrimitive.Root;
exports.Dialog = Dialog;
const DialogTrigger = DialogPrimitive.Trigger;
exports.DialogTrigger = DialogTrigger;
const DialogPortal = DialogPrimitive.Portal;
exports.DialogPortal = DialogPortal;
const DialogClose = DialogPrimitive.Close;
exports.DialogClose = DialogClose;
const dialogContentVariants = (0, class_variance_authority_1.cva)([
    "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col",
    "max-h-[calc(100dvh-2rem)] overflow-hidden",
    "font-ui rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-6 text-foreground",
    // Появление поверхности: проявление + подъём на 4px. Без масштаба —
    // окно не должно «наезжать» на экран, оно просто появляется сверху.
    "data-[state=open]:animate-in data-[state=open]:fade-in-0",
    "data-[state=open]:slide-in-from-bottom-1 data-[state=open]:duration-[var(--motion-base)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    // Уход короче прихода: задержка на закрытии читается как тормоз.
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
    "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
    // Разделители появляются только когда тело прокручивается — короткому
    // диалогу рамки ни к чему. Без них содержимое обрезается прямо под
    // описанием и читается как обрезанный элемент, а не как прокрутка.
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:border-b",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:border-border",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:pb-4",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:border-t",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:border-border",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:mt-0",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:pt-4",
], {
    variants: {
        size: {
            sm: "max-w-md",
            md: "max-w-xl",
            lg: "max-w-3xl",
        },
    },
    defaultVariants: { size: "md" },
});
exports.dialogContentVariants = dialogContentVariants;
function DialogOverlay({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Overlay, { "data-slot": "dialog-overlay", className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]", "motion-reduce:animate-none", className), ...props }));
}
function DialogContent({ className, children, showCloseButton = true, size, busy = false, onEscapeKeyDown, onPointerDownOutside, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(DialogPortal, { children: [(0, jsx_runtime_1.jsx)(DialogOverlay, {}), (0, jsx_runtime_1.jsxs)(DialogPrimitive.Content, { "data-slot": "dialog-content", "aria-busy": busy || undefined, onEscapeKeyDown: (event) => {
                    if (busy)
                        event.preventDefault();
                    onEscapeKeyDown?.(event);
                }, onPointerDownOutside: (event) => {
                    if (busy)
                        event.preventDefault();
                    onPointerDownOutside?.(event);
                }, className: (0, utils_1.cn)(dialogContentVariants({ size }), className), ...props, children: [children, showCloseButton && !busy && ((0, jsx_runtime_1.jsxs)(DialogPrimitive.Close, { "data-slot": "dialog-close", className: (0, utils_1.cn)("absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none", "transition-[color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:pointer-events-none [&_svg]:size-4"), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.X, {}), (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })] }))] })] }));
}
const dialogIconVariants = (0, class_variance_authority_1.cva)("inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-item)] [&_svg]:size-5", {
    variants: {
        tone: {
            default: "bg-accent text-foreground",
            info: "bg-info/15 text-info",
            success: "bg-success/15 text-success",
            warning: "bg-warning/15 text-warning",
            destructive: "bg-destructive/15 text-destructive",
        },
    },
    defaultVariants: { tone: "default" },
});
exports.dialogIconVariants = dialogIconVariants;
function DialogHeader({ className, icon, tone, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "dialog-header", className: (0, utils_1.cn)("flex shrink-0 flex-col items-start gap-3 pr-9", className), ...props, children: [icon ? ((0, jsx_runtime_1.jsx)("span", { "data-slot": "dialog-icon", className: dialogIconVariants({ tone }), children: icon })) : null, children ? (0, jsx_runtime_1.jsx)("div", { className: "flex w-full flex-col gap-1.5", children: children }) : null] }));
}
function DialogBody({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "dialog-body", 
        // Прокручивается только содержимое; шапка и действия стоят.
        //
        // Маска по краям — вместо градиента поверх: обрезанный текст сам
        // показывает, что ниже есть ещё, и при этом не перехватывает клики
        // по полям. Отступы больше зоны затухания, поэтому в состоянии покоя
        // ничего не бледнеет — только то, что уезжает под край.
        className: (0, utils_1.cn)("mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 py-4", "[mask-image:linear-gradient(to_bottom,transparent_0,black_10px,black_calc(100%-14px),transparent_100%)]", className), ...props }));
}
function DialogFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "dialog-footer", className: (0, utils_1.cn)("mt-6 flex shrink-0 flex-wrap justify-end gap-2", className), ...props }));
}
function DialogTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Title, { "data-slot": "dialog-title", className: (0, utils_1.cn)("text-h3 font-extrabold tracking-tight text-foreground", className), ...props }));
}
function DialogDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(DialogPrimitive.Description, { "data-slot": "dialog-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}