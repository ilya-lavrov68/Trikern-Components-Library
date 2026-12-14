import { ArrowLeftIcon } from "@solar-icons/react/linear"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Kbd,
  KbdGroup,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Separator,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

export default function NavigationPage() {
  return (
    <div className="grid gap-8">
      <PageHeader
        title="Навигация"
        hint="Breadcrumb, Pagination, NavigationMenu, Kbd — как пользователь понимает, где он и куда идти"
      />

      <Demo
        title="Breadcrumb"
        note="путь до страницы"
        code={`<BreadcrumbList>
  <BreadcrumbItem><BreadcrumbLink href="#">Главная</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbPage>Настройки</BreadcrumbPage></BreadcrumbItem>
</BreadcrumbList>`}
      >
        <div className="grid gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#/home">Главная</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#/navigation">Библиотека</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Навигация</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#/home">Главная</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Длинный путь со схлопыванием</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </Demo>

      <Demo
        title="Pagination"
        note="это ссылки, не кнопки"
        code={`<PaginationLink href="?page=2" aria-current="page">2</PaginationLink>`}
      >
        <div className="grid gap-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#/navigation" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#/navigation">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#/navigation" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#/navigation">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#/navigation">12</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#/navigation" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
          <p className="text-micro text-muted-foreground">
            Страницы — ссылки, поэтому открываются в новой вкладке и имеют URL. Текущая помечена{" "}
            <code className="font-mono">aria-current="page"</code>.
          </p>
        </div>
      </Demo>

      <Demo
        title="NavigationMenu"
        note="меню сайта с выпадающими разделами"
        code={`<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Продукт</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/features">Возможности</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`}
      >
        <NavigationMenu className="max-w-full justify-start">
          <NavigationMenuList className="w-full justify-start">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Продукт</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-64 gap-1 p-1">
                  <NavigationMenuLink href="#/navigation" className="hover:bg-muted">
                    <span className="font-medium">Возможности</span>
                    <span className="text-muted-foreground">Что умеет библиотека</span>
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#/tokens" className="hover:bg-muted">
                    <span className="font-medium">Токены</span>
                    <span className="text-muted-foreground">Цвет, радиус, типографика</span>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Документация</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-56 gap-1 p-1">
                  <NavigationMenuLink href="#/home" className="hover:bg-muted">
                    Установка
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#/brand" className="hover:bg-muted">
                    Бренд
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink className="h-9 px-3 leading-9 hover:bg-muted" href="#/home">
                Блог
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Demo>

      <Demo
        title="Kbd"
        note="обозначение клавиш"
        code={`<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>`}
      >
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-4 text-base">
            <span className="flex items-center gap-1.5">
              Открыть палитру <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
            </span>
            <Separator orientation="vertical" className="h-5" />
            <span className="flex items-center gap-1.5">
              Сохранить <KbdGroup><Kbd>Ctrl</Kbd><Kbd>S</Kbd></KbdGroup>
            </span>
            <Separator orientation="vertical" className="h-5" />
            <span className="flex items-center gap-1.5">
              Esc <Kbd>Esc</Kbd>
            </span>
          </div>
          <p className="text-micro text-muted-foreground">
            Начертание mono — чтобы буквы не «прыгали» между раскладками и не читались как часть фразы.
          </p>
        </div>
      </Demo>

      <Demo
        title="Button + Breadcrumb"
        note="в реальной шапке"
        code={`// шапка страницы: назад + путь + действие`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-item)] border border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => history.back()}>
              <ArrowLeftIcon aria-hidden />
              Назад
            </Button>
            <Separator orientation="vertical" className="h-5" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#/home">Главная</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Проект «Север»</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <Button size="sm">Сохранить</Button>
        </div>
      </Demo>
    </div>
  )
}
