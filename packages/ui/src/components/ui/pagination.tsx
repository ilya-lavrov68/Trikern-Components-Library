import * as React from "react"
import { AltArrowLeftIcon, AltArrowRightIcon, MenuDotsIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Button, buttonVariants } from "./button"

/**
 * Pagination — переход между страницами списка.
 *
 *   <Pagination>
 *     <PaginationContent>
 *       <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
 *       <PaginationItem><PaginationLink href="?page=1">1</PaginationLink></PaginationItem>
 *       <PaginationItem><PaginationEllipsis /></PaginationItem>
 *       <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
 *     </PaginationContent>
 *   </Pagination>
 *
 * Это <nav> со ссылками, а не кнопки: страницы имеют URL, их можно открыть
 * в новой вкладке и переслать. Кнопки-«переключатели» ломают это и мешают
 * поисковику обойти список.
 *
 * Текущая страница помечается aria-current="page" — визуально и для
 * скринридера. Если страниц сотни, показывайте 5 вокруг текущей и
 * многоточие; для ленты лучше кнопка «Загрузить ещё» — не теряет контекст.
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="Пагинация"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex max-w-full flex-row flex-wrap items-center justify-center gap-1", className)} {...props} />
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({ className, isActive, size = "md", ...props }: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        // Ссылка страницы — это кнопка: движение приходит из buttonVariants
        // (duration-[var(--motion-fast)]), отдельной шкалы не заводим.
        buttonVariants({ variant: isActive ? "default" : "ghost", size: size === "icon" ? "icon" : "md" }),
        className,
      )}
      {...props}
    />
  )
}

function PaginationPrevious({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink aria-label="Предыдущая страница" className={cn("gap-1 px-2.5 sm:pl-2.5", className)} {...props}>
      <AltArrowLeftIcon className="size-4" />
      <span className="hidden sm:block">Назад</span>
    </PaginationLink>
  )
}

function PaginationNext({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink aria-label="Следующая страница" className={cn("gap-1 px-2.5 sm:pr-2.5", className)} {...props}>
      <span className="hidden sm:block">Вперёд</span>
      <AltArrowRightIcon className="size-4" />
    </PaginationLink>
  )
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MenuDotsIcon className="size-4" />
      <span className="sr-only">Ещё страницы</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
