import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../../lib/utils.js";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar.js";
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
function Message({ className, align = "start", ...props }) {
    return (_jsx("div", { "data-slot": "message", "data-align": align, className: cn("flex w-full gap-2.5", align === "end" && "flex-row-reverse", className), ...props }));
}
function MessageGroup({ className, ...props }) {
    return _jsx("div", { "data-slot": "message-group", className: cn("flex flex-col gap-4 py-2", className), ...props });
}
function MessageAvatar({ src, fallback, className, }) {
    return (_jsxs(Avatar, { className: cn("mt-0.5 size-8 shrink-0", className), children: [src && _jsx(AvatarImage, { src: src, alt: "" }), _jsx(AvatarFallback, { className: "text-xs", children: fallback ?? "?" })] }));
}
function MessageBody({ className, ...props }) {
    return _jsx("div", { "data-slot": "message-body", className: cn("flex min-w-0 flex-col gap-1", className), ...props });
}
function MessageHeader({ className, ...props }) {
    return _jsx("div", { "data-slot": "message-header", className: cn("flex items-center gap-2 px-1", className), ...props });
}
function MessageAuthor({ className, ...props }) {
    return _jsx("span", { "data-slot": "message-author", className: cn("text-xs font-medium", className), ...props });
}
function MessageTime({ className, ...props }) {
    return _jsx("time", { "data-slot": "message-time", className: cn("text-[0.6875rem] text-muted-foreground", className), ...props });
}
export { Message, MessageGroup, MessageAvatar, MessageBody, MessageHeader, MessageAuthor, MessageTime, Bubble, BubbleContent, BubbleMeta };
//# sourceMappingURL=message.js.map