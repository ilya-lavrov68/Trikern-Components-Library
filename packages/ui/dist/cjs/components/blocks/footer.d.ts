import * as React from "react";
/**
 * Footer — подвал страницы.
 *
 * ── Что здесь решено, а не скопировано ───────────────────────────────────
 *
 * Колонки — данные, а не разметка. Проп `columns` — массив групп со своими
 * ссылками; чтобы добавить раздел, дописывают объект, а не блок JSX с
 * классами сетки. Сетка раскладывается сама и не разъезжается, когда
 * колонок стало на одну больше.
 *
 * Низ подвала (copyright, правовые ссылки, соцсети) отделён линией и
 * приглушён: это уже не навигация, а реквизиты. Разница в цвете делает
 * работу дешёвой — eye не ищет ссылку там, где её нет.
 */
interface FooterColumn {
    title: string;
    links: Array<{
        label: string;
        href: string;
    }>;
}
interface FooterProps extends React.HTMLAttributes<HTMLElement> {
    /** Логотип и описание слева. */
    brand?: React.ReactNode;
    /** Группы ссылок. */
    columns?: FooterColumn[];
    /** Низ: копирайт, правовые ссылки, соцсети. */
    bottom?: React.ReactNode;
    /** Верхняя граница. Выключить, если подвал стоит на отличающемся фоне. */
    divider?: boolean;
}
declare const Footer: React.ForwardRefExoticComponent<FooterProps & React.RefAttributes<HTMLElement>>;
export { Footer };
export type { FooterProps, FooterColumn };
