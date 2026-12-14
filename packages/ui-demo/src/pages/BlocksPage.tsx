import * as React from "react"

import {
  Badge,
  Button,
  CTA,
  Footer,
  Hero,
  LogoCloud,
  Navbar,
  NavLink,
  PricingCard,
  PricingGrid,
  ProductCard,
  Section,
  SectionHeading,
  Typography,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

/**
 * BlocksPage — раздел «Блоки».
 *
 * Показываем не отдельные блоки, а страницу, собранную из них: только так
 * видно, что ритм держится. По отдельности каждый блок выглядит нормально
 * и с соседом даёт двойной отступ — это как раз то, что проверяем.
 */

const NAV_ITEMS = [
  { label: "Продукт", href: "#/blocks" },
  { label: "Тарифы", href: "#/blocks" },
  { label: "Блог", href: "#/blocks" },
]

function Logo({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className="grid size-6 place-items-center rounded-[var(--radius-micro)] bg-primary text-nano font-bold text-primary-foreground">
        {name.charAt(0)}
      </span>
      <span className="font-heading text-h3 font-bold tracking-tight">{name}</span>
    </span>
  )
}

export default function BlocksPage() {
  return (
    <>
      <PageHeader
        title="Блоки"
        hint="Секции страниц: пропсы вместо разметки, ритм держит Section"
      />

      <Demo
        title="Страница из блоков"
        note="Hero → LogoCloud → PricingGrid → CTA → Footer, собрано целиком"
        className="mb-8"
      >
        <div className="-mx-6 -my-8 overflow-hidden rounded-[var(--radius-item)] border border-border">
          {/* Navbar стоит в потоке и прилипает к верху своей рамки, а не
              вьюпорта: внутри витрины sticky ведёт себя иначе, и это
              честнее показывает, как блок устроен. */}
          <Navbar
            sticky={false}
            left={
              <span className="flex items-center gap-2">
                <span aria-hidden className="grid size-7 place-items-center rounded-[var(--radius-control)] bg-primary text-micro font-bold text-primary-foreground">
                  T
                </span>
                <span className="font-heading text-h3 font-bold tracking-tight">Trikern</span>
              </span>
            }
            center={NAV_ITEMS.map((item, i) => (
              <NavLink key={item.label} href={item.href} current={i === 0}>
                {item.label}
              </NavLink>
            ))}
            right={
              <>
                <Button variant="ghost" size="sm">
                  Войти
                </Button>
                <Button size="sm">Начать</Button>
              </>
            }
            items={NAV_ITEMS}
          />

          <Hero
            eyebrow="Вышла версия 2.0"
            title="Компоненты, которые знают своё состояние"
            description="Библиотека Trikern: токены бренда, стекло, доступность и движение по шкале — без сборки из десятка кусков."
            actions={
              <>
                <Button>Начать бесплатно</Button>
                <Button variant="outline">Документация</Button>
              </>
            }
            note="Без карты. Отмена в один клик."
          />

          <Section spacing="compact" surface="quiet">
            <LogoCloud
              label="Нам доверяют"
              columns={5}
              items={[
                { name: "Плазма", mark: "Плазма" },
                { name: "Вектор", mark: "Вектор" },
                { name: "Орбита", mark: "Орбита" },
                { name: "Контур", mark: "Контур" },
                { name: "Сигнал", mark: "Сигнал" },
              ]}
            />
          </Section>

          <Section
            eyebrow="Тарифы"
            title="Платите за то, чем пользуетесь"
            description="Три тарифа, без скрытых лимитов и доплат за то, что уже входит."
          >
            <PricingGrid columns={3}>
              {[
                {
                  name: "Старт",
                  price: "0 ₽",
                  period: "/мес",
                  description: "Для знакомства и небольших проектов.",
                  features: [
                    { label: "5 компонентов" },
                    { label: "Токены бренда" },
                    { label: "Стекло и движение", included: false },
                  ],
                  action: "Начать",
                },
                {
                  name: "Команда",
                  price: "2 490 ₽",
                  period: "/мес",
                  description: "Для продуктовых команд, которые растут.",
                  badge: "Популярный",
                  featured: true,
                  features: [
                    { label: "Все 60 компонентов" },
                    { label: "Блоки страниц" },
                    { label: "Тема: светлая и тёмная" },
                  ],
                  action: "Попробовать",
                  footnote: "14 дней бесплатно",
                },
                {
                  name: "Бизнес",
                  price: "9 900 ₽",
                  period: "/мес",
                  description: "Для нескольких команд и своих тем.",
                  features: [
                    { label: "Всё из «Команды»" },
                    { label: "Свои темы и токены" },
                    { label: "Поддержка в чате" },
                  ],
                  action: "Связаться",
                },
              ].map((plan) => (
                <PricingCard key={plan.name} {...plan} />
              ))}
            </PricingGrid>
          </Section>

          <Section
            eyebrow="Каталог"
            title="Компоненты"
            description="Каждый с анатомией, состояниями и тестом."
            actions={<Button variant="outline">Смотреть все</Button>}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Button", price: "6 вариантов", description: "Загрузка, успех, причина отключения." },
                { title: "Table", price: "Плотность", description: "Залипающая шапка, табличные цифры." },
                { title: "Dialog", price: "3 размера", description: "Иконка, не закрывается во время запроса." },
              ].map((item) => (
                <ProductCard
                  key={item.title}
                  title={item.title}
                  price={item.price}
                  description={item.description}
                  imageAlt={item.title}
                  href="#/blocks"
                  badge="Готов"
                />
              ))}
            </div>
          </Section>

          <Section spacing="none" container="wide">
            <CTA
              title="Соберите страницу за вечер"
              description="Блоки принимают данные и раскладывают сами — разметку трогать не нужно."
              actions={
                <>
                  <Button variant="secondary">Открыть документацию</Button>
                  <Button variant="ghost" className="text-primary-foreground">
                    Посмотреть демо
                  </Button>
                </>
              }
              note="Без карты. Отмена в один клик."
            />
          </Section>

          <Footer
            brand={
              <>
                <Logo name="Trikern" />
                <Typography variant="muted">
                  Дизайн-система с характером: токены бренда, стекло и движение по шкале.
                </Typography>
              </>
            }
            columns={[
              {
                title: "Продукт",
                links: [
                  { label: "Компоненты", href: "#/blocks" },
                  { label: "Блоки", href: "#/blocks" },
                  { label: "Токены", href: "#/tokens" },
                ],
              },
              {
                title: "Документация",
                links: [
                  { label: "Начало работы", href: "#/blocks" },
                  { label: "Типографика", href: "#/typography" },
                  { label: "Витрина", href: "#/showcase" },
                ],
              },
              {
                title: "Компания",
                links: [
                  { label: "О нас", href: "#/brand" },
                  { label: "GitHub", href: "https://github.com/ilya-lavrov68/Trikern-Components-Library" },
                ],
              },
            ]}
            bottom={
              <>
                <span className="text-micro text-muted-foreground">© 2026 Trikern</span>
                <span className="flex items-center gap-1.5">
                  <Badge variant="secondary">v0.1.0</Badge>
                </span>
              </>
            }
          />
        </div>
      </Demo>

      <Demo title="Section" note="ритм: padding из --space-*, три шага">
        <div className="flex flex-col divide-y divide-border rounded-[var(--radius-item)] border border-border">
          {(["none", "compact", "normal", "spacious"] as const).map((spacing) => (
            <Section key={spacing} spacing={spacing} className="bg-card/40">
              <div className="flex items-center justify-between">
                <SectionHeading size="subsection" title={`spacing="${spacing}"`} />
                <span className="font-mono text-micro text-muted-foreground">
                  {spacing === "none" ? "0" : spacing === "compact" ? "32px" : spacing === "normal" ? "48px" : "64px"}
                </span>
              </div>
            </Section>
          ))}
        </div>
      </Demo>

      <Demo title="ProductCard" note="4:3, вся карточка — одна цель, статус бейджем">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard title="Карточка" price="1 490 ₽" oldPrice="1 990 ₽" description="Скидка и старая цена зачёркнута." imageAlt="Карточка" href="#" badge="Хит" />
          <ProductCard title="Нет в наличии" price="990 ₽" description="Приглушена, нажатие не срабатывает." imageAlt="Нет в наличии" soldOut badge="Нет в наличии" />
          <ProductCard title="Без картинки" price="2 400 ₽" description="Плейсхолдер держит сетку." imageAlt="Без картинки" href="#" />
          <ProductCard title="Кнопка" price="750 ₽" description="onSelect вместо ссылки." imageAlt="Кнопка" onSelect={() => {}} badge="Новый" />
        </div>
      </Demo>
    </>
  )
}
