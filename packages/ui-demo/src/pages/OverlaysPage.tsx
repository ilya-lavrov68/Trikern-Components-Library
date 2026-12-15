import * as React from "react"
import { ArchiveIcon, LoaderIcon, TrashBinMinimalisticIcon } from "@solar-icons/react/linear"

import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Field,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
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
  SheetBody,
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
    <div className="grid gap-8">
      <PageHeader
        title="Оверлеи"
        hint="Radix: фокус-трап, Escape, порталы. Рендерятся только на клиенте"
      />

      <Demo
        title="Dialog — иконка в заголовке"
        note="tone повторяет смысл действия, а не украшает"
        code={`<DialogHeader icon={<TrashBinMinimalisticIcon />} tone="destructive">\n  <DialogTitle>Удалить проект?</DialogTitle>\n</DialogHeader>`}
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Удалить проект</Button>
          </DialogTrigger>
          <DialogContent size="sm">
            <DialogHeader icon={<TrashBinMinimalisticIcon />} tone="destructive">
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
        title="Dialog — запрос в процессе"
        note="busy: окно не закрывается ни Esc, ни кликом мимо"
        code={`<DialogContent busy={saving}>\n  <DialogFooter><Button loading={saving}>Сохранить</Button></DialogFooter>\n</DialogContent>`}
      >
        <BusyDialogDemo />
      </Demo>

      <Demo
        title="Dialog — длинное тело"
        note="прокручивается только содержимое, шапка и действия на месте"
        code={`<DialogContent>\n  <DialogHeader>…</DialogHeader>\n  <DialogBody>…</DialogBody>\n  <DialogFooter>…</DialogFooter>\n</DialogContent>`}
      >
        <LongBodyDialogDemo />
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
                    <SheetTitle>Панель: {side}</SheetTitle>
                    <SheetDescription>Форма внутри боковой панели.</SheetDescription>
                  </SheetHeader>
                  <SheetBody>
                    <div className="grid gap-4">
                      <Field label="Имя">
                        <Input placeholder="Новый проект" />
                      </Field>
                      <Field label="Описание">
                        <Textarea rows={3} placeholder="Коротко о задаче" />
                      </Field>
                    </div>
                  </SheetBody>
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
                    <SheetTitle>Размер: {size}</SheetTitle>
                    <SheetDescription>От compact до fullscreen.</SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            ))}
          </div>
        </div>
      </Demo>

      <Demo
        title="AlertDialog — три степени риска"
        note="полоса сверху: красная значит необратимо"
        code={`<AlertDialogContent tone="destructive">\n  <AlertDialogAction loading={busy}>Удалить</AlertDialogAction>\n</AlertDialogContent>`}
      >
        <div className="flex flex-wrap gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Удалить</Button>
            </AlertDialogTrigger>
            <AlertDialogContent tone="destructive">
              <AlertDialogHeader>
                <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
                <AlertDialogDescription>
                  Файлы останутся в архиве 30 дней, потом удалятся навсегда. Восстановить
                  после этого нельзя.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Отмена</AlertDialogCancel>
                <AlertDialogAction>Удалить</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Опубликовать</Button>
            </AlertDialogTrigger>
            <AlertDialogContent tone="warning">
              <AlertDialogHeader>
                <AlertDialogTitle>Опубликовать наружу?</AlertDialogTitle>
                <AlertDialogDescription>
                  Ссылка станет доступна всем, у кого она есть. Отозвать доступ можно, но
                  копию уже не отозвать.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Отмена</AlertDialogCancel>
                <AlertDialogAction>Опубликовать</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Сохранить черновик</Button>
            </AlertDialogTrigger>
            <AlertDialogContent tone="info">
              <AlertDialogHeader>
                <AlertDialogTitle>Сохранить черновик?</AlertDialogTitle>
                <AlertDialogDescription>
                  Черновик виден только вам. Кнопка повторяет глагол из заголовка: пользователь
                  читает действие, а не заголовок.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Отмена</AlertDialogCancel>
                <AlertDialogAction>Сохранить</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Demo>

      <Demo
        title="Sheet — панель фильтров"
        note="длинное тело прокручивается, шапка и действия на месте"
        code={`<SheetContent side="right">\n  <SheetHeader>…</SheetHeader>\n  <SheetBody>…</SheetBody>\n  <SheetFooter>…</SheetFooter>\n</SheetContent>`}
      >
        <FiltersSheetDemo />
      </Demo>

      <Demo
        title="Drawer"
        note="нижняя панель со свайпом; для десктопных настроек — Sheet"
        code={`<Drawer>\n  <DrawerTrigger asChild><Button>Открыть</Button></DrawerTrigger>\n  <DrawerContent>…</DrawerContent>\n</Drawer>`}
      >
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Открыть нижнюю панель</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Новый проект</DrawerTitle>
              <DrawerDescription>Панель выезжает снизу и закрывается свайпом.</DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-4">
              <Field label="Название проекта">
                <Input placeholder="Line Launcher" />
              </Field>
            </div>
            <DrawerFooter>
              <Button>Создать проект</Button>
              <DrawerClose asChild>
                <Button variant="outline">Отмена</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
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
                <div className="text-base font-medium">Заметка к релизу</div>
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
          <TooltipProvider delayDuration={400}>
            <div className="flex flex-wrap items-center gap-2">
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
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Архив">
                    <ArchiveIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" arrow>
                  В архив — стрелка держит связь с элементом
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </Demo>

        <Demo
          title="HoverCard"
          note="подробная карточка по наведению и клавиатурному фокусу"
          code={`<HoverCard>\n  <HoverCardTrigger asChild><Button variant="link">@maria</Button></HoverCardTrigger>\n  <HoverCardContent>Профиль участника</HoverCardContent>\n</HoverCard>`}
        >
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link" className="h-auto px-0 py-1">@maria</Button>
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="grid gap-1.5">
                <span className="font-semibold">Мария Соколова</span>
                <span className="text-micro text-muted-foreground">Дизайнер, в команде с 2023 года</span>
                <p className="text-base text-muted-foreground">Карточка даёт контекст, не пряча его в tooltip.</p>
              </div>
            </HoverCardContent>
          </HoverCard>
        </Demo>

        <Demo title="Toast" note="sonner; Toaster уже смонтирован в корне" code={`toast.success("Сохранено", { description: "…" })`}>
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
                <span className="text-base font-medium">Роль</span>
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

