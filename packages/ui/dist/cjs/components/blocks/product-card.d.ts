import * as React from "react";
/**
 * ProductCard — товар или объект в каталоге.
 *
 * ── Отличие от Card ──────────────────────────────────────────────────────
 *
 * Card — поверхность для произвольного контента. ProductCard — карточка,
 * у которой всё содержимое предсказуемо: картинка, название, цена, статус.
 * Поэтому она берёт на себя то, что иначе повторяют в каждом каталоге:
 *
 *   картинка       фиксированное соотношение сторон (4:3): сетка не
 *                  прыгает, пока грузятся изображения разной высоты
 *   цена           крупно, старая цена — зачёркнута и приглушена
 *   статус         «Нет в наличии» / «Хит» — бейджем, а не цветом текста
 *   вся карточка   одна ссылка: клик по любому месту ведёт на товар,
 *                  а вложенные ссылки внутри не нужны
 *
 * ── Доступность ──────────────────────────────────────────────────────────
 *
 * Когда вся карточка — ссылка, имя у неё должно быть осмысленным. Поэтому
 * ссылка получает aria-label из названия, а не становится «ссылкой без
 * текста», которую скринридер читает как URL.
 */
interface ProductCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick" | "title"> {
    title: React.ReactNode;
    price: React.ReactNode;
    /** Старая цена: показывается зачёркнутой. */
    oldPrice?: React.ReactNode;
    image?: string;
    imageAlt?: string;
    /** Короткое описание под названием. */
    description?: React.ReactNode;
    /** Ссылка на товар. Вся карточка кликабельна. */
    href?: string;
    onSelect?: () => void;
    /** Статус: «Хит», «Нет в наличии». */
    badge?: React.ReactNode;
    /** Товар недоступен: карточка приглушена, нажатие не срабатывает. */
    soldOut?: boolean;
}
declare const ProductCard: React.ForwardRefExoticComponent<ProductCardProps & React.RefAttributes<HTMLDivElement>>;
export { ProductCard };
export type { ProductCardProps };
