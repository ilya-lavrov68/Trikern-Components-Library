"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrawerTrigger = exports.DrawerTitle = exports.DrawerPortal = exports.DrawerOverlay = exports.DrawerDescription = exports.DrawerContent = exports.DrawerClose = exports.Drawer = void 0;
exports.DrawerFooter = DrawerFooter;
exports.DrawerHeader = DrawerHeader;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const vaul_1 = require("vaul");
const utils_1 = require("../../lib/utils.js");
/**
 * Drawer — панель, выезжающая снизу.
 *
 *   <Drawer>
 *     <DrawerTrigger asChild><Button>Открыть</Button></DrawerTrigger>
 *     <DrawerContent>
 *       <DrawerHeader>
 *         <DrawerTitle>Фильтры</DrawerTitle>
 *       </DrawerHeader>
 *     </DrawerContent>
 *   </Drawer>
 *
 * Отличие от Sheet: Sheet приходит сбоку (настройки, детали), Drawer —
 * снизу и свайпается пальцем. Это мобильный паттерн: на десктопе снизу
 * неудобно, для него Sheet или Dialog.
 *
 * Шторка тянется вниз с затуханием (snapPoints), поэтому закрыть можно
 * жестом, а не только крестиком.
 */
const Drawer = ({ shouldScaleBackground = true, ...props }) => ((0, jsx_runtime_1.jsx)(vaul_1.Drawer.Root, { shouldScaleBackground: shouldScaleBackground, ...props }));
exports.Drawer = Drawer;
Drawer.displayName = "Drawer";
const DrawerTrigger = vaul_1.Drawer.Trigger;
exports.DrawerTrigger = DrawerTrigger;
const DrawerPortal = vaul_1.Drawer.Portal;
exports.DrawerPortal = DrawerPortal;
const DrawerClose = vaul_1.Drawer.Close;
exports.DrawerClose = DrawerClose;
const DrawerOverlay = React.forwardRef(({ className, ...props }, ref) => ((0, jsx_runtime_1.jsx)(vaul_1.Drawer.Overlay, { ref: ref, 
    // Подложка — токен темы, а не чёрный с прозрачностью: на тёмной теме
    // чёрная шторка не отделяет панель от фона.
    className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80", className), ...props })));
exports.DrawerOverlay = DrawerOverlay;
DrawerOverlay.displayName = vaul_1.Drawer.Overlay.displayName;
const DrawerContent = React.forwardRef(({ className, children, ...props }, ref) => ((0, jsx_runtime_1.jsxs)(DrawerPortal, { children: [(0, jsx_runtime_1.jsx)(DrawerOverlay, {}), (0, jsx_runtime_1.jsxs)(vaul_1.Drawer.Content, { ref: ref, className: (0, utils_1.cn)("fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className), ...props, children: [(0, jsx_runtime_1.jsx)("div", { className: "mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-muted" }), children] })] })));
exports.DrawerContent = DrawerContent;
DrawerContent.displayName = "DrawerContent";
function DrawerHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "drawer-header", className: (0, utils_1.cn)("grid gap-1.5 p-4 text-center sm:text-left", className), ...props });
}
function DrawerFooter({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "drawer-footer", className: (0, utils_1.cn)("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
const DrawerTitle = React.forwardRef(({ className, ...props }, ref) => ((0, jsx_runtime_1.jsx)(vaul_1.Drawer.Title, { ref: ref, className: (0, utils_1.cn)("text-h3 font-extrabold tracking-tight", className), ...props })));
exports.DrawerTitle = DrawerTitle;
DrawerTitle.displayName = vaul_1.Drawer.Title.displayName;
const DrawerDescription = React.forwardRef(({ className, ...props }, ref) => ((0, jsx_runtime_1.jsx)(vaul_1.Drawer.Description, { ref: ref, className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props })));
exports.DrawerDescription = DrawerDescription;
DrawerDescription.displayName = vaul_1.Drawer.Description.displayName;