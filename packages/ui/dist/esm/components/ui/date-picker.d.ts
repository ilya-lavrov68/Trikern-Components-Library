import * as React from "react";
/**
 * DatePicker — выбор одной даты в поле с календарём.
 *
 *   <DatePicker value={date} onChange={setDate} placeholder="Дата публикации" />
 *
 * Поле показывает выбранную дату коротко (12 дек 2025), календарь — при
 * клике. Так пользователь видит контекст и не листает месяцы на форме.
 *
 * Для интервала используйте DateRangePicker: две даты в одном календаре
 * (mode="range") показывают границы наглядно.
 *
 * Формат вывода — date-fns с локалью ru. Если дата идёт в API, отправляйте
 * ISO (YYYY-MM-DD), а не локализованную строку.
 */
interface DatePickerProps {
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    fromDate?: Date;
    toDate?: Date;
}
declare function DatePicker({ value, onChange, placeholder, className, disabled, fromDate, toDate, }: DatePickerProps): React.JSX.Element;
/** DateRangePicker — интервал «с … по …» в одном календаре. */
interface DateRangePickerProps {
    value?: {
        from: Date | undefined;
        to?: Date | undefined;
    };
    onChange?: (range: {
        from: Date | undefined;
        to?: Date | undefined;
    } | undefined) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}
declare function DateRangePicker({ value, onChange, placeholder, className, disabled, }: DateRangePickerProps): React.JSX.Element;
export { DatePicker, DateRangePicker };
export type { DatePickerProps, DateRangePickerProps };
//# sourceMappingURL=date-picker.d.ts.map