import * as React from "react"

import {
  Choice,
  ChoiceGroup,
  DirectionProvider,
  Field,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Label,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Textarea,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

export default function FormsPage() {
  const [agreed, setAgreed] = React.useState(true)
  const [beta, setBeta] = React.useState(false)
  const [density, setDensity] = React.useState("comfortable")

  const [channels, setChannels] = React.useState<string[]>(["mail"])

  return (
    <div className="grid gap-8">
      <PageHeader title="Формы" hint="Field связывает label и aria-describedby сам — не собирайте это вручную" />

      <Demo
        title="Field + Input"
        note="helperText, error, required"
        code={`<Field label="Email" helperText="Рабочая почта" required>\n  <Input type="email" />\n</Field>`}
      >
        <div className="grid max-w-md gap-5">
          <Field label="Email" helperText="Рабочая почта — для отчётов" required>
            <Input type="email" placeholder="you@trikern.com" />
          </Field>
          <Field label="Проект" error="Такое название уже занято">
            <Input defaultValue="Line Launcher" />
          </Field>
          <Field label="Комментарий" helperText="До 500 символов">
            <Textarea placeholder="Что нужно сделать…" rows={3} />
          </Field>
        </div>
      </Demo>

      <Demo
        title="Field"
        note="счётчик, префикс, ошибка — в одном компоненте"
        code={`<Field label="Сумма" prefix="€" suffix="EUR" maxLength={20}>\n  <Input />\n</Field>`}
      >
        <div className="grid max-w-xl gap-6">
          <Field label="Сумма" prefix="€" suffix="EUR" helperText="Перевод внутри банка бесплатный">
            <Input defaultValue="1 250" />
          </Field>
          <Field
            label="Название проекта"
            maxLength={40}
            helperText="До 40 символов — так название влезает в боковую панель"
          >
            <Input defaultValue="Line Launcher" placeholder="Например, Line Launcher" />
          </Field>
          <Field label="Домен" suffix=".trikern.com" error="Такой домен уже занят">
            <Input defaultValue="app" />
          </Field>
          <p className="text-small text-muted-foreground">
            Введите текст в поле «Название проекта» — счётчик меняется, а на подходе к пределу
            становится предупреждающим.
          </p>
        </div>
      </Demo>

      <Demo
        title="InputGroup"
        note="addon после контрола в DOM; inline и block-композиции"
        code={`<InputGroup>\n  <InputGroupInput aria-label="Сумма" placeholder="0,00" />\n  <InputGroupAddon align="inline-start"><InputGroupText>€</InputGroupText></InputGroupAddon>\n  <InputGroupAddon align="inline-end"><InputGroupText>EUR</InputGroupText></InputGroupAddon>\n</InputGroup>`}
      >
        <div className="grid max-w-xl gap-6">
          <div className="grid gap-2">
            <Label htmlFor="group-domain">Домен проекта</Label>
            <InputGroup>
              <InputGroupInput id="group-domain" defaultValue="acme" />
              <InputGroupAddon align="inline-start">
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupAddon align="inline-end">
                <InputGroupText>.trikern.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="group-search">Поиск по библиотеке</Label>
            <InputGroup>
              <InputGroupInput id="group-search" placeholder="Кнопка — часть того же поля" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton>Найти</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <InputGroup>
            <InputGroupTextarea aria-label="Сообщение" placeholder="Напишите комментарий…" />
            <InputGroupAddon align="block-start">
              <InputGroupText>Комментарий</InputGroupText>
            </InputGroupAddon>
            <InputGroupAddon align="block-end">
              <InputGroupText>Можно добавить несколько строк</InputGroupText>
              <InputGroupButton>Сохранить</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Demo>

      <Demo title="Input" note="3 варианта; по умолчанию filled" code={`<Input variant="outline" placeholder="…" />`}>
        <div className="grid max-w-xl gap-5">
          {/* Подпись — над полем и честная: по умолчанию у Input variant="filled",
              витрина раньше называла дефолтом outline и вводила в заблуждение. */}
          {/* Подпись связана с полем через htmlFor/id — иначе скринридер
              объявит «поле ввода» без имени, а визуальная подпись над
              полем для него не существует. */}
          {([
            ["filled", "по умолчанию"],
            ["outline", "контур"],
            ["underline", "подчёркивание"],
          ] as const).map(([v, hint]) => (
            <div key={v} className="grid gap-2">
              <label htmlFor={`input-${v}`} className="font-mono text-nano text-muted-foreground">
                {v} — {hint}
              </label>
              <Input id={`input-${v}`} variant={v} placeholder={`variant="${v}"`} />
            </div>
          ))}
          <div className="grid gap-2">
            <label htmlFor="input-disabled" className="font-mono text-nano text-muted-foreground">
              disabled
            </label>
            <Input id="input-disabled" disabled placeholder="Поле недоступно" />
          </div>
        </div>
      </Demo>

      <Demo title="Select" note="Radix, клавиатура и поиск из коробки" code={`<Select><SelectTrigger><SelectValue /></SelectTrigger>…</Select>`}>
        <div className="grid max-w-xl gap-1.5">
          <Label>Роль в проекте</Label>
          <Select defaultValue="designer">
            <SelectTrigger>
              <SelectValue placeholder="Выберите роль" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="designer">Дизайнер</SelectItem>
              <SelectItem value="engineer">Инженер</SelectItem>
              <SelectItem value="pm">Продакт</SelectItem>
              <SelectItem value="qa">Тестировщик</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Demo>

      <Demo
        title="NativeSelect"
        note="браузерный picker для короткого списка; Radix Select остаётся для поиска и сложного меню"
        code={`<NativeSelect defaultValue="designer">\n  <NativeSelectOption value="designer">Дизайнер</NativeSelectOption>\n  <NativeSelectOptGroup label="Разработка">\n    <NativeSelectOption value="engineer">Инженер</NativeSelectOption>\n  </NativeSelectOptGroup>\n</NativeSelect>`}
      >
        <div className="grid max-w-xl gap-2">
          <Label htmlFor="native-role">Роль в проекте</Label>
          <NativeSelect id="native-role" defaultValue="designer">
            <NativeSelectOption value="designer">Дизайнер</NativeSelectOption>
            <NativeSelectOptGroup label="Разработка">
              <NativeSelectOption value="engineer">Инженер</NativeSelectOption>
              <NativeSelectOption value="qa">Тестировщик</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOption value="pm">Продакт</NativeSelectOption>
          </NativeSelect>
          <p className="text-micro text-muted-foreground">
            Для поиска и сложной навигации используйте Radix Select выше.
          </p>
        </div>
      </Demo>

      <Demo
        title="DirectionProvider"
        note="RTL-контекст для Radix внутри LTR-страницы"
        code={`<DirectionProvider dir="rtl">\n  <Select>…</Select>\n</DirectionProvider>`}
      >
        <DirectionProvider dir="rtl">
          <div dir="rtl" className="grid max-w-sm gap-1.5">
            <Label>الدور في المشروع</Label>
            <Select defaultValue="designer">
              <SelectTrigger>
                <SelectValue placeholder="اختر الدور" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="designer">مصمم</SelectItem>
                <SelectItem value="engineer">مهندس</SelectItem>
                <SelectItem value="pm">مدير منتج</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </DirectionProvider>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo
          title="Choice"
          note="флажок + подпись одной строкой: id, htmlFor и описание держит компонент"
          code={`<Choice label="Текст" description="Пояснение" onCheckedChange={setV} />`}
        >
          <div className="grid gap-4">
            <Choice
              label={`Присылать дайджест (controlled: ${String(agreed)})`}
              checked={agreed}
              onCheckedChange={setAgreed}
            />
            <Choice
              label="Принять условия (uncontrolled)"
              description="Подпись целиком — область нажатия, а не квадрат 16px."
              defaultChecked
            />
            <Choice label="Недоступен" disabled description="Описание тоже приглушено." />
            <Choice label="Ошибка" invalid description="Отмеченный флажок нельзя снять." />
          </div>
        </Demo>

        <Demo
          title="Choice kind=switch"
          note="переключатель: тот же компонент, другой вид"
          code={`<Choice kind="switch" label="Бета-функции" />`}
        >
          <div className="grid gap-4">
            <Choice
              kind="switch"
              label={`Бета-функции (${beta ? "вкл" : "выкл"})`}
              checked={beta}
              onCheckedChange={setBeta}
            />
            <Choice kind="switch" label="По умолчанию включён" defaultChecked />
            <Choice kind="switch" label="Недоступен" disabled />
            <Choice
              kind="switch"
              label="Уведомления на почту"
              controlSide="end"
              description="Контрол справа: для длинных подписей в списках настроек."
              defaultChecked
            />
          </div>
        </Demo>
      </div>

      <Demo title="RadioGroup" note="roving tabindex: Tab входит одним нажатием" code={`<RadioGroup value={v} onValueChange={setV}>…</RadioGroup>`}>
        <RadioGroup value={density} onValueChange={setDensity} className="grid gap-3">
          {[
            ["compact", "Компактно", "Больше данных на экране"],
            ["comfortable", "Комфортно", "Баланс плотности и воздуха"],
            ["spacious", "Просторно", "Крупные отступы"],
          ].map(([value, title, hint]) => (
            <div key={value} className="flex items-start gap-3">
              <RadioGroupItem value={value} id={`d-${value}`} className="mt-1" />
              <div>
                <Label htmlFor={`d-${value}`}>{title}</Label>
                <p className="text-micro text-muted-foreground">{hint}</p>
              </div>
            </div>
          ))}
        </RadioGroup>
      </Demo>

      <Separator />

      <Demo
        title="ChoiceGroup"
        note="ошибка группы: «выберите хотя бы один» относится ко всем"
        code={`<ChoiceGroup label="Каналы" error={!any && "Выберите хотя бы один"}>`}
      >
        <ChoiceGroup
          label="Каналы уведомлений"
          error={channels.length === 0 ? "Выберите хотя бы один канал" : undefined}
        >
          {[
            ["mail", "Почта"],
            ["push", "Пуш"],
            ["sms", "СМС"],
          ].map(([v, l]) => (
            <Choice
              key={v}
              label={l}
              checked={channels.includes(v)}
              onCheckedChange={(on: boolean) =>
                setChannels((prev) => (on ? [...prev, v] : prev.filter((x) => x !== v)))
              }
            />
          ))}
        </ChoiceGroup>
      </Demo>

      <Demo title="Форма целиком" note="как это выглядит в реальном экране" code="Field + Select + Checkbox + Button">
        <form
          className="grid max-w-lg gap-5"
          onSubmit={(e) => {
            e.preventDefault()
          }}
        >
          <Field label="Название проекта" required>
            <Input placeholder="Например, Line Launcher" />
          </Field>
          <Field label="Команда">
            <Select defaultValue="design">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">Дизайн</SelectItem>
                <SelectItem value="eng">Разработка</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Choice label="Уведомлять о релизах" defaultChecked />
        </form>
      </Demo>
    </div>
  )
}
