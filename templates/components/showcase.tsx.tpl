"use client"

import { Mail, ArrowRight, Search } from "lucide-react"

import {
  Badge,
{{#if logo.enabled}}
  BrandMark,
{{/if}}
{{#if shader.enabled}}
  BrandShader,
  BrandSection,
{{/if}}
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
  Label,
  Typography,
{{extraUi.imports}}{{#if extraUi.hasToast}}
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToast,
{{/if}}} from "@/components/ui"

{{#if extraUi.hasToast}}
/** Демо очереди тостов: показывает, как useToast работает с ToastViewport. */
function ToastDemo() {
  const { toasts, show, dismiss } = useToast()
  return (
    <ToastProvider swipeDirection="right">
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => show({ title: "Сохранено", description: "Изменения применены." })}>
          Нейтральный
        </Button>
        <Button variant="outline" onClick={() => show({ variant: "success", title: "Готово", description: "Файл загружен." })}>
          Успех
        </Button>
        <Button variant="outline" onClick={() => show({ variant: "destructive", title: "Ошибка", description: "Повторите попытку." })}>
          Ошибка
        </Button>
      </div>
      {toasts.map(({ toastKey, title, description, ...props }) => (
        <Toast key={toastKey} {...props} open onOpenChange={(next) => !next && dismiss(toastKey)}>
          <div className="grid gap-1">
            <ToastTitle>{title}</ToastTitle>
            <ToastDescription>{description}</ToastDescription>
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  )
}
{{/if}}

/**
 * DesignSystemShowcase — вся дизайн-система на одной странице.
 * {{tech.framework === "next" ? "Подключена как app/design-system/page.tsx" : "Подключена как src/design-system/showcase.tsx"}}
 */
export default function DesignSystemShowcase() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-6 py-12">
      <header className="flex flex-wrap items-center gap-4">
{{#if logo.enabled}}
        <BrandMark size={64} />
{{/if}}
        <div className="space-y-2">
          <Typography variant="caption">Design System</Typography>
          <Typography variant="display">{{brand.name}}</Typography>
          <Typography variant="lead">{{brand.description}}</Typography>
        </div>
      </header>

{{#if shader.enabled}}
      <section className="space-y-4">
        <Typography variant="h2">Живой шейдер</Typography>
        <BrandSection className="min-h-[360px] rounded-[var(--radius-panel)]">
          <Typography variant="h3">BrandShader</Typography>
          <Typography variant="muted">
            WebGL2, instanced-полосы, волновые фазы и grain — как Helium Prism.
            Пауза вне вьюпорта, статичный кадр при prefers-reduced-motion.
          </Typography>
        </BrandSection>
      </section>
{{/if}}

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

{{extraUi.blocks}}
    </main>
  )
}
