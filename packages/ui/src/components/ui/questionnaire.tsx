"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { Button } from "./button"
import { Progress } from "./progress"

/**
 * Questionnaire — пошаговый опрос с прогрессом.
 *
 *   const steps = [
 *     { id: "goal", title: "Цель", question: "Для чего нужен брендбук?", options: ["Сайт", "Презентации"] },
 *   ]
 *   <Questionnaire steps={steps} onComplete={(answers) => …} />
 *
 * Зачем по шагам: один длинный список вопросов отпугивает, а шаги дают
 * ощущение продвижения и позволяют вернуться назад. Прогресс — часть
 * интерфейса, а не украшение: пользователь должен знать, сколько осталось.
 *
 * Ответы копятся в объекте { [stepId]: string }. Кнопка «Назад» не теряет
 * выбор. onComplete срабатывает на последнем шаге.
 */
interface QuestionnaireStep {
  id: string
  title: string
  question: string
  options: string[]
  helperText?: string
}

interface QuestionnaireProps {
  steps: QuestionnaireStep[]
  onComplete?: (answers: Record<string, string>) => void
  className?: string
  finishLabel?: string
}

function Questionnaire({ steps, onComplete, className, finishLabel = "Готово" }: QuestionnaireProps) {
  const [index, setIndex] = React.useState(0)
  const [answers, setAnswers] = React.useState<Record<string, string>>({})
  const step = steps[index]
  const isLast = index === steps.length - 1
  const progress = ((index + 1) / steps.length) * 100

  if (!step) return null

  return (
    <div data-slot="questionnaire" className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-micro text-muted-foreground">
          <span>
            Шаг {index + 1} из {steps.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} aria-label="Прогресс опроса" />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold">{step.title}</h3>
        <p className="text-base text-muted-foreground">{step.question}</p>
        {step.helperText && <p className="text-micro text-muted-foreground">{step.helperText}</p>}
      </div>

      <div role="radiogroup" aria-label={step.question} className="flex flex-col gap-2">
        {step.options.map((option) => {
          const selected = answers[step.id] === option
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setAnswers((a) => ({ ...a, [step.id]: option }))}
              className={cn(
                "rounded-[var(--radius-item)] border border-border px-3 py-2 text-left text-base transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
                selected ? "border-primary bg-primary/5 font-medium active:bg-primary/10" : "hover:bg-muted/60 active:bg-muted/80",
                "active:duration-[var(--motion-instant)]",
              )}
            >
              {option}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
          Назад
        </Button>
        <Button
          onClick={() => {
            if (isLast) onComplete?.(answers)
            else setIndex((i) => Math.min(steps.length - 1, i + 1))
          }}
          disabled={!answers[step.id]}
        >
          {isLast ? finishLabel : "Далее"}
        </Button>
      </div>
    </div>
  )
}

export { Questionnaire }
export type { QuestionnaireStep, QuestionnaireProps }
