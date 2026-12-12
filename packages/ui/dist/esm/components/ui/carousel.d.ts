import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { Button } from "./button.js";
/**
 * Carousel — прокручиваемая лента слайдов.
 *
 *   <Carousel opts={{ loop: true }} className="w-full">
 *     <CarouselContent>
 *       <CarouselItem className="md:basis-1/2 lg:basis-1/3">…</CarouselItem>
 *     </CarouselContent>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *   </Carousel>
 *
 * На embla-carousel: тач, инерция, перетаскивание и зацикливание без
 * ручной математики. Ширина слайда — basis-* у CarouselItem (1/2, 1/3).
 *
 * Стрелки показывайте, только если свайп не единственный путь: на десктопе
 * мыши нечем свайпать. Кнопки скрываются через canScrollPrev/Next.
 *
 * Для одного большого изображения с подписями берите Carousel; для
 * переключения между двумя-тремя экранами — Tabs.
 */
type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: "horizontal" | "vertical";
    setApi?: (api: CarouselApi) => void;
};
declare function Carousel({ orientation, opts, setApi, plugins, className, children, ...props }: React.ComponentProps<"div"> & CarouselProps): React.JSX.Element;
declare function CarouselContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CarouselItem({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CarouselPrevious({ className, variant, size, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;
declare function CarouselNext({ className, variant, size, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;
export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi };
//# sourceMappingURL=carousel.d.ts.map