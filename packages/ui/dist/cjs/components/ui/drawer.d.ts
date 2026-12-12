import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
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
declare const Drawer: {
    ({ shouldScaleBackground, ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>): React.JSX.Element;
    displayName: string;
};
declare const DrawerTrigger: React.ForwardRefExoticComponent<any>;
declare const DrawerPortal: typeof import("vaul").Portal;
declare const DrawerClose: React.ForwardRefExoticComponent<any>;
declare const DrawerOverlay: React.ForwardRefExoticComponent<any>;
declare const DrawerContent: React.ForwardRefExoticComponent<any>;
declare function DrawerHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare const DrawerTitle: React.ForwardRefExoticComponent<any>;
declare const DrawerDescription: React.ForwardRefExoticComponent<any>;
export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerTitle, DrawerTrigger, };
