import * as React from "react";
/**
 * Kbd — обозначение клавиши или сочетания.
 *
 *   <Kbd>⌘</Kbd> <Kbd>K</Kbd>
 *
 * Нужен в подсказках, командной палитре и документации: пользователь видит,
 * какую клавишу нажать, в том же виде, что в системе. Начертание —
 * mono, чтобы буквы не «прыгали» между раскладками.
 */
declare function Kbd({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;
/** KbdGroup — несколько клавиш подряд, например ⌘ + K. */
declare function KbdGroup({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Kbd, KbdGroup };
//# sourceMappingURL=kbd.d.ts.map