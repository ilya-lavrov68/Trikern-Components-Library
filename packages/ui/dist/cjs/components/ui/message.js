"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BubbleMeta = exports.BubbleContent = exports.Bubble = void 0;
exports.Message = Message;
exports.MessageGroup = MessageGroup;
exports.MessageAvatar = MessageAvatar;
exports.MessageBody = MessageBody;
exports.MessageHeader = MessageHeader;
exports.MessageAuthor = MessageAuthor;
exports.MessageTime = MessageTime;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("../../lib/utils.js");
const avatar_1 = require("./avatar.js");
const bubble_1 = require("./bubble.js");
Object.defineProperty(exports, "Bubble", { enumerable: true, get: function () { return bubble_1.Bubble; } });
Object.defineProperty(exports, "BubbleContent", { enumerable: true, get: function () { return bubble_1.BubbleContent; } });
Object.defineProperty(exports, "BubbleMeta", { enumerable: true, get: function () { return bubble_1.BubbleMeta; } });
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
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "message", "data-align": align, className: (0, utils_1.cn)("flex w-full gap-2.5", align === "end" && "flex-row-reverse", className), ...props }));
}
function MessageGroup({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "message-group", className: (0, utils_1.cn)("flex flex-col gap-4 py-2", className), ...props });
}
function MessageAvatar({ src, fallback, className, }) {
    return ((0, jsx_runtime_1.jsxs)(avatar_1.Avatar, { className: (0, utils_1.cn)("mt-0.5 size-8 shrink-0", className), children: [src && (0, jsx_runtime_1.jsx)(avatar_1.AvatarImage, { src: src, alt: "" }), (0, jsx_runtime_1.jsx)(avatar_1.AvatarFallback, { className: "text-xs", children: fallback ?? "?" })] }));
}
function MessageBody({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "message-body", className: (0, utils_1.cn)("flex min-w-0 flex-col gap-1", className), ...props });
}
function MessageHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "message-header", className: (0, utils_1.cn)("flex items-center gap-2 px-1", className), ...props });
}
function MessageAuthor({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("span", { "data-slot": "message-author", className: (0, utils_1.cn)("text-xs font-medium", className), ...props });
}
function MessageTime({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("time", { "data-slot": "message-time", className: (0, utils_1.cn)("text-[0.6875rem] text-muted-foreground", className), ...props });
}
//# sourceMappingURL=message.js.map