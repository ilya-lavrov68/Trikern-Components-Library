import * as React from "react";
import { Bubble, BubbleContent, BubbleMeta } from "./bubble.js";
/**
 * Message — реплика с автором: аватар, имя, время и содержимое.
 *
 *   <Message align="start">
 *     <MessageAvatar src="/ivan.png" fallback="ИП" />
 *     <MessageBody>
 *       <MessageHeader><MessageAuthor>Иван</MessageAuthor><MessageTime>12:40</MessageTime></MessageHeader>
 *       <Bubble><BubbleContent>Привет!</BubbleContent></Bubble>
 *     </MessageBody>
 *   </Message>
 *
 * Отличие от Bubble: Bubble отвечает за форму реплики, Message добавляет
 * автора и время. Если реплики идут подряд от одного человека, аватар и имя
 * показывайте только у первой — иначе лента превращается в полосатый шум.
 *
 * Для группы сообщений используйте MessageGroup — он держит отступы.
 */
declare function Message({ className, align, ...props }: React.ComponentProps<"div"> & {
    align?: "start" | "end";
}): React.JSX.Element;
declare function MessageGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function MessageAvatar({ src, fallback, className, }: {
    src?: string;
    fallback?: string;
    className?: string;
}): React.JSX.Element;
declare function MessageBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function MessageHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function MessageAuthor({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function MessageTime({ className, ...props }: React.ComponentProps<"time">): React.JSX.Element;
export { Message, MessageGroup, MessageAvatar, MessageBody, MessageHeader, MessageAuthor, MessageTime, Bubble, BubbleContent, BubbleMeta };
//# sourceMappingURL=message.d.ts.map