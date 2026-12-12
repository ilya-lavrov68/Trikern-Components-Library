import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * ButtonGroup — несколько кнопок как один блок.
 *
 *   <ButtonGroup>
 *     <Button variant="outline">День</Button>
 *     <Button variant="outline">Неделя</Button>
 *     <Button variant="outline">Месяц</Button>
 *   </ButtonGroup>
 *
 * Склеивает радиусы у соседей и делит границу, чтобы не было двойных
 * линий. Два применения: переключатель режимов (лучше ToggleGroup — он
 * помнит выбранное) и связанные действия («Сохранить» + «Сохранить и
 * закрыть»).
 *
 * Не подходит для главного и второстепенного действия рядом: между ними
 * нужен визуальный разрыв, иначе пользователь нажмёт не то.
 */
declare const buttonGroupVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function ButtonGroup({ className, orientation, ...props }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>): React.JSX.Element;
/** ButtonGroupSeparator — вертикальная черта между группами действий. */
declare function ButtonGroupSeparator({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { ButtonGroup, ButtonGroupSeparator };
//# sourceMappingURL=button-group.d.ts.map