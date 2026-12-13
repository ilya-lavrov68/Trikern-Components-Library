"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { Label } from "./label"

interface FieldProps {
  label?: React.ReactNode
  helperText?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  className?: string
  children: React.ReactElement<{
    id?: string
    "aria-invalid"?: boolean
    "aria-describedby"?: string
  }>
}

/**
 * Field — Label + контрол + helper/ошибка.
 *
 * Связи для скринридера: label → htmlFor, ошибка → role="alert" и
 * aria-describedby. Ошибка появляется мгновенно (это факт о вводе),
 * helper остаётся статичным.
 */
function Field({ label, helperText, error, required, className, children }: FieldProps) {
  const generatedId = React.useId()
  const id = children.props.id ?? generatedId
  const descId = `${id}-desc`
  const hasDesc = Boolean(error || helperText)

  return (
    <div data-slot="field" className={cn("grid gap-1.5", className)}>

      {label && (
        <Label htmlFor={id}>
          {label}
          {required && (
            <span className="text-destructive" aria-hidden>
              {" *"}
            </span>
          )}
        </Label>
      )}

      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": hasDesc ? descId : undefined,
      })}

      {hasDesc && (
        <p
          id={descId}
          className={cn("text-micro", error ? "text-destructive" : "text-muted-foreground")}
          role={error ? "alert" : undefined}
        >
          {error ?? helperText}
        </p>
      )}

    </div>
  )
}

export { Field }
