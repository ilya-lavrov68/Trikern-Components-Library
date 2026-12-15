"use client"

import * as React from "react"
import { Hazeglow, decodeConfig, parseConfig, type GradientConfig } from "hazeglow"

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
 * В коде он лежит как есть — share-строкой из ссылки `#c=…`, и
 * разворачивается `decodeConfig` из самого пакета. Поля руками не пишутся
 * (hazeglow: «pick a config, don't write one field by field»): нужен другой
 * градиент — собрать в генераторе и заменить строку. Так же его можно
 * открыть в генераторе обратно: `encodeConfig(конфиг)` возвращает ту же строку.
 *
 * Размер канваса, DPR, пауза вне экрана и `prefers-reduced-motion` — забота
 * hazeglow (ResizeObserver + DPR ≤ 2 внутри пакета); обёртка в это не лезет.
 *
 * Если WebGL2 недоступен — рисуем приближение обычным CSS из токенов
 * `--shader-*`; при `themeBackground` фон и в CSS, и в WebGL берётся из
 * текущего `--background`. Палитра совпадает с конфигом, что проверяет тест.
 * Контент никогда не оказывается на пустом фоне.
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
  /** Не рендерить (для SSR-снапшотов и тестов). */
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

/** Базовый конфиг: то, что развернулось из share-строки (parseConfig не бросает). */
const BRAND_CONFIG: GradientConfig = parseConfig(decodeConfig(HAZEGLOW_SHARE))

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

  const config = React.useMemo(
    () =>
      parseConfig({
        ...BRAND_CONFIG,
        background: themeBackground ? "var(--background)" : BRAND_CONFIG.background,
        grain,
        speed: paused ? 0 : speed,
        motion: paused || speed === 0 ? "none" : BRAND_CONFIG.motion,
      }),
    [grain, speed, paused, themeBackground],
  )

  const fallbackBackground = themeBackground ? "var(--background)" : "var(--shader-bg)"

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
      {unsupported || paused ? (
        // Приближение градиента генератора: рампа почти линейная
        // (rampDirection 0.973) вдоль угла 272°, от чёрного фона через
        // палитру конфига к розовому блику. Форму blob и зерно CSS не
        // повторяет — это только подстраховка без WebGL2.
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${fallbackBackground} 0%, var(--shader-1) 10%, var(--shader-2) 26%, var(--shader-3) 46%, var(--shader-4) 64%, var(--shader-5) 82%, var(--shader-6) 100%)`,
          }}
          aria-hidden
        />
      ) : null}
      {!paused && hasMounted ? (
        <Hazeglow
          key={runId}
          config={config}
          onUnsupported={() => setUnsupported(true)}
          className={cn(
            "h-full w-full",
            // Появление: фон проявляется, а не «включается» рывком
            "animate-in fade-in duration-[var(--motion-slow)] ease-[var(--ease-brand)]",
            "motion-reduce:animate-none",
            unsupported && "hidden",
          )}
          style={style}
        />
      ) : null}
    </div>
  )
})

export { BrandShader, BRAND_CONFIG as BRAND_SHADER_CONFIG }
export type { GradientConfig as BrandShaderConfig }
