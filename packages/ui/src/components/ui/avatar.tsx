"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Avatar — изображение пользователя с нейтральным фолбэком.
 * Порядок: src -> onError -> инициалы (или слот AvatarFallback).
 * Цвет фолбэка не зависит от имени: идентичность передают фото или инициалы,
 * а случайный набор оттенков не добавляет статуса, которого здесь нет.
 */
function Avatar({
  className,
  size = "md",
  ...props
}: React.ComponentProps<"span"> & { size?: "xs" | "sm" | "md" | "lg" }) {
  return (
    <span
      data-slot="avatar"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        "bg-secondary text-secondary-foreground font-bold select-none",
        {
          xs: "size-6 text-nano",
          sm: "size-8 text-micro",
          md: "size-10 text-base",
          lg: "size-14 text-base",
        }[size],
        className,
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, alt = "", ...props }: React.ComponentProps<"img">) {
  const [failed, setFailed] = React.useState(false)
  if (failed) return null
  return (
    <img
      data-slot="avatar-image"
      alt={alt}
      onError={() => setFailed(true)}
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase()
}

/**
 * AvatarFallback: если задан `name` — показывает инициалы на нейтральной
 * подложке, иначе рендерит переданных детей.
 */
function AvatarFallback({
  className,
  name,
  children,
  ...props
}: React.ComponentProps<"span"> & { name?: string }) {
  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? (name ? initialsOf(name) : null)}
    </span>
  )
}

export { Avatar, AvatarFallback, AvatarImage }
