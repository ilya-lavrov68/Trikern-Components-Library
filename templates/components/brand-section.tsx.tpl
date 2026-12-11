"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { BrandShader, type BrandShaderHandle } from "@/components/ui/brand-shader"

/**
 * BrandSection — секция с живым shimmer-фоном.
 *
 * Композиция: BrandShader на заднем слое, контент в стеклянной плашке.
 * `emphasis` — перемотка волны (как Emphasize в Helium Prism).
 */
interface BrandSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Стеклянная плашка поверх шейдера. */
  glass?: boolean
  /** Показать шейдер только на фоне секции, без контента. */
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
              "mx-auto my-10 w-[min(92%,72rem)] rounded-[var(--radius-panel)] border border-white/10 bg-black/35 p-6 backdrop-blur-xl sm:p-10"
          )}
        >
          {children}
        </div>
      )}
    </section>
  )
})

/** Императивный ре-фаеринг: `<BrandSection emphasisOnClick>` не нужен — используйте ref на BrandShader. */
export { BrandSection }
