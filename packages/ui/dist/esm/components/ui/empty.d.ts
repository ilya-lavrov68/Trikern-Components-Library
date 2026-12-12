import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Empty — пустое состояние: данных нет, список ещё не создан, фильтр ничего
 * не нашёл.
 *
 *   <Empty>
 *     <EmptyHeader>
 *       <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
 *       <EmptyTitle>Пока ни одной задачи</EmptyTitle>
 *       <EmptyDescription>Создайте первую — она появится здесь.</EmptyDescription>
 *     </EmptyHeader>
 *     <EmptyContent><Button>Новая задача</Button></EmptyContent>
 *   </Empty>
 *
 * Правило: пустой экран обязан объяснять, почему пусто, и что сделать.
 * «Нет данных» без действия — тупик для пользователя. Если пусто из-за
 * фильтра, кнопка должна сбрасывать фильтр, а не предлагать создать заново.
 */
declare function Empty({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function EmptyHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare const emptyMediaVariants: (props?: ({
    variant?: "default" | "icon" | "image" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function EmptyMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>): React.JSX.Element;
declare function EmptyTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function EmptyDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function EmptyContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent };
//# sourceMappingURL=empty.d.ts.map