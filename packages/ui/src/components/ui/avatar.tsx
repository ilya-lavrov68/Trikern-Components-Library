"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Avatar — изображение пользователя с детерминированным фолбэком.
 * Порядок: src -> onError -> инициалы (или слот AvatarFallback).
 * Без изображения цвет подложки стабилен для одного и того же имени,
 * поэтому аватар не «мигает» между рендерами и SSR/CSR.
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

const FALLBACK_TINTS = [
  "bg-muted text-muted-foreground",
  "bg-info/20 text-info",
  "bg-success/20 text-success",
  "bg-warning/20 text-warning",
  "bg-accent/20 text-accent-foreground",
]

function hashToIndex(text: string, mod: number) {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 997
  return h % mod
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
 * AvatarFallback: если задан `name` — показывает инициалы на стабильном тинте,
 * иначе рендерит переданных детей.
 */
function AvatarFallback({
  className,
  name,
  children,
  ...props
}: React.ComponentProps<"span"> & { name?: string }) {
  const tint = name ? FALLBACK_TINTS[hashToIndex(name, FALLBACK_TINTS.length)] : null
  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full",
        tint,
        className,
      )}
      {...props}
    >
      {children ?? (name ? initialsOf(name) : null)}
    </span>
  )
}

export { Avatar, AvatarFallback, AvatarImage }
