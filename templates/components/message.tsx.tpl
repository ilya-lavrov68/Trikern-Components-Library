import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bubble, BubbleContent, BubbleMeta } from "@/components/ui/bubble"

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
function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "flex w-full gap-2.5",
        align === "end" && "flex-row-reverse",
        className,
      )}
      {...props}
    />
  )
}

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-group" className={cn("flex flex-col gap-4 py-2", className)} {...props} />
}

function MessageAvatar({
  src,
  fallback,
  className,
}: {
  src?: string
  fallback?: string
  className?: string
}) {
  return (
    <Avatar className={cn("mt-0.5 size-8 shrink-0", className)}>
      {src && <AvatarImage src={src} alt="" />}
      <AvatarFallback className="text-xs">{fallback ?? "?"}</AvatarFallback>
    </Avatar>
  )
}

function MessageBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-body" className={cn("flex min-w-0 flex-col gap-1", className)} {...props} />
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-header" className={cn("flex items-center gap-2 px-1", className)} {...props} />
}

function MessageAuthor({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="message-author" className={cn("text-xs font-medium", className)} {...props} />
}

function MessageTime({ className, ...props }: React.ComponentProps<"time">) {
  return <time data-slot="message-time" className={cn("text-[0.6875rem] text-muted-foreground", className)} {...props} />
}

export { Message, MessageGroup, MessageAvatar, MessageBody, MessageHeader, MessageAuthor, MessageTime, Bubble, BubbleContent, BubbleMeta }
