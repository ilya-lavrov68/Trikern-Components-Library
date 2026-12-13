import { type ClassValue } from "clsx";
/**
 * tailwind-merge знает дефолтную шкалу Tailwind (text-sm, text-lg…), но не
 * нашу. Без этого расширения он считает `text-micro` цветом текста и
 * выкидывает его при конфликте с `text-[oklch(...)]`: бейдж молча терял
 * кегль и рендерился 16px вместо 12px, а шрифт подхватывался системный.
 *
 * Ошибка тихая — в коде класс есть, в DOM его нет. Поэтому шкала должна
 * быть объявлена здесь целиком, рядом с токенами в styles.css.
 */
export declare const twMerge: (...classLists: import("tailwind-merge").ClassNameValue[]) => string;
export declare function cn(...inputs: ClassValue[]): string;
