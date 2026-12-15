import { Alert, AlertDescription, AlertTitle, Button, ErrorState, Separator, toast } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

export default function FeedbackPage() {
  return (
    <div className="grid gap-8">
      <PageHeader title="Отклик" hint="Alert — встроенные сообщения, ErrorState — ошибка с причиной и действием, Toast — всплывающие уведомления" />

      <Demo title="Alert" note="5 вариантов" code={`<Alert variant="success"><AlertTitle>…</AlertTitle>…`}>
        <div className="grid gap-3">
          <Alert>
            <AlertTitle>Обычное сообщение</AlertTitle>
            <AlertDescription>Компоненты написаны руками под бренд — без генерации и шаблонов.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>К сведению</AlertTitle>
            <AlertDescription>Для CSS-классов нужен Tailwind v4 у потребителя.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Готово</AlertTitle>
            <AlertDescription>Пакет установлен: 326 экспортов в ESM.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Внимание</AlertTitle>
            <AlertDescription>Пакета пока нет в npm — ставьте тарболлом.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Ошибка</AlertTitle>
            <AlertDescription>Тип не найден: проверьте версию TypeScript и режим moduleResolution.</AlertDescription>
          </Alert>
        </div>
      </Demo>

      <Demo title="Alert в контексте" note="так он выглядит в форме" code="Alert + Button">
        <div className="grid max-w-xl gap-4">
          <Alert variant="warning">
            <AlertTitle>Лимит бесплатного плана</AlertTitle>
            <AlertDescription>
              Использовано 90 из 100 запросов. После лимита запросы будут отклоняться.
            </AlertDescription>
          </Alert>
          <div className="flex gap-2">
            <Button size="sm">Повысить план</Button>
            <Button size="sm" variant="ghost">
              Позже
            </Button>
          </div>
        </div>
      </Demo>

      <Demo
        title="ErrorState"
        note="что упало, почему, что делать — три поля обязательны"
        code={`<ErrorState
  title="Не удалось загрузить заказы"
  description="Сервер не ответил за 10 секунд. Заказы не потеряны — попробуйте ещё раз."
  action={<Button size="sm">Повторить</Button>}
/>`}
      >
        <div className="grid max-w-xl gap-4">
          <ErrorState
            title="Не удалось загрузить заказы"
            description="Сервер не ответил за 10 секунд. Заказы не потеряны — попробуйте ещё раз."
            action={
              <>
                <Button size="sm">Повторить</Button>
                <Button size="sm" variant="ghost">
                  Написать в поддержку
                </Button>
              </>
            }
            detail="request_id: 7f3c-91a2"
          />
        </div>
      </Demo>

      <Separator />

      <Demo
        title="Toast"
        note="sonner: четыре вида и promise; Toaster смонтирован один раз в App"
        code={`// App.tsx\n<Toaster />\n\n// действие\ntoast.success("Сохранено")\ntoast.promise(p, { loading, success, error })`}
      >
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => toast("Обычное уведомление", { description: "Без статуса" })}>
            default
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.success("Сохранено", { description: "Изменения применены" })}>
            success
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.error("Не удалось", { description: "Проверьте соединение" })}>
            error
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.warning("Внимание", { description: "Действие необратимо" })}>
            warning
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.info("К сведению")}>
            info
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              toast.promise(new Promise((r) => setTimeout(r, 1800)), {
                loading: "Отправляем…",
                success: "Отправлено",
                error: "Не удалось",
              })
            }
          >
            promise
          </Button>
        </div>
      </Demo>
    </div>
  )
}
