import * as React from "react";
/**
 * Combobox — поле выбора с поиском.
 *
 *   <Combobox
 *     options={[{ value: "ru", label: "Россия" }, …]}
 *     value={country}
 *     onChange={setCountry}
 *     placeholder="Выберите страну"
 *   />
 *
 * Отличие от Select: вариантов десятки и сотни — в длинном списке без
 * поиска не найти. Отличие от Command: у Combobox есть выбранное значение
 * и поле, которое его показывает.
 *
 * Составной из Popover + Command — так пользователь может набрать «гер» и
 * получить Германию. Выбранный вариант помечается галочкой и
 * aria-selected.
 */
type ComboboxOption = {
    value: string;
    label: string;
    disabled?: boolean;
};
interface ComboboxProps {
    options: ComboboxOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    emptyText?: string;
    searchPlaceholder?: string;
    className?: string;
    disabled?: boolean;
}
declare function Combobox({ options, value, onChange, placeholder, emptyText, searchPlaceholder, className, disabled, }: ComboboxProps): React.JSX.Element;
export { Combobox };
export type { ComboboxOption, ComboboxProps };
//# sourceMappingURL=combobox.d.ts.map