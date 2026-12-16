import * as React from "react"

import { BrandMark, Button, CodeBlock, Separator, type BrandMarkVariant } from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"
import { navigate } from "../lib/routing"

/** Только исходники дизайнера: фолбэки не подменяют фирменную графику. */
const VARIANTS: BrandMarkVariant[] = ["original", "black", "white"]

const SHADER_CODE = `import { BrandShader } from "@trikern/ui"

<BrandShader introOnMount />`

const SECTION_CODE = `import { BrandSection } from "@trikern/ui"

<BrandSection glass intro>
  <h2>Заголовок секции</h2>
</BrandSection>`

export default function BrandPage() {
  return (
    <div className="grid gap-8">
      <PageHeader title="Бренд" hint="Логотип дизайнера и правила его применения" />

      <Demo title="BrandMark" note="исходники дизайнера: SVG как есть, без перерисовки">
        <div className="grid gap-8">
          <div className="flex flex-wrap items-end gap-6">
            {VARIANTS.map((variant) => (
              <div key={variant} className="flex flex-col items-center gap-2">
                <div
                  className={
                    variant === "white"
                      ? "rounded-[var(--radius-control)] border border-border/50 bg-[var(--surface-container-high)] p-3"
                      : "rounded-[var(--radius-control)] border border-border/50 bg-muted/40 p-3"
                  }
                >
                  <BrandMark variant={variant} size={56} />
                </div>
                <span className="font-mono text-micro text-muted-foreground">{variant}</span>
              </div>
            ))}
          </div>
          <Separator />
          <div className="flex flex-wrap items-center gap-6">
            {[24, 32, 48, 64, 96].map((size) => (
              <div key={size} className="flex flex-col items-center gap-1">
                <BrandMark size={size} />
                <span className="text-nano text-muted-foreground">{size}px</span>
              </div>
            ))}
          </div>
        </div>
      </Demo>

      <Demo
        title="BrandShader и BrandSection"
        note="API остаётся доступен; визуальный эффект намеренно не отображается на этой странице"
      >
        <div className="grid gap-5">
          <div className="grid gap-1.5">
            <h2 className="text-small font-semibold">Градиент в контексте</h2>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              Шейдер можно подключить как самостоятельный фон или как часть секции с контентом. Чтобы страница бренда оставалась спокойной и концентрировалась на исходном логотипе, живое превью здесь не рендерится.
            </p>
            <p className="text-micro text-muted-foreground">Живой пример с перетаскиваемой границей Preview / Code находится на главной витрины.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <CodeBlock code={SHADER_CODE} filename="BrandShader.tsx" language="tsx" />
            <CodeBlock code={SECTION_CODE} filename="BrandSection.tsx" language="tsx" />
          </div>
          <Button variant="outline" className="w-fit" onClick={() => navigate("home")}>
            Перейти к живому примеру
          </Button>
        </div>
      </Demo>
    </div>
  )
}
