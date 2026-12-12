import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Item — строка списка с медиа слева, текстом и действиями справа.
 *
 *   <ItemGroup>
 *     <Item variant="outline">
 *       <ItemMedia variant="icon"><User /></ItemMedia>
 *       <ItemContent>
 *         <ItemTitle>Иван Петров</ItemTitle>
 *         <ItemDescription>Администратор</ItemDescription>
 *       </ItemContent>
 *       <ItemActions><Button size="icon">…</Button></ItemActions>
 *     </Item>
 *   </ItemGroup>
 *
 * Заменяет ручные div-конструкции вроде «flex items-center gap-3 rounded-lg
 * border p-4»: одинаковые отступы, выравнивание медиа по центру или по
 * первой строке текста (align="start" — когда описание в две строки и иконку
 * нужно держать у заголовка), единая обработка hover и выбранного состояния.
 *
 * Item — это <li>: оборачивайте в ItemGroup (<ul>), чтобы скринридер
 * сообщал «список, 5 элементов».
 */
declare function ItemGroup({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare const itemVariants: (props?: ({
    variant?: "default" | "outline" | "muted" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
    align?: "center" | "start" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Item({ className, variant, size, align, asChild, ...props }: React.ComponentProps<"li"> & VariantProps<typeof itemVariants> & {
    asChild?: boolean;
}): React.JSX.Element;
declare const mediaVariants: (props?: ({
    variant?: "default" | "icon" | "image" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function ItemMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof mediaVariants>): React.JSX.Element;
declare function ItemContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ItemTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ItemDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function ItemActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ItemSeparator({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Item, ItemGroup, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemSeparator, };
//# sourceMappingURL=item.d.ts.map