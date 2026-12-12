import * as React from "react";
import { Button } from "./button.js";
/**
 * Sidebar — боковая навигация приложения.
 *
 *   <SidebarProvider>
 *     <Sidebar>
 *       <SidebarHeader>…</SidebarHeader>
 *       <SidebarContent>
 *         <SidebarGroup>
 *           <SidebarGroupLabel>Проекты</SidebarGroupLabel>
 *           <SidebarMenu>
 *             <SidebarMenuItem><SidebarMenuButton isActive>Обзор</SidebarMenuButton></SidebarMenuItem>
 *           </SidebarMenu>
 *         </SidebarGroup>
 *       </SidebarContent>
 *     </Sidebar>
 *     <main><SidebarTrigger /><PageContent /></main>
 *   </SidebarProvider>
 *
 * Сворачивается в иконки на средних экранах и уезжает за край на мобильном
 * (состояние — в SidebarProvider, доступно через useSidebar).
 *
 * Главное: в свёрнутом виде подписи остаются для скринридера (sr-only) и
 * появляются как Tooltip — иначе иконка без текста нечитаема.
 *
 * Для сайта-визитки с тремя разделами Sidebar не нужен: навигация в шапке
 * проще и не отнимает 250 px.
 */
type SidebarContextValue = {
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    isMobile: boolean;
    toggle: () => void;
};
declare const SidebarContext: React.Context<SidebarContextValue | null>;
declare function useSidebar(): SidebarContextValue;
declare function SidebarProvider({ defaultOpen, className, children, ...props }: React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
}): React.JSX.Element;
declare function Sidebar({ className, children, ...props }: React.ComponentProps<"aside">): React.JSX.Element;
declare function SidebarTrigger({ className, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;
declare function SidebarInset({ className, ...props }: React.ComponentProps<"main">): React.JSX.Element;
declare function SidebarHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function SidebarMenuButton({ className, isActive, asChild, ...props }: React.ComponentProps<"button"> & {
    isActive?: boolean;
    asChild?: boolean;
}): React.JSX.Element;
declare function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function SidebarSeparator({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarSeparator, SidebarTrigger, useSidebar, };
//# sourceMappingURL=sidebar.d.ts.map