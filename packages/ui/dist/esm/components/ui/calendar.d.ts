import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ru } from "react-day-picker/locale";
/**
 * Calendar — календарь на react-day-picker.
 *
 *   <Calendar mode="single" selected={date} onSelect={setDate} locale={ru} />
 *   <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
 *
 * Режимы: single (дата), multiple (несколько), range (интервал —
 * бронирование, отчёты). Навигация с клавиатуры: стрелки, PageUp/Down по
 * месяцам, Home/End по краям недели — её делает react-day-picker.
 *
 * Локаль 'ru' подключается из react-day-picker/locale — иначе месяцы и дни
 * будут английскими. Первый день недели в локали уже задан (понедельник).
 *
 * Праздники, выходные и недоступные даты — через modifiers + disabled,
 * а не через CSS: скринридер должен знать, что дата недоступна.
 */
declare function Calendar({ className, classNames, showOutsideDays, ...props }: React.ComponentProps<typeof DayPicker>): React.JSX.Element;
export { Calendar, ru };
//# sourceMappingURL=calendar.d.ts.map