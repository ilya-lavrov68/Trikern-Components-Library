"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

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
 * Field — Label + контрол + helper/error.
 * Наличие частей управляется брифом (`brandbook brief`).
 * Связи a11y: label -> htmlFor, ошибка -> role="alert" и aria-describedby.
 */
function Field({ label, helperText, error, required, className, children }: FieldProps) {
  const generatedId = React.useId()
  const id = children.props.id ?? generatedId
  const descId = `${id}-desc`
  const hasDesc = Boolean(error || helperText)

  return (
    <div data-slot="field" className={cn("grid gap-1.5", className)}>
{{#if input.hasLabel}}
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
{{/if}}
      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": hasDesc ? descId : undefined,
      })}
{{#if input.hasDesc}}
      {hasDesc && (
        <p
          id={descId}
          className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}
          role={error ? "alert" : undefined}
        >
          {error ?? helperText}
        </p>
      )}
{{/if}}
    </div>
  )
}

export { Field }
