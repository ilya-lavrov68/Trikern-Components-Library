import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
/**
 * tailwind-merge знает дефолтную шкалу Tailwind (text-sm, text-lg…), но не
 * нашу. Без этого расширения он считает `text-micro` цветом текста и
 * выкидывает его при конфликте с `text-[oklch(...)]`: бейдж молча терял
 * кегль и рендерился 16px вместо 12px, а шрифт подхватывался системный.
 *
 * Ошибка тихая — в коде класс есть, в DOM его нет. Поэтому шкала должна
 * быть объявлена здесь целиком, рядом с токенами в styles.css.
 */
export const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            "font-size": [
                {
                    text: ["nano", "micro", "small", "base", "lead", "h3", "h2", "h1", "display"],
                },
            ],
            // Ролевые радиусы: без этого rounded-[var(--radius-button)] и
            // rounded-[var(--radius-control)] считались разными группами
            // и не вытесняли друг друга, как должны.
            rounded: [
                {
                    rounded: ["micro", "control", "item", "panel", "pill"],
                },
            ],
        },
    },
});
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}