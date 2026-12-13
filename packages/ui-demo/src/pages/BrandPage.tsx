import * as React from "react"

import {
  BrandMark,
  BrandSection,
  BrandShader,
  Button,
  Separator,
  type BrandShaderHandle,
  type BrandMarkVariant,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

/** Только исходники дизайнера. Фолбэки (brand/dark/light/mono/outline) —
 *  временная геометрия на случай пустого brand/logo; показывать их рядом
 *  с настоящим логотипом значит путать. */
const VARIANTS: BrandMarkVariant[] = ["original", "black", "white"]

export default function BrandPage() {
  const shaderRef = React.useRef<BrandShaderHandle>(null)
  const [introKey, setIntroKey] = React.useState(0)

  return (
    <div className="grid gap-6">
      <PageHeader title="Бренд" hint="Логотип дизайнера, WebGL2-бумага, секция с glass-плашкой" />

      <Demo title="BrandMark" note="3 варианта дизайнера · SVG как есть, без перерисовки" code={`<BrandMark variant="original" size={48} />\n<BrandMark variant="white" size={48} />`}>
        <div className="grid gap-6">
          <div className="flex flex-wrap items-end gap-6">
            {VARIANTS.map((v) => (
              <div key={v} className="flex flex-col items-center gap-2">
                <div
                  className={
                    v === "white"
                      ? "rounded-[var(--radius-control)] border border-border/50 bg-[var(--surface-container-high)] p-3"
                      : "rounded-[var(--radius-control)] border border-border/50 bg-muted/40 p-3"
                  }
                >
                  <BrandMark variant={v} size={56} />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{v}</span>
              </div>
            ))}
          </div>
          <Separator />
          <div className="flex flex-wrap items-center gap-6">
            {[24, 32, 48, 64, 96].map((size) => (
              <div key={size} className="flex flex-col items-center gap-1">
                <BrandMark size={size} />
                <span className="text-[11px] text-muted-foreground">{size}px</span>
              </div>
            ))}

          </div>
        </div>
      </Demo>

      <Demo
        title="BrandShader"
        note="WebGL2 · плотная бумага: domain warp + две октавы зерна"
        code={`const ref = useRef<BrandShaderHandle>(null)\n<BrandShader ref={ref} introOnMount />\nref.current?.emphasize()`}
      >
        <div className="grid gap-4">
          <div className="relative h-64 overflow-hidden rounded-[var(--radius-item)]">
            <BrandShader key={introKey} className="z-0" introOnMount />
            <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 text-white">
              <span className="font-heading text-2xl font-bold drop-shadow">Живой шейдер</span>
              <span className="text-sm text-white/70">paper grain · domain warp · intro</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => shaderRef.current?.intro()}>
              intro()
            </Button>
            <Button variant="outline" size="sm" onClick={() => shaderRef.current?.emphasize()}>
              emphasize()
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setIntroKey((k) => k + 1)}>
              Перезапустить intro
            </Button>
          </div>
          <div className="hidden">
            {/* отдельный экземпляр для императивных вызовов */}
            <BrandShader ref={shaderRef} introOnMount={false} />
          </div>
        </div>
      </Demo>

      <Demo title="BrandSection" note="шейдер + glass-плашка" code={`<BrandSection glass intro>…</BrandSection>`}>
        <BrandSection className="rounded-[var(--radius-item)]" intro={false}>
          <div className="grid gap-3">
            <BrandMark size={48} />
            <h3 className="font-heading text-2xl font-bold text-white">Секция с шейдером на фоне</h3>
            <p className="max-w-md text-sm text-white/70">
              Контент сидит на стеклянной плашке с backdrop-blur. Проп <code className="font-mono">bare</code> убирает
              плашку — остаётся только фон.
            </p>
          </div>
        </BrandSection>
      </Demo>
    </div>
  )
}
