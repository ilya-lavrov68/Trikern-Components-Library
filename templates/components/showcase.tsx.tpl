"use client"

import { Mail, ArrowRight, Search } from "lucide-react"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ColorPalette,
  Field,
  Input,
  Typography,
} from "@/components/ui"

/**
 * DesignSystemShowcase — вся дизайн-система на одной странице.
 * {{tech.framework === "next" ? "Подключена как app/design-system/page.tsx" : "Подключена как src/design-system/showcase.tsx"}}
 */
export default function DesignSystemShowcase() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-6 py-12">
      <header className="space-y-2">
        <Typography variant="caption">Design System</Typography>
        <Typography variant="display">{{brand.name}}</Typography>
        <Typography variant="lead">{{brand.description}}</Typography>
      </header>

      <section className="space-y-4">
        <Typography variant="h2">Цвета</Typography>
        <ColorPalette />
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Типографика</Typography>
        <div className="space-y-3">
          <Typography variant="h1">Заголовок H1</Typography>
          <Typography variant="h2">Заголовок H2</Typography>
          <Typography variant="h3">Заголовок H3</Typography>
          <Typography variant="h4">Заголовок H4</Typography>
          <Typography variant="lead">Лид-абзац для вводного текста.</Typography>
          <Typography>Основной текст. Съешь же ещё этих мягких французских булок, да выпей чаю.</Typography>
          <Typography variant="muted">Второстепенный текст</Typography>
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Кнопки</Typography>
        <div className="flex flex-wrap items-center gap-3">
{{showcase.buttonVariants}}
        </div>
        <div className="flex flex-wrap items-center gap-3">
{{showcase.buttonSizes}}
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Поля ввода</Typography>
        <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
          <Field label="Email" helperText="Мы не делимся почтой" required>
            <Input type="email" placeholder="you@example.com" startIcon={<Mail />} />
          </Field>
          <Field label="С ошибкой" error="Поле обязательно">
            <Input placeholder="Ошибка" />
          </Field>
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Карточки</Typography>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Обычная</CardTitle>
              <CardDescription>Базовая карточка</CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="small">Контент карточки.</Typography>
            </CardContent>
            <CardFooter>
              <Button size="sm">Действие</Button>
            </CardFooter>
          </Card>
{{showcase.cardVariants}}
        </div>
      </section>
    </main>
  )
}
