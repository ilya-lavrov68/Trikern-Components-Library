"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { BrandShader, type BrandShaderHandle } from "./brand-shader"

/**
 * BrandSection — секция с градиентным фоном бренда.
 *
 * Композиция: BrandShader (hazeglow) на заднем слое, контент в стеклянной
 * плашке. Контент всегда читается: плашка полупрозрачная тёмная, а не
 * «стекло ради стекла».
 */
interface BrandSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Стеклянная плашка поверх градиента. */
  glass?: boolean
  /** Показать только фон, без контента. */
  bare?: boolean
  /** Запускать intro при появлении. */
  intro?: boolean
}

const BrandSection = React.forwardRef<HTMLDivElement, BrandSectionProps>(function BrandSection(
  { glass = true, bare = false, intro = true, className, children, ...props },
  forwardedRef
) {
  const shaderRef = React.useRef<BrandShaderHandle | null>(null)

  return (
    <section
      ref={forwardedRef}
      data-slot="brand-section"
      className={cn("relative isolate overflow-hidden", className)}
      {...props}
    >
      <BrandShader ref={shaderRef} className="z-0" introOnMount={intro} />
      {!bare && (
        <div
          data-slot="brand-section-content"
          className={cn(
            "relative z-10",
            glass &&
              "mx-auto my-10 w-[min(92%,72rem)] rounded-[var(--radius-panel)] border border-white/15 bg-black/20 p-6 backdrop-blur-md sm:p-10"
          )}
        >
          {children}
        </div>
      )}
    </section>
  )
})

export { BrandSection }
