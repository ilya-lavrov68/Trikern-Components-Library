import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
/**
 * HoverCard — карточка с деталями при наведении.
 *
 *   <HoverCard>
 *     <HoverCardTrigger asChild><a href="#">@ivan</a></HoverCardTrigger>
 *     <HoverCardContent>Иван Петров, администратор с 2023 года</HoverCardContent>
 *   </HoverCard>
 *
 * Отличие от Tooltip: внутри может быть ссылка, аватар, форматирование и
 * несколько строк — это контент, а не подпись. Отличие от Popover: не
 * требует клика и закрывается сам.
 *
 * Доступность: открывается и при фокусе с клавиатуры, но на тач-устройствах
 * hover нет — поэтому такая карточка не должна содержать единственный путь
 * к действию. Если внутри важная кнопка, берите Popover.
 */
declare const HoverCard: React.FC<HoverCardPrimitive.HoverCardProps>;
declare const HoverCardTrigger: React.ForwardRefExoticComponent<HoverCardPrimitive.HoverCardTriggerProps & React.RefAttributes<HTMLAnchorElement>>;
declare function HoverCardContent({ className, align, sideOffset, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Content>): React.JSX.Element;
export { HoverCard, HoverCardTrigger, HoverCardContent };
//# sourceMappingURL=hover-card.d.ts.map