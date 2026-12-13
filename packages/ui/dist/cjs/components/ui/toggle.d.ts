import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { type VariantProps } from "class-variance-authority";
/**
 * Toggle — кнопка с двумя состояниями.
 *
 *   <Toggle aria-label="Жирный" pressed={bold} onPressedChange={setBold}><Bold /></Toggle>
 *
 * Отличие от Button: у Toggle есть состояние on/off, которое видно
 * (`data-state="on"`). Отличие от Switch и Checkbox: Toggle — действие в
 * панели инструментов, его результат применяется сразу (форматирование,
 * фильтр), а не откладывается до «Сохранить». Switch/Checkbox — для
 * настроек.
 *
 * Никогда не используйте Toggle для «включить функцию» в форме: состояние
 * потеряется при закрытии. Для настроек — Switch.
 *
 * Включённое состояние — surface-accent, а не второй цвет: в панели
 * инструментов таких кнопок может быть пять, и герой-цвет на всех сразу
 * превращает панель в светофор.
 */
declare const toggleVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function Toggle({ className, variant, size, ...props }: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>): React.JSX.Element;
export { Toggle, toggleVariants };
