import * as React from "react";
/**
 * SectionHeading — заголовок секции отдельным блоком.
 *
 * ── Зачем, если то же умеет Section ─────────────────────────────────────
 *
 * Section держит ритм страницы и шапку в ней. Но блоки собирают и внутри
 * готовых страниц: галерея, каталог, дашборд — там нужен заголовок без
 * секции. Копировать разметку заголовка по десяти местам значит получить
 * десять разных кеглей и десять разных отступов.
 *
 * ── Одна мысль ───────────────────────────────────────────────────────────
 *
 * Заголовок и вводный абзац — вместе или никак. Заголовок без подписи
 * читается как ярлык, подпись без заголовка — как случайный текст. Так что
 * `description` необязателен, но если он есть, отступ между ним и
 * заголовком задан здесь, а не на каждом месте вызова.
 */
interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    eyebrow?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Кнопки или ссылка справа. */
    actions?: React.ReactNode;
    align?: "start" | "center";
    /** Размер заголовка: секция страницы или подраздела внутри карточки. */
    size?: "section" | "subsection";
}
declare const SectionHeading: React.ForwardRefExoticComponent<SectionHeadingProps & React.RefAttributes<HTMLDivElement>>;
export { SectionHeading };
export type { SectionHeadingProps };
