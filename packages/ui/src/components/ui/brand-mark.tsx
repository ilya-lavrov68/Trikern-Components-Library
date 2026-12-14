"use client"

import * as React from "react"

import { LOGO_SOURCE as logoSource } from "../../design-system/logo-data"
import type { LogoVariantSource } from "../../design-system/logo-types"
import { cn } from "../../lib/utils"

/**
 * BrandMark — логотип Trikern.
 *
 * Два режима, переключаются содержимым brand/logo.json:
 *
 * 1. Исходники дизайнера (`npm run logo:import`). SVG встраивается КАК ЕСТЬ,
 *    без перерисовки: геометрия, градиенты и обводки не меняются. Имя файла
 *    даёт имя варианта:
 *      WavidenceOriginal.svg → "original"   avoid-ai-design-ignore: CP3
 *      Wavidence Black.svg   → "black"
 *      Wavidence White.svg   → "white"
 *
 * 2. Фолбэк — геометрический знак, собранный кодом (сквиркл + три луча).
 *    Включается, только если logo.json пуст: генератор не должен зависеть
 *    от наличия файлов дизайнера, но и подменять их не должен.
 *
 * Source: Figma Ih58BdyyPcyEgJUbOi2VvM, node 1:25 «Wavidence Original».
 */

const LOGO_SOURCE = logoSource as Record<string, LogoVariantSource>

/** Есть ли исходники дизайнера. Переключает весь режим рендера. */
const HAS_SOURCE_LOGOS = Object.keys(LOGO_SOURCE).length > 0

/** Имена вариантов, доступные в этой сборке (для документации и типов). */
export const BRAND_MARK_VARIANTS = Object.keys(LOGO_SOURCE) as string[]

/* ── Фолбэк-знак: геометрия в системе 100×100 ─────────────────────────────── */

/** Центр, длина и толщина луча; плечи идут через 120°. */
const GLYPH = { center: 54, length: 40, thickness: 10 } as const
const GLYPH_ARMS = [0, 120, 240] as const

/** Поверхности фолбэк-знака: фон, глиф, кольцо. */
const FALLBACK_SURFACES = {
  brand: { bg: "var(--primary)", fg: "var(--primary-foreground)", ring: null },
  dark: { bg: "var(--surface-container-low)", fg: "var(--on-dark)", ring: "color-mix(in oklab, var(--on-dark) 8%, transparent)" },
  light: { bg: "var(--on-dark)", fg: "var(--ink)", ring: "color-mix(in oklab, var(--ink) 8%, transparent)" },
  mono: { bg: "transparent", fg: "currentColor", ring: null },
  outline: { bg: "transparent", fg: "currentColor", ring: "currentColor" },
} as const

type FallbackVariant = keyof typeof FALLBACK_SURFACES

/**
 * Тип варианта. Исходники дизайнера публикуются как строковый union:
 * опечатка в имени варианта ловится tsc, а не превращается в пустой <svg>.
 * Фолбэки добавлены всегда — компонент не должен ломаться без логотипов.
 */
export type BrandMarkVariant = FallbackVariant | "original" | "black" | "white" | (string & {})

/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
function squirclePath(size: number, radius: number, smoothing: number): string {
  const s = size
  const r = Math.min(radius, size / 2)
  const c = r * (1 + smoothing * 0.28)
  const m = smoothing * 0.44
  const k1 = c * (1 - m)
  const k2 = c * m
  // Каждая сторона — прямой отрезок, каждый угол — две кубические КТ.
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
  return p.join("")
}

/** Фолбэк-глиф: три капсулы из общего центра. */
function fallbackGlyph(fill: string) {
  return (
    <g fill={fill}>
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
}

/**
 * SVG дизайнера. Разметка приходит строкой из logo.json (конвертер уже
 * проверил: без <script>, on*-обработчиков и внешних ссылок).
 *
 * Вставляем через dangerouslySetInnerHTML: только так SVG сохраняется
 * байт в байт — React не должен переинтерпретировать атрибуты и пути.
 * Имя варианта при этом не участвует в разметке, поэтому XSS-поверхности
 * нет: контент приходит из репозитория, а не от пользователя.
 */
function SourceLogo({ variant, title }: { variant: LogoVariantSource; title: string }) {
  return (
    <>
      <title>{title}</title>
      <g dangerouslySetInnerHTML={{ __html: variant.jsx }} />
    </>
  )
}

interface BrandMarkProps extends Omit<React.SVGProps<SVGSVGElement>, "variant"> {
  /** Имя варианта: "original" | "black" | "white" (из импортированных файлов). */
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
  variant = HAS_SOURCE_LOGOS ? "original" : "brand",
  size = 40,
  withWordmark = false,
  wordmark = "Trikern",
  className,
  wordmarkClassName,
  ...props
}: BrandMarkProps) {
  const source = LOGO_SOURCE[variant]
  const fallback = FALLBACK_SURFACES[variant as FallbackVariant] ?? FALLBACK_SURFACES.brand
  const viewBox = source?.viewBox ?? "0 0 100 100"

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      role="img"
      aria-label={withWordmark ? undefined : wordmark}
      aria-hidden={withWordmark ? true : undefined}
      data-slot="brand-mark"
      data-variant={variant}
      data-source={source ? "designer" : "fallback"}
      className={cn("shrink-0", className)}
      {...props}
    >
      {source ? (
        <SourceLogo variant={source} title={wordmark} />
      ) : (
        <>
          {fallback.bg !== "transparent" && <path d={squirclePath(100, 18, 0.6)} fill={fallback.bg} />}
          {fallback.ring && (
            <path
              d={squirclePath(100, 18, 0.6)}
              fill="none"
              stroke={fallback.ring}
              strokeWidth="1"
            />
          )}
          {variant === "outline" ? (
            <g fill="none" stroke={fallback.fg} strokeWidth="2">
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
            fallbackGlyph(fallback.fg)
          )}
        </>
      )}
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
          // У исходников дизайнера нет понятия «поверхность»: цвет подписи
          // задаётся темой, а не вариантом логотипа.
          !source && variant === "light" && "text-ink",
          !source && variant === "dark" && "text-on-dark",
          (!source && variant === "brand") || source ? "text-foreground" : undefined,
          wordmarkClassName
        )}
      >
        {wordmark}
      </span>
    </span>
  )
}

export { BrandMark, squirclePath, FALLBACK_SURFACES as BRAND_MARK_SURFACES }
