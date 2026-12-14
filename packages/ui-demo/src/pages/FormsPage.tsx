import * as React from "react"

import {
  Checkbox,
  Field,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Textarea,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

export default function FormsPage() {
  const [agreed, setAgreed] = React.useState(true)
  const [beta, setBeta] = React.useState(false)
  const [density, setDensity] = React.useState("comfortable")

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
              <label htmlFor={`input-${v}`} className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
                {v} — {hint}
              </label>
              <Input id={`input-${v}`} variant={v} placeholder={`variant="${v}"`} />
            </div>
          ))}
          <div className="grid gap-2">
            <label htmlFor="input-disabled" className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
              disabled
            </label>
            <Input id="input-disabled" disabled placeholder="Поле недоступно" />
          </div>
        </div>
      </Demo>

      <Demo title="Select" note="Radix, клавиатура и поиск из коробки" code={`<Select><SelectTrigger><SelectValue /></SelectTrigger>…</Select>`}>
        <div className="grid max-w-md gap-1.5">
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

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="Checkbox" note="controlled и uncontrolled" code={`<Checkbox checked={v} onCheckedChange={setV} />`}>
          <div className="grid gap-4">
            <div className="flex items-center gap-2">
              <Checkbox id="digest" checked={agreed} onCheckedChange={(v) => setAgreed(Boolean(v))} />
              <Label htmlFor="digest">Присылать дайджест (controlled: {String(agreed)})</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="terms" defaultChecked />
              <Label htmlFor="terms">Принять условия (uncontrolled)</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="disabled" disabled />
              <Label htmlFor="disabled" className="text-muted-foreground">
                Недоступен
              </Label>
            </div>
          </div>
        </Demo>

        <Demo title="Switch" note="включение чего-то" code={`<Switch checked={v} onCheckedChange={setV} />`}>
          <div className="grid gap-4">
            <div className="flex items-center gap-2">
              <Switch id="b" checked={beta} onCheckedChange={setBeta} />
              <Label htmlFor="b">Бета-функции ({beta ? "вкл" : "выкл"})</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="b2" defaultChecked />
              <Label htmlFor="b2">По умолчанию включён</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="b3" disabled />
              <Label htmlFor="b3" className="text-muted-foreground">
                Недоступен
              </Label>
            </div>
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
          <div className="flex items-center gap-2">
            <Checkbox id="notify" defaultChecked />
            <Label htmlFor="notify">Уведомлять о релизах</Label>
          </div>
        </form>
      </Demo>
    </div>
  )
}
