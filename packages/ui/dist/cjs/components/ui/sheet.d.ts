import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { type VariantProps } from "class-variance-authority";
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
declare const Sheet: React.FC<SheetPrimitive.DialogProps>;
declare const SheetTrigger: React.ForwardRefExoticComponent<SheetPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React.ForwardRefExoticComponent<SheetPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetPortal: React.FC<SheetPrimitive.DialogPortalProps>;
declare function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>): React.JSX.Element;
declare const sheetVariants: (props?: ({
    side?: "bottom" | "left" | "right" | "top" | null | undefined;
    size?: "default" | "compact" | "wide" | "fullscreen" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function SheetContent({ className, children, side, size, showCloseButton, busy, onOpenAutoFocus, onEscapeKeyDown, onPointerDownOutside, ...props }: React.ComponentProps<typeof SheetPrimitive.Content> & VariantProps<typeof sheetVariants> & {
    showCloseButton?: boolean;
    /** Идёт операция: панель не закрывается ни одним из способов. */
    busy?: boolean;
}): React.JSX.Element;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>): React.JSX.Element;
declare function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>): React.JSX.Element;
export { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, sheetVariants, };
