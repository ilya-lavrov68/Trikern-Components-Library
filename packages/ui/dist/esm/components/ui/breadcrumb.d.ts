import * as React from "react";
/**
 * Breadcrumb — путь до текущей страницы.
 *
 *   <Breadcrumb>
 *     <BreadcrumbList>
 *       <BreadcrumbItem><BreadcrumbLink href="/">Главная</BreadcrumbLink></BreadcrumbItem>
 *       <BreadcrumbSeparator />
 *       <BreadcrumbItem><BreadcrumbPage>Настройки</BreadcrumbPage></BreadcrumbItem>
 *     </BreadcrumbList>
 *   </Breadcrumb>
 *
 * Последний элемент — BreadcrumbPage — помечается aria-current="page" и не
 * становится ссылкой: кликать по текущей странице незачем.
 * На узком экране средние элементы схлопываются в BreadcrumbEllipsis.
 * Разделитель заменяется через prop separator у Breadcrumb.
 * Для SEO разметку дополняют Schema.org BreadcrumbList — визуально ничего
 * не меняется, поисковик видит иерархию.
 */
declare function Breadcrumb({ ...props }: React.ComponentProps<"nav">): React.JSX.Element;
declare function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
declare function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function BreadcrumbLink({ className, asChild, ...props }: React.ComponentProps<"a"> & {
    asChild?: boolean;
}): React.JSX.Element;
declare function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, };
//# sourceMappingURL=breadcrumb.d.ts.map