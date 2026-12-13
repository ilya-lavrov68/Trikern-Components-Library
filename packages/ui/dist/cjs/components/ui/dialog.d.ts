import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { type VariantProps } from "class-variance-authority";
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
declare const Dialog: React.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const DialogPortal: React.FC<DialogPrimitive.DialogPortalProps>;
declare const DialogClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const dialogContentVariants: (props?: ({
    size?: "sm" | "md" | "lg" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>): React.JSX.Element;
declare function DialogContent({ className, children, showCloseButton, size, busy, onEscapeKeyDown, onPointerDownOutside, ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & VariantProps<typeof dialogContentVariants> & {
    showCloseButton?: boolean;
    /**
     * Идёт операция: диалог не закрывается ни одним из способов.
     * Крестик в это время скрыт — кнопка, которая молча не работает,
     * хуже, чем её отсутствие.
     */
    busy?: boolean;
}): React.JSX.Element;
declare const dialogIconVariants: (props?: ({
    tone?: "default" | "destructive" | "success" | "warning" | "info" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function DialogHeader({ className, icon, tone, children, ...props }: React.ComponentProps<"div"> & VariantProps<typeof dialogIconVariants> & {
    /** Иконка над заголовком: удаление, предупреждение, подтверждение. */
    icon?: React.ReactNode;
}): React.JSX.Element;
declare function DialogBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DialogFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>): React.JSX.Element;
declare function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>): React.JSX.Element;
export { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, dialogContentVariants, dialogIconVariants, };
