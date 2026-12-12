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

const VARIANTS: BrandMarkVariant[] = ["brand", "dark", "light", "mono", "outline"]

export default function BrandPage() {
  const shaderRef = React.useRef<BrandShaderHandle>(null)
  const [introKey, setIntroKey] = React.useState(0)

  return (
    <div className="grid gap-6">
      <PageHeader title="Бренд" hint="Логотип-сквиркл, WebGL2-шейдер, секция с glass-плашкой" />

      <Demo title="BrandMark" note="5 поверхностей · векторный, без растра" code={`<BrandMark variant="brand" size={48} />`}>
        <div className="grid gap-6">
          <div className="flex flex-wrap items-end gap-6">
            {VARIANTS.map((v) => (
              <div key={v} className="flex flex-col items-center gap-2">
                <div className="rounded-[var(--radius-control)] border border-border/50 bg-muted/40 p-3">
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
            <Separator orientation="vertical" className="h-16" />
            <BrandMark variant="brand" size={40} withWordmark wordmarkClassName="font-heading font-bold text-xl tracking-tight" />
          </div>
        </div>
      </Demo>

      <Demo
        title="BrandShader"
        note="WebGL2 · instanced-полосы · пауза вне вьюпорта"
        code={`const ref = useRef<BrandShaderHandle>(null)\n<BrandShader ref={ref} introOnMount />\nref.current?.emphasize()`}
      >
        <div className="grid gap-4">
          <div className="relative h-64 overflow-hidden rounded-[var(--radius-item)]">
            <BrandShader key={introKey} className="z-0" introOnMount />
            <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 text-white">
              <span className="font-heading text-2xl font-bold drop-shadow">Живой шейдер</span>
              <span className="text-sm text-white/70">gradient · grain · intro</span>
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
