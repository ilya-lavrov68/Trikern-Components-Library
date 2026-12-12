import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { type VariantProps } from "class-variance-authority";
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
declare const Sheet: React.FC<SheetPrimitive.DialogProps>;
declare const SheetTrigger: React.ForwardRefExoticComponent<SheetPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React.ForwardRefExoticComponent<SheetPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetPortal: React.FC<SheetPrimitive.DialogPortalProps>;
declare function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>): React.JSX.Element;
declare const sheetVariants: (props?: ({
    side?: "bottom" | "left" | "right" | "top" | null | undefined;
    size?: "default" | "compact" | "wide" | "fullscreen" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function SheetContent({ className, children, side, size, showCloseButton, ...props }: React.ComponentProps<typeof SheetPrimitive.Content> & VariantProps<typeof sheetVariants> & {
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>): React.JSX.Element;
declare function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>): React.JSX.Element;
export { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, sheetVariants, };
//# sourceMappingURL=sheet.d.ts.map