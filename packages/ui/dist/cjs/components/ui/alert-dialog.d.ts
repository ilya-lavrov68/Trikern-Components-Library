import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { type VariantProps } from "class-variance-authority";
/**
 * AlertDialog — подтверждение необратимого действия.
 *
 *   <AlertDialog>
 *     <AlertDialogTrigger asChild><Button variant="destructive">Удалить</Button></AlertDialogTrigger>
 *     <AlertDialogContent tone="destructive" busy={deleting}>
 *       <AlertDialogHeader>
 *         <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
 *         <AlertDialogDescription>Восстановить не получится.</AlertDialogDescription>
 *       </AlertDialogHeader>
 *       <AlertDialogFooter>
 *         <AlertDialogCancel>Отмена</AlertDialogCancel>
 *         <AlertDialogAction loading={deleting}>Удалить</AlertDialogAction>
 *       </AlertDialogFooter>
 *     </AlertDialogContent>
 *   </AlertDialog>
 *
 * Отличие от Dialog: не закрывается кликом мимо и по Esc, а фокус стартует
 * на «Отмена». Так диалог не теряется случайно, и удаление не подтверждается
 * Enter по инерции.
 *
 * Что подтверждение берёт на себя:
 *
 *   tone     одна полоса вверху окна вместо иконки: у подтверждения она
 *            не украшение, а сигнал степени риска. Красная — необратимо,
 *            жёлтая — с последствиями, синяя — обычное действие.
 *            tone задаёт и вариант кнопки действия: красная полоса при
 *            синей кнопке «Удалить» — это две разные оценки одного риска;
 *   действие глагол, а не «ОК»: кнопка повторяет глагол из заголовка.
 *            Пользователь читает не заголовок, а кнопку — она должна
 *            называть то, что произойдёт;
 *   busy     пока идёт операция, окно не закрывается и по Esc. Клик мимо
 *            и так не работает: это подтверждение, а не форма.
 *
 * Не используйте для неважного: если отмена ничего не стоит, хватит Toast
 * с возможностью «Вернуть».
 */
declare const AlertDialog: React.FC<AlertDialogPrimitive.AlertDialogProps>;
declare const AlertDialogTrigger: React.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare function AlertDialogPortal({ ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Portal>): React.JSX.Element;
declare function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>): React.JSX.Element;
/**
 * Полоса по тону. Цвет — единственное, что отличает подтверждение удаления
 * от подтверждения отправки: текст у них часто одинаковый.
 */
declare const alertDialogContentVariants: (props?: ({
    tone?: "default" | "destructive" | "warning" | "info" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function AlertDialogContent({ className, tone, busy, onEscapeKeyDown, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Content> & VariantProps<typeof alertDialogContentVariants> & {
    /** Идёт операция: окно не закрывается ни одним способом. */
    busy?: boolean;
}): React.JSX.Element;
declare function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>): React.JSX.Element;
declare function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Description>): React.JSX.Element;
declare function AlertDialogAction({ className, variant, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Action> & {
    variant?: "default" | "destructive";
}): React.JSX.Element;
declare function AlertDialogCancel({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>): React.JSX.Element;
export { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, alertDialogContentVariants, };