function BusyDialogDemo() {
  const [saving, setSaving] = React.useState(false)
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Сохранить изменения</Button>
      </DialogTrigger>
      <DialogContent size="sm" busy={saving}>
        <DialogHeader icon={saving ? <LoaderIcon className="animate-spin" /> : <ArchiveIcon />} tone="info">
          <DialogTitle>{saving ? "Публикуем…" : "Опубликовать версию?"}</DialogTitle>
          <DialogDescription>
            Пока идёт запрос, окно не закроется ни по Esc, ни кликом мимо: закрытие посреди
            операции — это не «передумал», а потерянная работа.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          {saving ? null : (
            <DialogClose asChild>
              <Button variant="ghost">Отмена</Button>
            </DialogClose>
          )}
          <Button
            loading={saving}
            onClick={() => {
              setSaving(true)
              window.setTimeout(() => {
                setSaving(false)
                toast.success("Версия опубликована")
              }, 1800)
            }}
          >
            Опубликовать
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function LongBodyDialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Настройки проекта</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader icon={<ArchiveIcon />}>
          <DialogTitle>Настройки проекта</DialogTitle>
          <DialogDescription>Описание и заметки для команды.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="grid gap-4">
            <Field label="Название" required>
              <Input defaultValue="Trikern" />
            </Field>
            {["Описание", "Заметки", "Внутренний комментарий", "Инструкция для команды", "Чек-лист релиза"].map(
              (label) => (
                <Field key={label} label={label} maxLength={200}>
                  <Textarea rows={3} placeholder="Пусто" />
                </Field>
              ),
            )}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Отмена</Button>
          </DialogClose>
          <Button>Сохранить</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const FILTERS = ["Активные", "Архивные", "Черновики", "На паузе", "Завершённые", "Просроченные"]

function FiltersSheetDemo() {
  const [busy, setBusy] = React.useState(false)
  const [picked, setPicked] = React.useState<string[]>(["Активные"])
  return (
    <div className="flex flex-wrap gap-2">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Фильтры</Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Фильтры</SheetTitle>
            <SheetDescription>Выберите статусы и период.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <div className="grid gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-small font-medium">Статус</span>
                {FILTERS.map((f) => (
                  <label key={f} className="flex cursor-pointer items-center gap-2 text-base">
                    <input
                      type="checkbox"
                      className="size-4 accent-[var(--foreground)]"
                      checked={picked.includes(f)}
                      onChange={(e) =>
                        setPicked((prev) => (e.target.checked ? [...prev, f] : prev.filter((x) => x !== f)))
                      }
                    />
                    {f}
                  </label>
                ))}
              </div>
              <Field label="Период" maxLength={40}>
                <Input placeholder="Например, последний месяц" />
              </Field>
              <Field label="Ответственный" maxLength={40}>
                <Input placeholder="Имя" />
              </Field>
              <Field label="Проект" maxLength={40}>
                <Input placeholder="Название" />
              </Field>
              <Field label="Метка" maxLength={40}>
                <Input placeholder="design" />
              </Field>
              <Field label="Сортировка" maxLength={40}>
                <Input placeholder="По дате" />
              </Field>
              <Alert variant="info">
                <AlertTitle>Плотность vs высота</AlertTitle>
                <AlertDescription>
                  Тело прокручивается отдельно: заголовок и кнопки не уезжают, даже когда фильтров
                  больше, чем помещается.
                </AlertDescription>
              </Alert>
            </div>
          </SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="ghost">Сбросить</Button>
            </SheetClose>
            <Button
              loading={busy}
              onClick={() => {
                setBusy(true)
                window.setTimeout(() => {
                  setBusy(false)
                  toast.success("Фильтры применены")
                }, 1500)
              }}
            >
              Применить
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Панель в процессе</Button>
        </SheetTrigger>
        <BusySheetDemo />
      </Sheet>
    </div>
  )
}

function BusySheetDemo() {
  const [saving, setSaving] = React.useState(false)
  return (
    <SheetContent side="right" size="compact" busy={saving}>
      <SheetHeader>
        <SheetTitle>{saving ? "Сохраняем…" : "Новая заметка"}</SheetTitle>
        <SheetDescription>
          {saving ? "Панель не закроется до конца операции." : "Пока идёт запрос, Esc и клик мимо не работают."}
        </SheetDescription>
      </SheetHeader>
      <SheetBody>
        <Field label="Текст" maxLength={200}>
          <Textarea rows={6} placeholder="Что нужно помнить" disabled={saving} />
        </Field>
      </SheetBody>
      <SheetFooter>
        {saving ? null : (
          <SheetClose asChild>
            <Button variant="ghost">Отмена</Button>
          </SheetClose>
        )}
        <Button
          loading={saving}
          onClick={() => {
            setSaving(true)
            window.setTimeout(() => {
              setSaving(false)
              toast.success("Заметка сохранена")
            }, 1800)
          }}
        >
          Сохранить
        </Button>
      </SheetFooter>
    </SheetContent>
  )
}
