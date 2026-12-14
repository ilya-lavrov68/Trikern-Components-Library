import * as React from "react"

import { cn } from "../../lib/utils"

/** Общая ширина полотна — одна для всех блоков. */
export const BLOCK_CONTAINER = "mx-auto w-full max-w-7xl px-5 sm:px-8" as const

/** Общая поверхность блока-«плашки»: карточка с кромкой и радиусом панели. */
export const BLOCK_PANEL = "rounded-[var(--radius-panel)] border border-border bg-card" as const
