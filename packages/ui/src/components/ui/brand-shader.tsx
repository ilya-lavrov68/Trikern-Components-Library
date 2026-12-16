"use client"

import * as React from "react"
import type { GradientConfig } from "hazeglow"

import { cn } from "../../lib/utils"

/**
 * BrandShader — градиентный фон бренда.
 *
 * **За шейдеры отвечает hazeglow, не мы.** Свой GLSL не пишем и не
 * поддерживаем: пакет `hazeglow` рисует на WebGL2 по JSON-конфигу —
 * форма, палитра, зерно и медленное движение, смешивание в Oklab, ~13 КБ.
 * Здесь — только обёртка: она держит стабильный API (`intro`, `emphasize`),
 * чтобы страницы не зависели от деталей библиотеки.
 *
 * **Конфиг задаёт владелец в [генераторе hazeglow](https://hazeglow.dev/generator).**
 * В коде он лежит как есть — share-строкой из ссылки `#c=…`. Это единственный
 * источник конфига: поля руками не пишутся (hazeglow: «pick a config, don't
 * write one field by field»). Строка декодируется как JSON, а WebGL-движок
 * загружается отдельно — статичный CSS-фолбэк не тянет код шейдера в стартовый
 * модуль. Нужен другой градиент — собрать его в генераторе и заменить строку.
 *
 * Размер канваса, DPR, пауза вне экрана и `prefers-reduced-motion` — забота
 * hazeglow (ResizeObserver + DPR ≤ 2 внутри пакета); обёртка в это не лезет.
 *
 * Если WebGL2 недоступен или его запуск падает — CSS-приближение из токенов
 * `--shader-*` продолжает медленно дрейфовать, если пользователь не отключил
 * движение и шейдер не поставлен на паузу. При `themeBackground` фон и в CSS,
 * и в WebGL берётся из текущего `--background`. Палитра совпадает с конфигом,
 * что проверяет тест. Контент никогда не оказывается на пустом фоне.
 */

export interface BrandShaderHandle {
  /** Перезапустить появление. */
  intro: () => void
  /** Встряхнуть: движение на короткое время ускоряется. */
  emphasize: () => void
}

interface BrandShaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Интенсивность зерна 0..1 (по умолчанию — как в конфиге генератора). */
  grain?: number
  /** Скорость движения 0..2 (0 — статичная картинка). */
  speed?: number
  /** Фон приложения: фиксирует канвас на весь экран. */
  background?: boolean
  /** Подставить текущий токен --background вместо фиксированного фона конфига. */
  themeBackground?: boolean
  /** Стартовать с появления. */
  introOnMount?: boolean
  /** Не создавать WebGL-канвас: показать статичный CSS-фолбэк. */
  paused?: boolean
}

/**
 * Share-строка из https://hazeglow.dev/generator#c=… — конфиг владельца:
 * форма blob, палитра из шести цветов (от глубокого синего до розового),
 * чёрный фон, зерно 0.312, drift, скорость 1. Это исходные данные, а не
 * код: не править руками — только заменить строкой из генератора.
 */
const HAZEGLOW_SHARE =
  "eyJ2ZXJzaW9uIjoxLCJzZWVkIjoxMDUwNzgxMDcwLCJzaGFwZSI6ImJsb2IiLCJjZW50ZXIiOlswLjQ5LDAuNTY1XSwic2l6ZSI6WzAuOTU1LDAuOTI4XSwicm91bmRuZXNzIjowLjM3OCwic29mdG5lc3MiOjAuNTU1LCJyb3RhdGlvbiI6MCwicmFtcERpcmVjdGlvbiI6MC45NzMsImFuZ2xlIjoyNzIsIndhcnAiOjAuMDI1LCJ3YXJwU2NhbGUiOjEuNTg4LCJwYWxldHRlIjpbIiMwNTBlN2EiLCIjMTIzMmUwIiwiIzJhNTJmMCIsIiM4ZjljZjQiLCIjNDc1NGZmIiwiI2U1OWNmNCJdLCJiYWNrZ3JvdW5kIjoiIzAwMDAwMCIsIm1lc2giOltdLCJncmFpbiI6MC4zMTIsIm1vdGlvbiI6ImRyaWZ0Iiwic3BlZWQiOjEsImxvb3AiOjAsImhvdmVyIjowLCJob3Zlck1vZGUiOiJwdXNoIiwiZWZmZWN0Ijoibm9uZSIsImVmZmVjdFNpemUiOjI0LCJlZmZlY3RBbW91bnQiOjAuNX0"

