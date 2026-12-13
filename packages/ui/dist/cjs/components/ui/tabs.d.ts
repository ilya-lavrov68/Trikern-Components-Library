import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
/**
 * Tabs — переключатель разделов на Radix (roving tabindex, стрелки ←/→).
 *
 * Активный триггер получает герой-цвет. Переход цвета — fast: вкладка
 * должна отвечать на клик раньше, чем пользователь дочитает её название.
 * Стрелки и Home/End работают по умолчанию, фокус виден с клавиатуры.
 */
declare const Tabs: React.ForwardRefExoticComponent<TabsPrimitive.TabsProps & React.RefAttributes<HTMLDivElement>>;
declare function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>): React.JSX.Element;
declare function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>): React.JSX.Element;
declare function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>): React.JSX.Element;
export { Tabs, TabsContent, TabsList, TabsTrigger };
