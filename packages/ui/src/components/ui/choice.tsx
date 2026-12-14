"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { Checkbox } from "./checkbox"
import { RadioGroupItem } from "./radio-group"
import { Switch } from "./switch"

/**
 * Choice — контрол выбора вместе с подписью.
 *
 * ── Зачем ────────────────────────────────────────────────────────────────
 *
 * «Флажок и подпись рядом» — самое повторяемое место формы. В каждом
 * проекте это пишут руками одинаково:
 *
 *     <div className="flex items-center gap-2">
 *       <Checkbox id="x" />
 *       <Label htmlFor="x">Текст</Label>
 *     </div>
 *
 * Десять копий = десять мест, где однажды забудут htmlFor. Тогда флажок
 * перестаёт ставиться кликом по подписи, а скринридер читает «флажок» без
 * имени — и это не падает и не видно глазами.
 *
 * ── Что держит ───────────────────────────────────────────────────────────
 *
 *   связи       id генерируется, htmlFor ставится, описание через
 *               aria-describedby; клик по любому месту строки переключает
 *   блокировка  disabled доезжает и до контрола, и до подписи
 *   цель        вся строка — область нажатия, а не квадрат 16px
 *   описание    вторая строка мелким текстом, отдельная от подписи
 *
 * ── Почему не Field ──────────────────────────────────────────────────────
 *
 * Field — микро-форма для ввода: label, ошибка, счётчик символов, рамка
 * контрола. Здесь другое: выбор из двух состояний, подпись справа, а не
 * сверху, и ошибки у отдельного флажка не бывает — только у группы, и её
 * ставит тот, кто группу собирает.
 */
type ChoiceKind = "checkbox" | "switch" | "radio"

interface ChoiceProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  /** Что за контрол: флажок, переключатель или радиокнопка. */
  kind?: ChoiceKind
  /** Подпись. Это не children: у строки не должно быть свободной разметки. */
  label: React.ReactNode
  /** Вторая строка: пояснение под подписью. */
  description?: React.ReactNode
  /** Значение для контролов с состоянием. */
  checked?: boolean
  /** Начальное значение для неконтролируемого использования. */
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** Для kind="radio": значение в группе. */
  value?: string
  /**
   * Готовый контрол, если нужен нестандартный. Тогда Choice ставит только
   * связи и раскладку, а вид контрола остаётся за вызывающим.
   */
  control?: React.ReactElement<{
    id?: string
    disabled?: boolean
    "aria-describedby"?: string
    "aria-invalid"?: boolean
  }>
  disabled?: boolean
  /** Ошибка группы или конкретного выбора: красит контрол и подпись. */
  invalid?: boolean
  /** Сторона контрола. Для длинных подписей в списках чаще справа. */
  controlSide?: "start" | "end"
}

