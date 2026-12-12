"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * BrandMark — логотип Trikern.
 *
 * Сквиркл 100×100 (corner smoothing 0.6) с тремя «волнами».
 * Векторно: путь сквиркла генерируетс из radius/smoothing, поэтому
 * логотип масштабируется без потерь на любой размер.
 *
 * Варианты:
 *   brand    — синий фон, светлый глиф (по умолчанию)
 *   dark     — тёмная поверхность (surface-container-low)
 *   light    — светлый фон (on-dark), тёмный глиф (ink)
 *   mono     — currentColor (для водяных знаков, пресс-китов)
 *   outline  — только контур
 *
 * Source: Figma Ih58BdyyPcyEgJUbOi2VvM, node 1:25 «Wavidence Original».
 */

/**
 * Геометрия глифа в системе 100×100 (совпадает с Figma-источником):
 * центр, длина и толщина луча, углы поворота двух боковых плеч.
 */
const GLYPH = { center: 54, length: 40, thickness: 10 } as const
const GLYPH_ARMS = [0, 120, 240] as const

const SURFACES = {
  brand: { bg: "var(--primary)", fg: "var(--primary-foreground)", ring: null },
  dark: { bg: "var(--surface-container-low)", fg: "var(--on-dark)", ring: "color-mix(in oklab, var(--on-dark) 8%, transparent)" },
  light: { bg: "var(--on-dark)", fg: "var(--ink)", ring: "color-mix(in oklab, var(--ink) 8%, transparent)" },
  mono: { bg: "transparent", fg: "currentColor", ring: null },
  outline: { bg: "transparent", fg: "currentColor", ring: "currentColor" },
} as const

export type BrandMarkVariant = keyof typeof SURFACES

/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
function squirclePath(size: number, radius: number, smoothing: number): string {
  const r = Math.min(radius, size / 2)
  const s = size
  // Figma corner smoothing aproximation: контрольные точки в долях радиуса.
  const c = r * (1 + smoothing * 0.28)
  const m = smoothing * 0.44
  const k1 = c * (1 - m)
  const k2 = c * m
  // Каждая сторона — прямой отрезок, каждый угол — две кубические КТ.
  // Прежняя версия вела правую кромку из точки (s, r-k1+k2), то есть мимо
  // угла: контур выходил за холст на y=100.25 и скруглял только 3 угла.
  const p = [
    `M ${r} 0`,
    `H ${s - r}`,
    `C ${s - r + k1} 0 ${s} ${r - k1} ${s} ${r}`,
    `V ${s - r}`,
    `C ${s} ${s - r + k1} ${s - r + k1} ${s} ${s - r} ${s}`,
    `H ${r}`,
    `C ${r - k1} ${s} 0 ${s - r + k1} 0 ${s - r}`,
    `V ${r}`,
    `C 0 ${r - k1} ${r - k1} 0 ${r} 0`,
    "Z",
  ]
  return p.join(" ")
}

interface BrandMarkProps extends Omit<React.SVGProps<SVGSVGElement>, "variant"> {
  variant?: BrandMarkVariant
  /** Размер в px (квадрат). */
  size?: number
  /** Показать подпись «Trikern» рядом. */
  withWordmark?: boolean
  /** Подпись справа (если withWordmark). */
  wordmark?: string
  /** Классы для подписи. */
  wordmarkClassName?: string
}

function BrandMark({
  variant = "brand",
  size = 40,
  withWordmark = false,
  wordmark = "Trikern",
  className,
  wordmarkClassName,
  ...props
}: BrandMarkProps) {
  const surface = SURFACES[variant]
  const id = React.useId()
  const glyph = (
    <g fill={surface.fg}>
      {/* Три луча по 120° из общего центра — «Y» из брендбука.
          Один луч (вверх) и два его поворота; капсулы со скруглёнными концами.
          Прежняя версия поворачивала боковые плечи на ±2.15°, то есть почти
          горизонтально, — вместо «Y» получалась «T» с наплывом. */}
      {GLYPH_ARMS.map((rotate) => (
        <rect
          key={rotate}
          x={GLYPH.center - GLYPH.thickness / 2}
          y={GLYPH.center - GLYPH.length}
          width={GLYPH.thickness}
          height={GLYPH.length}
          rx={GLYPH.thickness / 2}
          transform={rotate ? `rotate(${rotate} ${GLYPH.center} ${GLYPH.center})` : undefined}
        />
      ))}
    </g>
  )

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={withWordmark ? undefined : wordmark}
      aria-hidden={withWordmark ? true : undefined}
      data-slot="brand-mark"
      data-variant={variant}
      className={cn("shrink-0", className)}
      {...props}
    >
      {surface.bg !== "transparent" && (
        <path d={squirclePath(100, 18, 0.6)} fill={surface.bg} />
      )}
      {surface.ring && (
        <path
          d={squirclePath(100, 18, 0.6)}
          fill="none"
          stroke={surface.ring}
          strokeWidth="1"
        />
      )}
      {variant === "outline" && (
        <path
          d={squirclePath(100, 18, 0.6)}
          fill="none"
          stroke={surface.fg}
          strokeWidth="2"
        />
      )}
      {variant === "outline" ? (
        <g fill="none" stroke={surface.fg} strokeWidth="2">
          {GLYPH_ARMS.map((rotate) => (
            <rect
              key={rotate}
              x={GLYPH.center - GLYPH.thickness / 2}
              y={GLYPH.center - GLYPH.length}
              width={GLYPH.thickness}
              height={GLYPH.length}
              rx={GLYPH.thickness / 2}
              transform={rotate ? `rotate(${rotate} ${GLYPH.center} ${GLYPH.center})` : undefined}
            />
          ))}
        </g>
      ) : (
        glyph
      )}
      {/* служебный id оставлен для будущих масок/градиентов */}
      <title hidden id={`${id}-title`}>{wordmark}</title>
    </svg>
  )

  if (!withWordmark) return svg

  return (
    <span data-slot="brand-lockup" className="inline-flex items-center gap-[0.6em]">
      {svg}
      <span
        data-slot="brand-wordmark"
        className={cn(
          "font-heading font-extrabold tracking-tight leading-none",
          variant === "light" && "text-ink",
          variant === "dark" && "text-on-dark",
          variant === "brand" && "text-foreground",
          wordmarkClassName
        )}
      >
        {wordmark}
      </span>
    </span>
  )
}

export { BrandMark, squirclePath, SURFACES as BRAND_MARK_SURFACES }
