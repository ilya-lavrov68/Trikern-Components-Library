"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sheetVariants = exports.SheetTrigger = exports.SheetPortal = exports.SheetClose = exports.Sheet = void 0;
exports.SheetContent = SheetContent;
exports.SheetDescription = SheetDescription;
exports.SheetFooter = SheetFooter;
exports.SheetHeader = SheetHeader;
exports.SheetOverlay = SheetOverlay;
exports.SheetTitle = SheetTitle;
const jsx_runtime_1 = require("react/jsx-runtime");
const SheetPrimitive = require("@radix-ui/react-dialog");
const class_variance_authority_1 = require("class-variance-authority");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Sheet — выезжающая панель поверх интерфейса.
 * Тот же примитив, что у Dialog (Radix Dialog): focus-trap, Esc,
 * клик по фону, возврат фокуса на триггер и aria-labelledby — всё из коробки.
 *
 *   <Sheet>
 *     <SheetTrigger asChild><Button>Фильтры</Button></SheetTrigger>
 *     <SheetContent side="right" size="default">
 *       <SheetHeader>
 *         <SheetTitle>Фильтры</SheetTitle>
 *         <SheetDescription>Уточните выборку</SheetDescription>
 *       </SheetHeader>
 *       …
 *     </SheetContent>
 *   </Sheet>
 *
 * Стороны: top / right / bottom / left.
 * Размеры: compact / default / wide / fullscreen.
 *   Для right|left size задаёт ширину, для top|bottom — высоту.
 *
 * Не забывайте про SheetTitle: он служит доступным именем диалога.
 * Если заголовок не нужен визуально — оставьте его и добавьте `sr-only`
 * через className, но не убирайте совсем.
 */
const Sheet = SheetPrimitive.Root;
exports.Sheet = Sheet;
const SheetTrigger = SheetPrimitive.Trigger;
exports.SheetTrigger = SheetTrigger;
const SheetClose = SheetPrimitive.Close;
exports.SheetClose = SheetClose;
const SheetPortal = SheetPrimitive.Portal;
exports.SheetPortal = SheetPortal;
function SheetOverlay({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Overlay, { "data-slot": "sheet-overlay", className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", "motion-safe:duration-[var(--motion-base)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0", className), ...props }));
}
const sheetVariants = (0, class_variance_authority_1.cva)([
    "fixed z-50 flex flex-col gap-4 overflow-y-auto bg-[var(--surface-container)] p-6 text-foreground shadow-lg",
    "outline-none",
    "motion-safe:duration-[var(--motion-slow)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out",
    "motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:fade-out-0",
], {
    variants: {
        side: {
            // Скругление НЕ здесь: оно зависит от size (fullscreen = без скруглений),
            // поэтому живёт в compoundVariants ниже. Иначе два rounded-* класса
            // конкурируют, и какой победит — зависит от порядка в CSS.
            right: "inset-y-0 right-0 h-full border-l motion-safe:data-[state=open]:slide-in-from-right motion-safe:data-[state=closed]:slide-out-to-right",
            left: "inset-y-0 left-0 h-full border-r motion-safe:data-[state=open]:slide-in-from-left motion-safe:data-[state=closed]:slide-out-to-left",
            top: "inset-x-0 top-0 w-full border-b motion-safe:data-[state=open]:slide-in-from-top motion-safe:data-[state=closed]:slide-out-to-top",
            bottom: "inset-x-0 bottom-0 w-full border-t motion-safe:data-[state=open]:slide-in-from-bottom motion-safe:data-[state=closed]:slide-out-to-bottom",
        },
        size: {
            // Для боковых панелей — ширина, для верх/низ — высота
            compact: "",
            default: "",
            wide: "",
            fullscreen: "",
        },
    },
    compoundVariants: [
        // Ширина/высота по размеру + скругление внутренней кромки.
        // fullscreen — единственный вариант без скруглений и без рамки.
        { side: ["right", "left"], size: "compact", className: "w-full max-w-xs rounded-[var(--radius-panel)]" },
        { side: ["right", "left"], size: "default", className: "w-full max-w-md rounded-[var(--radius-panel)]" },
        { side: ["right", "left"], size: "wide", className: "w-full max-w-2xl rounded-[var(--radius-panel)]" },
        { side: ["right", "left"], size: "fullscreen", className: "w-screen max-w-none border-0 rounded-none" },
        { side: ["top", "bottom"], size: "compact", className: "h-auto max-h-[30vh] rounded-[var(--radius-panel)]" },
        { side: ["top", "bottom"], size: "default", className: "h-auto max-h-[60vh] rounded-[var(--radius-panel)]" },
        { side: ["top", "bottom"], size: "wide", className: "h-auto max-h-[85vh] rounded-[var(--radius-panel)]" },
        { side: ["top", "bottom"], size: "fullscreen", className: "h-screen max-h-none border-0 rounded-none" },
    ],
    defaultVariants: {
        side: "right",
        size: "default",
    },
});
exports.sheetVariants = sheetVariants;
function SheetContent({ className, children, side, size, showCloseButton = true, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(SheetPortal, { children: [(0, jsx_runtime_1.jsx)(SheetOverlay, {}), (0, jsx_runtime_1.jsxs)(SheetPrimitive.Content, { "data-slot": "sheet-content", className: (0, utils_1.cn)("font-ui", sheetVariants({ side, size }), className), ...props, children: [children, showCloseButton && ((0, jsx_runtime_1.jsxs)(SheetPrimitive.Close, { "data-slot": "sheet-close", className: (0, utils_1.cn)("absolute top-4 right-4 rounded-full p-1.5 opacity-70 outline-none", "hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:pointer-events-none [&_svg]:size-4"), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.X, {}), (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })] }))] })] }));
}
function SheetHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "sheet-header", className: (0, utils_1.cn)("flex flex-col gap-1.5 pr-8", className), ...props });
}
function SheetFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "sheet-footer", className: (0, utils_1.cn)("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props }));
}
function SheetTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Title, { "data-slot": "sheet-title", className: (0, utils_1.cn)("text-lg leading-none font-extrabold tracking-tight", className), ...props }));
}
function SheetDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Description, { "data-slot": "sheet-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}