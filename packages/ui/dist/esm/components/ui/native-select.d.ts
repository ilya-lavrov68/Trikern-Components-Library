import * as React from "react";
/**
 * NativeSelect — системный <select> в стилях библиотеки.
 *
 *   <NativeSelect defaultValue="ru">
 *     <option value="ru">Русский</option>
 *     <option value="en">English</option>
 *   </NativeSelect>
 *
 * Зачем, если есть Select: нативный select на мобильном открывает системный
 * барабан — привычный жест, крупные зоны нажатия, работает без Radix и без
 * JS. Для выбора из 3–10 вариантов это часто лучше кастомного списка.
 * Select берите, когда нужны иконки, группы, поиск или мультивыбор.
 */
declare function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">): React.JSX.Element;
export { NativeSelect };
//# sourceMappingURL=native-select.d.ts.map