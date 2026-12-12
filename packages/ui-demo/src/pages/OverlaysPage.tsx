import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Field,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Textarea,
  toast,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

export default function OverlaysPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        title="Оверлеи"
        hint="Radix: фокус-трап, Escape, порталы. Рендерятся только на клиенте"
      />

      <Demo
        title="Dialog"
        note="модальное окно"
        code={`<Dialog>\n  <DialogTrigger asChild><Button>Открыть</Button></DialogTrigger>\n  <DialogContent>…</DialogContent>\n</Dialog>`}
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Открыть диалог</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Удалить проект?</DialogTitle>
              <DialogDescription>
                Действие необратимо. Файлы останутся в архиве 30 дней, потом удалятся.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Отмена</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Удалить</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>

      <Demo
        title="Sheet"
        note="4 стороны × 4 размера"
        code={`<SheetContent side="right" size="default">…</SheetContent>`}
      >
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2">
            {(["right", "left", "top", "bottom"] as const).map((side) => (
              <Sheet key={side}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    side={side}
                  </Button>
                </SheetTrigger>
                <SheetContent side={side}>
                  <SheetHeader>
                    <SheetTitle>Панель · {side}</SheetTitle>
                    <SheetDescription>Форма внутри боковой панели.</SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-4">
                    <Field label="Имя">
                      <Input placeholder="Новый проект" />
                    </Field>
                    <Field label="Описание">
                      <Textarea rows={3} placeholder="Коротко о задаче" />
                    </Field>
                  </div>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button variant="ghost">Отмена</Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button>Сохранить</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(["compact", "default", "wide", "fullscreen"] as const).map((size) => (
              <Sheet key={size}>
                <SheetTrigger asChild>
                  <Button variant="secondary" size="sm">
                    size={size}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" size={size}>
                  <SheetHeader>
                    <SheetTitle>Размер · {size}</SheetTitle>
                    <SheetDescription>От compact до fullscreen.</SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            ))}
          </div>
        </div>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo
          title="DropdownMenu"
          note="открывается по pointerdown"
          code={`<DropdownMenuTrigger asChild><Button>Меню</Button></DropdownMenuTrigger>`}
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Открыть меню</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Действия</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Открыть <DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                Дублировать <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>Экспорт</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>Показывать сетку</DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Удалить</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Demo>

        <Demo title="Popover" note="немодальная панель" code={`<Popover><PopoverTrigger asChild>…</PopoverTrigger><PopoverContent>…`}>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Быстрая заметка</Button>
            </PopoverTrigger>
            <PopoverContent align="start">
              <div className="grid gap-3">
                <div className="text-sm font-medium">Заметка к релизу</div>
                <Textarea rows={3} placeholder="Что изменилось…" />
                <Button size="sm" onClick={() => toast.success("Заметка сохранена")}>
                  Сохранить
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </Demo>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="Tooltip" note="по наведению и фокусу" code={`<TooltipProvider><Tooltip><TooltipTrigger asChild>…`}>
          <TooltipProvider>
            <div className="flex flex-wrap gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Наведи</Button>
                </TooltipTrigger>
                <TooltipContent>Подсказка появится здесь</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Справка">
                    ?
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Справка по компоненту</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </Demo>

        <Demo title="Toast" note="sonner · только на клиенте" code={`toast.success("Сохранено", { description: "…" })`}>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => toast("Обычное уведомление")}>
              toast()
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.success("Сохранено", { description: "Изменения применены" })}>
              success
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.error("Ошибка", { description: "Проверьте соединение" })}>
              error
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.warning("Внимание")}>
              warning
            </Button>
          </div>
        </Demo>
      </div>

      <Demo title="Select внутри оверлея" note="композиция: портал внутри портала" code="Dialog + Select">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Диалог с формой</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Новый участник</DialogTitle>
              <DialogDescription>Приглашение по почте с ролью.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <Field label="Почта" required>
                <Input type="email" placeholder="name@company.com" />
              </Field>
              <div className="grid gap-1.5">
                <span className="text-sm font-medium">Роль</span>
                <Select defaultValue="viewer">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="viewer">Наблюдатель</SelectItem>
                    <SelectItem value="editor">Редактор</SelectItem>
                    <SelectItem value="admin">Администратор</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Отмена</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button onClick={() => toast.success("Приглашение отправлено")}>Пригласить</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>
    </div>
  )
}