/** Декодируем URL-safe Base64 без импорта WebGL-пакета на статичных фонах. */
function decodeShareConfig(encoded: string): GradientConfig {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/")
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")
  return JSON.parse(atob(padded)) as GradientConfig
}

const BRAND_CONFIG: GradientConfig = decodeShareConfig(HAZEGLOW_SHARE)
const LazyHazeglow = React.lazy(() =>
  import("hazeglow").then(({ Hazeglow }) => ({ default: Hazeglow })),
)

class ShaderFallbackBoundary extends React.Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.hasError ? null : this.props.children
  }
}

const BrandShader = React.forwardRef<BrandShaderHandle, BrandShaderProps>(function BrandShader(
  {
    grain = BRAND_CONFIG.grain,
    speed = BRAND_CONFIG.speed,
    background = false,
    themeBackground = false,
    introOnMount = true,
    paused = false,
    className,
    style,
    ...props
  },
  ref,
) {
  // Сколько раз конфиг пересоздавали — по нему перезапускаем canvas
  const [runId, setRunId] = React.useState(0)
  const [unsupported, setUnsupported] = React.useState(false)

  const safeGrain = Number.isFinite(grain) ? Math.min(1, Math.max(0, grain)) : BRAND_CONFIG.grain
  const safeSpeed = Number.isFinite(speed) ? Math.min(2, Math.max(0, speed)) : BRAND_CONFIG.speed
  const config = React.useMemo<GradientConfig>(
    () => ({
      ...BRAND_CONFIG,
      background: themeBackground ? "var(--background)" : BRAND_CONFIG.background,
      grain: safeGrain,
      speed: paused ? 0 : safeSpeed,
      motion: paused || safeSpeed === 0 ? "none" : BRAND_CONFIG.motion,
    }),
    [safeGrain, safeSpeed, paused, themeBackground],
  )

  const fallbackBackground = themeBackground ? "var(--background)" : "var(--shader-bg)"

  const handleUnsupported = React.useCallback(() => setUnsupported(true), [])

  React.useImperativeHandle(ref, () => ({
    intro() {
      setRunId((n) => n + 1)
    },
    emphasize() {
      setRunId((n) => n + 1)
    },
  }))

  // introOnMount включается один раз: это и есть первый кадр
  const [hasMounted, setHasMounted] = React.useState(!introOnMount)
  React.useEffect(() => setHasMounted(true), [])

  return (
    <div
      data-slot="brand-shader"
      data-background={background || undefined}
      className={cn(
        background
          ? "pointer-events-none fixed inset-0 -z-10"
          : "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className,
      )}
      aria-hidden="true"
      {...props}
    >
      {/*
       * CSS-градиент остаётся под канвасом и не замирает на устройствах без
       * WebGL2: медленный drift реализован только transform-анимацией. Пауза
       * и prefers-reduced-motion оставляют тот же градиент неподвижным.
       */}
      <div
        data-slot="brand-shader-fallback"
        data-animated={unsupported && !paused && safeSpeed > 0 ? "true" : undefined}
        className="brand-shader-fallback absolute -inset-[18%]"
        style={{
          backgroundColor: fallbackBackground,
          backgroundImage: [
            "radial-gradient(ellipse at 24% 68%, var(--shader-1) 0%, transparent 48%)",
            "radial-gradient(ellipse at 76% 30%, var(--shader-6) 0%, transparent 46%)",
            "radial-gradient(ellipse at 54% 52%, var(--shader-3) 0%, transparent 62%)",
            `linear-gradient(135deg, ${fallbackBackground} 0%, var(--shader-2) 54%, var(--shader-5) 100%)`,
          ].join(", "),
        }}
        aria-hidden="true"
      />
      {!paused && !unsupported && hasMounted ? (
        <React.Suspense fallback={null}>
          <ShaderFallbackBoundary key={runId} onError={handleUnsupported}>
            <LazyHazeglow
              config={config}
              onUnsupported={handleUnsupported}
              className={cn(
                "h-full w-full",
                // Появление: фон проявляется, а не «включается» рывком
                "animate-in fade-in duration-[var(--motion-slow)] ease-[var(--ease-brand)]",
                "motion-reduce:animate-none",
              )}
              style={style}
            />
          </ShaderFallbackBoundary>
        </React.Suspense>
      ) : null}
    </div>
  )
})

export { BrandShader, BRAND_CONFIG as BRAND_SHADER_CONFIG }
export type { GradientConfig as BrandShaderConfig }
