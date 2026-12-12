import * as React from "react";
import { Button } from "./button.js";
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
declare function Pagination({ className, ...props }: React.ComponentProps<"nav">): React.JSX.Element;
declare function PaginationContent({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare function PaginationItem({ ...props }: React.ComponentProps<"li">): React.JSX.Element;
type PaginationLinkProps = {
    isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, "size"> & React.ComponentProps<"a">;
declare function PaginationLink({ className, isActive, size, ...props }: PaginationLinkProps): React.JSX.Element;
declare function PaginationPrevious({ className, ...props }: React.ComponentProps<typeof PaginationLink>): React.JSX.Element;
declare function PaginationNext({ className, ...props }: React.ComponentProps<typeof PaginationLink>): React.JSX.Element;
declare function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, };
//# sourceMappingURL=pagination.d.ts.map