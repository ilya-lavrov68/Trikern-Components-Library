import * as React from "react";
/**
 * MessageScroller — лента сообщений, которая держится у нижнего края.
 *
 *   <MessageScroller>
 *     <MessageGroup>{messages.map(...)}</MessageGroup>
 *   </MessageScroller>
 *
 * Проблема, которую решает: при появлении нового сообщения лента не
 * прыгает вниз, если пользователь читает историю выше. Кнопка «вниз»
 * появляется только когда есть что прокручивать — и исчезает, когда
 * пользователь вернулся к последнему сообщению.
 *
 * Почему не ScrollArea: нужна логика «прилипания» к низу и собственная
 * кнопка. Прокрутка слушается через onScroll, поэтому автоскролл срабатывает
 * только когда пользователь уже внизу.
 */
interface MessageScrollerProps extends React.ComponentProps<"div"> {
    autoScroll?: boolean;
    bottomLabel?: string;
}
declare function MessageScroller({ className, children, autoScroll, bottomLabel, ...props }: MessageScrollerProps): React.JSX.Element;
export { MessageScroller };
export type { MessageScrollerProps };
//# sourceMappingURL=message-scroller.d.ts.map