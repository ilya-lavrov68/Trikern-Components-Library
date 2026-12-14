import * as React from "react";
/**
 * PricingCard — тариф.
 *
 * ── Где здесь чаще всего ошибаются ───────────────────────────────────────
 *
 * Выделенный тариф делают крупнее соседей, и ряд «прыгает»: карточки
 * разной высоты, кнопки на разной линии, взгляд спотыкается. Здесь высота
 * задаётся общим гридом (h-full), а выделение — цветом кромки и бейджем.
 * Признак рекомендации читается, геометрия не ломается.
 *
 * Цена — одна цифра крупно и период мелко рядом. «От 990 ₽/мес» уезжает
 * в `priceNote`: это уже про условия, а не про цену, и мешает сравнить
 * тарифы по главному числу.
 */
interface PricingFeature {
    label: React.ReactNode;
    /** Нет в тарифе: строка остаётся, но приглушена и с minus. */
    included?: boolean;
}
interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
    name: string;
    /** Главная цифра. Строкой, а не числом: «Бесплатно» — тоже цена. */
    price: React.ReactNode;
    /** Период или ритм оплаты: /мес, в год. */
    period?: string;
    description?: React.ReactNode;
    features?: PricingFeature[];
    /** Текст кнопки. */
    action?: string;
    onAction?: () => void;
    /** Тариф рекомендован: акцентная кромка, бейдж, primary-кнопка. */
    featured?: boolean;
    /** Подпись над названием: «Популярный», «Для команд». */
    badge?: React.ReactNode;
    /** Мелкий текст под ценой: «при оплате за год». */
    priceNote?: React.ReactNode;
    /** Блок под кнопкой: гарантия, лимит, оговорка. */
    footnote?: React.ReactNode;
}
declare const PricingCard: React.ForwardRefExoticComponent<PricingCardProps & React.RefAttributes<HTMLDivElement>>;
/**
 * PricingGrid — ряд тарифов.
 *
 * Отдельный компонент, а не «просто оберните в grid»: именно он держит
 * равную высоту (items-stretch) и одинаковые промежутки. Собранный на
 * месте грид рано или поздно получит items-center, и карточки разъедутся.
 */
interface PricingGridProps extends React.HTMLAttributes<HTMLDivElement> {
    columns?: 2 | 3 | 4;
}
declare function PricingGrid({ className, columns, ...props }: PricingGridProps): React.JSX.Element;
export { PricingCard, PricingGrid };
export type { PricingCardProps, PricingGridProps, PricingFeature };
