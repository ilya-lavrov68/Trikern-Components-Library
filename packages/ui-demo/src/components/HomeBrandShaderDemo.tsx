import * as React from "react"
import {
  Badge,
  BrandMark,
  BrandShader,
  CardTitle,
} from "@trikern/ui"

import { DemoOverlayOpenContext } from "../lib/overlay-context"
import { ResizableCodePreview } from "../lib/ui"

const GRADIENT_CODE = `import { BrandShader, BrandMark } from "@trikern/ui"

<div className="relative overflow-hidden">
  <BrandShader />
  <BrandMark variant="white" size={32} />
</div>`

export default function HomeBrandShaderDemo() {
  const isOverlayOpen = React.useContext(DemoOverlayOpenContext)

  return (
    <>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <CardTitle className="text-small">Фирменный фон</CardTitle>
          <p className="mt-1 text-micro text-muted-foreground">
            На широком экране оба блока видны рядом; на телефоне переключайтесь между вкладками
          </p>
        </div>
        <Badge variant="outline" className="shrink-0">BrandShader</Badge>
      </div>
      <div className="min-w-0 px-3 pb-3 sm:px-4 sm:pb-4">
        <ResizableCodePreview
          className="h-[22rem]"
          filename="BrandShader.tsx"
          code={GRADIENT_CODE}
          preview={(
            <div className="relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-[var(--radius-item)] bg-black p-5">
              <BrandShader paused={isOverlayOpen} className="z-0" />
              <div className="relative z-10 flex items-center justify-between gap-3">
                <BrandMark variant="white" size={30} />
                <Badge variant="on-strong">Hazeglow</Badge>
              </div>
              <div className="relative z-10">
                <h3 className="font-heading text-h3 font-bold text-white">Форма и цвет</h3>
                <p className="mt-1 max-w-xs text-micro text-white/80">
                  Настоящий брендовый шейдер, а не статичная картинка.
                </p>
              </div>
            </div>
          )}
        />
      </div>
    </>
  )
}