const Choice = React.forwardRef<HTMLDivElement, ChoiceProps>(function Choice(
  {
    className,
    kind = "checkbox",
    label,
    description,
    checked,
    defaultChecked,
    onCheckedChange,
    value,
    control,
    disabled = false,
    invalid = false,
    controlSide = "start",
    ...props
  },
  ref,
) {
  const generated = React.useId()
  const id = control?.props.id ?? generated
  const descriptionId = description ? `${id}-description` : undefined

  // Контрол либо готовый, либо один из трёх наших. Ветка radio отличается
  // типом: RadioGroupItem требует value и не принимает checked как boolean
  // (состоянием управляет группа).
  const controlEl = control ? (
    React.cloneElement(control, {
      id,
      disabled,
      "aria-describedby": descriptionId,
      "aria-invalid": invalid || undefined,
    })
  ) : kind === "switch" ? (
    <SwitchControl
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      invalid={invalid}
      descriptionId={descriptionId}
    />
  ) : kind === "radio" ? (
    <RadioControl
      id={id}
      value={value}
      disabled={disabled}
      invalid={invalid}
      descriptionId={descriptionId}
    />
  ) : (
    <CheckboxControl
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      invalid={invalid}
      descriptionId={descriptionId}
    />
  )

  return (
    <div
      ref={ref}
      data-slot="choice"
      data-disabled={disabled || undefined}
      className={cn(
        // Строка целиком — область нажатия: квадрат 16px на тач-экране
        // не цель, а точка. Отрицательные поля возвращают оптическое
        // выравнивание текста с остальной страницей.
        "group flex gap-2.5 rounded-[var(--radius-control)]",
        controlSide === "end" && "flex-row-reverse justify-between",
        // Подпись выровнена по первой строке текста, а не по центру
        // блока: у двухстрочного выбора контрол не «висит» посредине.
        "items-start",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        "outline-none focus-within:ring-0",
        className,
      )}
      {...props}
    >
      <span className="mt-0.5 shrink-0">{controlEl}</span>

      <div className="flex min-w-0 flex-col gap-0.5">
        <label
          htmlFor={id}
          data-slot="choice-label"
          className={cn(
            "text-base leading-snug font-medium text-foreground select-none",
            // cursor на label: браузер ставит pointer сам, но при
            // controlSide="end" подпись слева, и без этого курсор
            // меняется только над квадратом.
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            invalid && "text-destructive",
          )}
        >
          {label}
        </label>
        {description && (
          <span
            id={descriptionId}
            data-slot="choice-description"
            className={cn("text-micro text-muted-foreground", disabled && "opacity-50")}
          >
            {description}
          </span>
        )}
      </div>
    </div>
  )
})

// ── Контролы ──────────────────────────────────────────────────────────────
// Собираются здесь, а не пробрасываются: Choice обязан работать без ручной
// сборки, иначе паттерн «флажок + подпись» снова начнут собирать руками.
// Циклического импорта нет — контролы не знают о Choice.

interface ControlProps {
  id: string
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  invalid?: boolean
  descriptionId?: string
  value?: string
}

function CheckboxControl({ id, checked, defaultChecked, onCheckedChange, disabled, invalid, descriptionId }: ControlProps) {
  return (
    <Checkbox
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={(v) => onCheckedChange?.(v === true)}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      aria-describedby={descriptionId}
    />
  )
}

function SwitchControl({ id, checked, defaultChecked, onCheckedChange, disabled, invalid, descriptionId }: ControlProps) {
  return (
    <Switch
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      aria-describedby={descriptionId}
    />
  )
}

function RadioControl({ id, value, disabled, invalid, descriptionId }: ControlProps) {
  return (
    <RadioGroupItem
      id={id}
      value={value ?? ""}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      aria-describedby={descriptionId}
    />
  )
}

/**
 * ChoiceGroup — подпись и ошибка для группы выборов.
 *
 * Нужен, потому что ошибка у группы не принадлежит ни одному флажку:
 * «выберите хотя бы один» относится ко всем сразу. Группа получает
 * role="group" и aria-labelledby, ошибка — role="alert".
 */
interface ChoiceGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label?: React.ReactNode
  /** Ошибка группы: показывается сразу, это факт о вводе, а не анимация. */
  error?: React.ReactNode
}

function ChoiceGroup({ className, label, error, children, ...props }: ChoiceGroupProps) {
  const id = React.useId()
  const errorId = error ? `${id}-error` : undefined

  return (
    <div
      data-slot="choice-group"
      role="group"
      aria-labelledby={label ? `${id}-label` : undefined}
      aria-describedby={errorId}
      aria-invalid={error ? true : undefined}
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      {label && (
        <span id={`${id}-label`} className="font-ui text-base font-medium text-foreground">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-2.5">{children}</div>
      {error && (
        <span id={errorId} role="alert" className="text-micro text-destructive">
          {error}
        </span>
      )}
    </div>
  )
}

export { Choice, ChoiceGroup }
export type { ChoiceProps, ChoiceGroupProps, ChoiceKind }
