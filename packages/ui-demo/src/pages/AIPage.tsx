import * as React from "react"
import {
  Attachment,
  AttachmentGroup,
  Bubble,
  BubbleContent,
  BubbleMeta,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
  Marker,
  Message,
  MessageAuthor,
  MessageAvatar,
  MessageBody,
  MessageGroup,
  MessageHeader,
  MessageScroller,
  MessageTime,
  Questionnaire,
  Trace,
  TraceHeader,
  TraceStep,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const THREAD = [
  {
    id: 1,
    author: "Мария",
    time: "12:40",
    text: "Собрала новый макет карточки проекта — посмотрите отступы.",
    mine: false,
  },
  {
    id: 2,
    author: "Вы",
    time: "12:41",
    text: "Вижу. Верхний отступ 24, а в токенах 16 — поправить?",
    mine: true,
  },
  {
    id: 3,
    author: "Мария",
    time: "12:42",
    text: "Да, и заодно проверьте тень у панели — кажется, слишком мягкая.",
    mine: false,
  },
]

export default function AIPage() {
  const [thread, setThread] = React.useState(THREAD)
  const [message, setMessage] = React.useState("")
  const [answers, setAnswers] = React.useState<Record<string, string> | null>(null)

  function submitMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = message.trim()
    if (!text) return

    setThread((current) => [
      ...current,
      {
        id: current.length + 1,
        author: "Вы",
        time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
        text,
        mine: true,
      },
    ])
    setMessage("")
  }

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Компоненты диалога"
        hint="Message + MessageScroller, InputGroup для Prompt Input, Attachment, Trace, CodeBlock и Questionnaire — композиции для чата и агентов"
      />

      <Demo
        title="Chat composition"
        note="Message + Bubble, live log и Prompt Input; Enter отправляет, Shift + Enter переносит"
        code={`<MessageScroller>
  <MessageGroup><Message align="start">…</Message></MessageGroup>
</MessageScroller>
<form onSubmit={submitMessage}>
  <InputGroup>
    <InputGroupTextarea aria-label="Сообщение" />
    <InputGroupAddon align="block-end">
      <InputGroupText>Shift + Enter — перенос строки</InputGroupText>
      <InputGroupButton type="submit">Отправить</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</form>`}
      >
        <div className="max-w-lg">
          <MessageScroller className="rounded-[var(--radius-item)] border border-border p-2">
            <MessageGroup>
            {thread.map((m) => (
              <Message key={m.id} align={m.mine ? "end" : "start"}>
                {!m.mine && <MessageAvatar fallback={m.author[0]} />}
                <MessageBody>
                  <MessageHeader className={m.mine ? "flex-row-reverse" : undefined}>
                    <MessageAuthor>{m.author}</MessageAuthor>
                    <MessageTime>{m.time}</MessageTime>
                  </MessageHeader>
                  <Bubble align={m.mine ? "end" : "start"} variant={m.mine ? "primary" : "default"}>
                    <BubbleContent align={m.mine ? "end" : "start"} variant={m.mine ? "primary" : "default"}>
                      {m.text}
                    </BubbleContent>
                  </Bubble>
                  {m.id === 1 && <BubbleMeta>изменено</BubbleMeta>}
                </MessageBody>
              </Message>
            ))}
            </MessageGroup>
          </MessageScroller>

          <form className="mt-4" onSubmit={submitMessage}>
            <InputGroup>
              <InputGroupTextarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault()
                    event.currentTarget.form?.requestSubmit()
                  }
                }}
                placeholder="Написать сообщение…"
                aria-label="Сообщение"
                rows={2}
              />
              <InputGroupAddon align="block-end">
                <InputGroupText>Shift + Enter — перенос строки</InputGroupText>
                <InputGroupButton type="submit" disabled={!message.trim()}>
                  Отправить
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </div>
      </Demo>

      <Demo
        title="MessageScroller"
        note="лента держится у нижнего края, пока вы не ушли выше"
        code={`<MessageScroller><MessageGroup>…</MessageGroup></MessageScroller>`}
      >
        <div className="max-w-lg rounded-[var(--radius-item)] border border-border">
          <MessageScroller className="p-2">
            <MessageGroup>
              {Array.from({ length: 14 }, (_, i) => (
                <Message key={i} align={i % 2 ? "end" : "start"}>
                  <MessageBody>
                    <Bubble align={i % 2 ? "end" : "start"} variant={i % 2 ? "primary" : "default"}>
                      <BubbleContent align={i % 2 ? "end" : "start"} variant={i % 2 ? "primary" : "default"}>
                        Сообщение {i + 1}. Прокрутите вверх — кнопка «Вниз» появится, и лента не будет прыгать.
                      </BubbleContent>
                    </Bubble>
                  </MessageBody>
                </Message>
              ))}
            </MessageGroup>
          </MessageScroller>
        </div>
      </Demo>

      <Demo
        title="Attachment"
        note="файлы до отправки"
        code={`<AttachmentGroup>
  <Attachment name="brief.pdf" size="248 КБ" onRemove={…} />
</AttachmentGroup>`}
      >
        <div className="grid gap-3">
          <AttachmentGroup>
            {[
              { name: "brandbook.pdf", size: "2,4 МБ" },
              { name: "logo-original.svg", size: "913 Б" },
              { name: "макет-главной.fig", size: "18 МБ" },
            ].map((f) => (
              <Attachment key={f.name} name={f.name} size={f.size} onRemove={() => {}} />
            ))}
          </AttachmentGroup>
          <p className="text-micro text-muted-foreground">
            Кнопка удаления обязательна: ошибочно приложенный файл убирают без перезагрузки формы.
          </p>
        </div>
      </Demo>

      <Demo
        title="Trace"
        note="что делал процесс, по шагам"
        code={`<Trace defaultOpen>
  <TraceHeader>Выполнено 4 шага</TraceHeader>
  <TraceStep status="done" title="Поиск в документации" duration="1.2 с" />
</Trace>`}
      >
        <div className="grid max-w-lg gap-4">
          <Trace defaultOpen>
            <TraceHeader>Выполнено 4 шага, 3,4 с</TraceHeader>
            <TraceStep status="done" title="Прочитал бриф" duration="0.4 с" />
            <TraceStep status="done" title="Поиск в документации" duration="1.2 с" detail="12 совпадений по «токены»" />
            <TraceStep status="running" title="Сборка компонентов" duration="1.8 с" />
            <TraceStep status="pending" title="Проверка типов" />
          </Trace>
          <Trace>
            <TraceHeader>Ошибка</TraceHeader>
            <TraceStep status="error" title="Запрос к API" detail="429 Too Many Requests, повтор через 30 с" />
          </Trace>
        </div>
      </Demo>

      <Demo
        title="CodeBlock"
        note="копирование в один клик"
        code={`<CodeBlock code="npm i @trikern/ui" language="bash" />`}
      >
        <div className="grid max-w-lg gap-4">
          <CodeBlock
            code={`npm install @trikern/ui\n\n# затем в приложении\nimport { Button } from "@trikern/ui"`}
            language="bash"
            filename="terminal"
          />
          <CodeBlock
            code={`import { Button } from "@trikern/ui"\n\nexport function Example() {\n  return <Button>Сохранить</Button>\n}`}
            language="tsx"
            filename="example.tsx"
          />
        </div>
      </Demo>

      <Demo
        title="Questionnaire"
        note="пошаговый опрос с прогрессом"
        code={`<Questionnaire steps={steps} onComplete={(answers) => …} />`}
      >
        <div className="max-w-lg">
          <Questionnaire
            steps={[
              {
                id: "goal",
                title: "Цель",
                question: "Для чего нужен брендбук?",
                options: ["Сайт", "Презентации", "Печать"],
                helperText: "Можно поменять позже — это влияет на набор форматов.",
              },
              {
                id: "tone",
                title: "Тон",
                question: "Как звучит бренд?",
                options: ["Строго", "Дружелюбно", "Нейтрально"],
              },
              {
                id: "scale",
                title: "Масштаб",
                question: "Сколько человек в команде?",
                options: ["1–5", "6–20", "больше 20"],
              },
            ]}
            onComplete={(a) => setAnswers(a)}
            finishLabel="Собрать брендбук"
          />
          {answers && (
            <pre className="mt-4 overflow-x-auto rounded-[var(--radius-item)] border border-border bg-muted/50 p-3 text-micro">
              <code>{JSON.stringify(answers, null, 2)}</code>
            </pre>
          )}
        </div>
      </Demo>

      <Demo title="Marker" note="служебная метка статуса" code={`<Marker variant="success">Проверено</Marker>`}>
        <div className="flex flex-wrap items-center gap-5">
          <Marker variant="success">Проверено</Marker>
          <Marker variant="warning">В обработке</Marker>
          <Marker variant="danger">Отклонено</Marker>
          <Marker variant="info">Источник: docs</Marker>
          <Marker>Ожидает</Marker>
        </div>
      </Demo>

      <Card>
        <CardHeader>
          <CardTitle>Когда что брать</CardTitle>
          <CardDescription>Границы между похожими компонентами</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2 text-base text-muted-foreground">
          <p>
            <BubbleContent variant="muted" className="inline p-0">
              Bubble
            </BubbleContent>{" "}
            — форма реплики. <strong className="text-foreground">Message</strong> — реплика с автором и временем.
          </p>
          <p>
            <strong className="text-foreground">Trace</strong> — что делал процесс. <strong className="text-foreground">Toast</strong> — короткое
            уведомление снаружи. Не путайте: Trace нужен, чтобы разобраться, Toast — чтобы сообщить.
          </p>
          <p>
            <strong className="text-foreground">CodeBlock</strong> — код для копирования. Для inline-кода хватит{" "}
            <code className="font-mono">{"<code>"}</code>.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
