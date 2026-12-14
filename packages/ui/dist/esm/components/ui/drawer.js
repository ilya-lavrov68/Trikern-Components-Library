"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
import { cn } from "../../lib/utils.js";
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
const Drawer = ({ shouldScaleBackground = true, ...props }) => (_jsx(DrawerPrimitive.Root, { shouldScaleBackground: shouldScaleBackground, ...props }));
Drawer.displayName = "Drawer";
const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerPortal = DrawerPrimitive.Portal;
const DrawerClose = DrawerPrimitive.Close;
const DrawerOverlay = React.forwardRef(({ className, ...props }, ref) => (_jsx(DrawerPrimitive.Overlay, { ref: ref, 
    // Подложка — токен темы, а не чёрный с прозрачностью: на тёмной теме
    // чёрная шторка не отделяет панель от фона.
    className: cn("fixed inset-0 z-50 bg-[var(--surface)]/80", className), ...props })));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;
const DrawerContent = React.forwardRef(({ className, children, ...props }, ref) => (_jsxs(DrawerPortal, { children: [_jsx(DrawerOverlay, {}), _jsxs(DrawerPrimitive.Content, { ref: ref, className: cn("fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[var(--radius-card)] border border-border bg-[var(--surface-container)]", className), ...props, children: [_jsx("div", { className: "mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-muted" }), children] })] })));
DrawerContent.displayName = "DrawerContent";
function DrawerHeader({ className, ...props }) {
    return _jsx("div", { "data-slot": "drawer-header", className: cn("grid gap-1.5 p-4 text-center sm:text-left", className), ...props });
}
function DrawerFooter({ className, ...props }) {
    return _jsx("div", { "data-slot": "drawer-footer", className: cn("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
const DrawerTitle = React.forwardRef(({ className, ...props }, ref) => (_jsx(DrawerPrimitive.Title, { ref: ref, className: cn("text-h3 font-extrabold tracking-tight", className), ...props })));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;
const DrawerDescription = React.forwardRef(({ className, ...props }, ref) => (_jsx(DrawerPrimitive.Description, { ref: ref, className: cn("text-base text-muted-foreground", className), ...props })));
DrawerDescription.displayName = DrawerPrimitive.Description.displayName;
export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerTitle, DrawerTrigger, };