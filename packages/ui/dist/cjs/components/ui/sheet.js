"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sheetVariants = exports.SheetTrigger = exports.SheetPortal = exports.SheetClose = exports.Sheet = void 0;
exports.SheetBody = SheetBody;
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
 * Sheet — панель, выезжающая из края экрана.
 *
 *   <Sheet>
 *     <SheetTrigger asChild><Button>Фильтры</Button></SheetTrigger>
 *     <SheetContent side="right" size="default" busy={saving}>
 *       <SheetHeader>
 *         <SheetTitle>Фильтры</SheetTitle>
 *         <SheetDescription>Уточните выборку</SheetDescription>
 *       </SheetHeader>
 *       <SheetBody>…</SheetBody>
 *       <SheetFooter>
 *         <SheetClose asChild><Button variant="ghost">Отмена</Button></SheetClose>
 *         <Button loading={saving}>Применить</Button>
 *       </SheetFooter>
 *     </SheetContent>
 *   </Sheet>
 *
 * Тот же примитив, что у Dialog (Radix Dialog): focus-trap, Esc, клик по
 * фону, возврат фокуса и aria-labelledby — из коробки.
 *
 * Что панель берёт на себя:
 *
 *   скругление   только у внутренней кромки. Панель прижата к краю экрана —
 *                скруглять наружные углы значит рисовать их в пустоте;
 *   прокрутка    SheetBody прокручивается, шапка и действия стоят. В боковой
 *                панели это важнее, чем в диалоге: форма на всю высоту
 *                уносит кнопки за нижний край, и «Сохранить» не найти;
 *   busy         пока идёт запрос, панель не закрывается ни Esc, ни кликом
 *                мимо, ни крестиком;
 *   фокус        при открытии фокус ставится на саму панель, а не в первое
 *                поле: иначе мобильная клавиатура выезжает сразу и закрывает
 *                половину панели, а содержимое прыгает под курсором.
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
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Overlay, { "data-slot": "sheet-overlay", className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]", "motion-reduce:animate-none", className), ...props }));
}
const sheetVariants = (0, class_variance_authority_1.cva)([
    "fixed z-50 flex flex-col bg-[var(--surface-container)] p-6 text-foreground outline-none",
    // Выезд — единственное движение панели. Появление поверхности без scale:
    // масштаб на панели во всю высоту читается как рывок.
    "data-[state=open]:animate-in data-[state=open]:duration-[var(--motion-slow)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:duration-[var(--motion-base)]",
    "data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
], {
    variants: {
        side: {
            right: "inset-y-0 right-0 h-full border-l border-border data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
            left: "inset-y-0 left-0 h-full border-r border-border data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
            top: "inset-x-0 top-0 w-full border-b border-border data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
            bottom: "inset-x-0 bottom-0 w-full border-t border-border data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
        },
        size: {
            // Для боковых — ширина, для верх/низ — высота.
            compact: "",
            default: "",
            wide: "",
            fullscreen: "",
        },
    },
    compoundVariants: [
        { side: "right", size: "compact", className: "w-[min(20rem,100%)] rounded-l-[var(--radius-panel)]" },
        { side: "right", size: "default", className: "w-[min(28rem,100%)] rounded-l-[var(--radius-panel)]" },
        { side: "right", size: "wide", className: "w-[min(42rem,100%)] rounded-l-[var(--radius-panel)]" },
        { side: "right", size: "fullscreen", className: "w-screen border-0" },
        { side: "left", size: "compact", className: "w-[min(20rem,100%)] rounded-r-[var(--radius-panel)]" },
        { side: "left", size: "default", className: "w-[min(28rem,100%)] rounded-r-[var(--radius-panel)]" },
        { side: "left", size: "wide", className: "w-[min(42rem,100%)] rounded-r-[var(--radius-panel)]" },
        { side: "left", size: "fullscreen", className: "w-screen border-0" },
        { side: "top", size: "compact", className: "max-h-[30vh] rounded-b-[var(--radius-panel)]" },
        { side: "top", size: "default", className: "max-h-[60vh] rounded-b-[var(--radius-panel)]" },
        { side: "top", size: "wide", className: "max-h-[85vh] rounded-b-[var(--radius-panel)]" },
        { side: "top", size: "fullscreen", className: "h-screen border-0" },
        { side: "bottom", size: "compact", className: "max-h-[30vh] rounded-t-[var(--radius-panel)]" },
        { side: "bottom", size: "default", className: "max-h-[60vh] rounded-t-[var(--radius-panel)]" },
        { side: "bottom", size: "wide", className: "max-h-[85vh] rounded-t-[var(--radius-panel)]" },
        { side: "bottom", size: "fullscreen", className: "h-screen border-0" },
    ],
    defaultVariants: {
        side: "right",
        size: "default",
    },
});
exports.sheetVariants = sheetVariants;
function SheetContent({ className, children, side = "right", size, showCloseButton = true, busy = false, onOpenAutoFocus, onEscapeKeyDown, onPointerDownOutside, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(SheetPortal, { children: [(0, jsx_runtime_1.jsx)(SheetOverlay, {}), (0, jsx_runtime_1.jsxs)(SheetPrimitive.Content, { "data-slot": "sheet-content", "data-side": side, "aria-busy": busy || undefined, onOpenAutoFocus: (event) => {
                    // Фокус на панель, а не в первое поле: иначе ввод начинается
                    // сразу и панель дёргается под пальцем.
                    event.preventDefault();
                    const el = event.currentTarget;
                    el?.focus();
                    onOpenAutoFocus?.(event);
                }, onEscapeKeyDown: (event) => {
                    if (busy)
                        event.preventDefault();
                    onEscapeKeyDown?.(event);
                }, onPointerDownOutside: (event) => {
                    if (busy)
                        event.preventDefault();
                    onPointerDownOutside?.(event);
                }, className: (0, utils_1.cn)("font-ui", sheetVariants({ side, size }), className), ...props, children: [children, showCloseButton && !busy && ((0, jsx_runtime_1.jsxs)(SheetPrimitive.Close, { "data-slot": "sheet-close", className: (0, utils_1.cn)("absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none", "transition-[color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:pointer-events-none [&_svg]:size-4"), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.X, {}), (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })] }))] })] }));
}
function SheetHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "sheet-header", className: (0, utils_1.cn)("flex shrink-0 flex-col gap-1.5 pr-9", className), ...props });
}
function SheetBody({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "sheet-body", 
        // Отступы больше зоны затухания маски — в покое ничего не бледнеет.
        className: (0, utils_1.cn)("mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 py-4", "[mask-image:linear-gradient(to_bottom,transparent_0,black_10px,black_calc(100%-14px),transparent_100%)]", className), ...props }));
}
function SheetFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "sheet-footer", className: (0, utils_1.cn)("mt-4 flex shrink-0 flex-wrap justify-end gap-2", className), ...props }));
}
function SheetTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Title, { "data-slot": "sheet-title", className: (0, utils_1.cn)("text-h3 font-extrabold tracking-tight text-foreground", className), ...props }));
}
function SheetDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SheetPrimitive.Description, { "data-slot": "sheet-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}