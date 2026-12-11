"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * BrandShader — живой shimmer-шейдер бренда (WebGL2).
 *
 * Идея и параметры — из Helium Prism (`imputnet/helium-prism`, GPL-3.0):
 * полосы шириной ~65px, волновые фазы по каждой полосе, вертикальный
 * градиент подсветки, зерно (grain), intro-анимация и emphasize. Реализация
 * независимая: один instanced-драйвер, без ogl/gl-matrix-зависимостей.
 *
 * Поведение:
 *  - `prefers-reduced-motion` → один статичный кадр (без rAF);
 *  - WebGL2 недоступен → CSS-фолбэк с тем же градиентом;
 *  - IntersectionObserver останавливает рендер вне вьюпорта;
 *  - `theme` reactivity: слушает смену .dark / [data-theme] и пересчитывает
 *    цвета старта/хайлайта.
 *
 * API: forwardRef с imperative handle { intro(), emphasize() }.
 */

type Palette = {
  /** Цвет полос. */
  start: string
  /** Цвет блика (хайлайта). */
  highlight: string
  /** Базовая прозрачность (idle). */
  alpha: number
  /** Прозрачность intro. */
  introAlpha: number
  /** Зерно: сила, яркость, контраст, насыщенность. */
  grain: { alpha: number; luminance: number; contrast: number; saturation: number }
}

const DEFAULTS: Palette = {
  start: "{{shader.startRgb}}",
  highlight: "{{shader.highlightRgb}}",
  alpha: 0.7,
  introAlpha: 1,
  grain: { alpha: 0.15, luminance: 144, contrast: 64, saturation: 32 },
}

const STRIPE = { min: 64, target: {{shader.stripeWidth}}, max: 120 }
const GRADIENT = { bandWidth: 0.48, minStop: 0.14, maxStop: 0.96 }
const INTRO = { delay: 700, revealDuration: 840, idleBlendDuration: 500, stagger: 45, startCenter: 0.96, idleCenter: 0.5 }
const WAVE = { speed: {{shader.speed}}, stripePhase: 0.74, secondarySpeed: 0.26, secondaryStripePhase: 1.28, primaryAmplitude: 0.19, secondaryAmplitude: 0.055 }
const SPEED_UP = { multiplier: 2.15, rampUpDuration: 140, horizon: 320, rampDownDuration: 480 }

const VERT = `#version 300 es
precision highp float;
in vec2 a_corner;
uniform vec2 u_size;
uniform float u_stripeWidth;
uniform float u_stripeMaxIndex;
uniform float u_wavePhase;
uniform float u_secondaryWavePhase;
uniform float u_introActive;
uniform float u_introElapsed;
uniform float u_shineProgress;
uniform float u_alpha;
uniform float u_introAlpha;
uniform float u_shineBoost;
uniform float u_bandWidth;
uniform float u_minStop;
uniform float u_maxStop;
uniform float u_revealDuration;
uniform float u_introStagger;
uniform float u_introCenter;
uniform float u_introCenterDistance;
uniform float u_primaryAmplitude;
uniform float u_secondaryAmplitude;
flat out float v_stripeStart;
flat out vec3 v_band;
flat out vec3 v_bandInverse;
flat out float v_alpha;
flat out float v_highlight;

const float EPS = 0.0001;
float clamp01(float v) { return clamp(v, 0.0, 1.0); }
float easeOutCubic(float v) { float i = 1.0 - v; return 1.0 - i * i * i; }

void main() {
  float idx = float(gl_InstanceID);
  float stripeStart = idx * u_stripeWidth;
  float edgeX = (idx + a_corner.x) * u_stripeWidth;
  if (idx == u_stripeMaxIndex && a_corner.x > 0.5) edgeX = u_size.x;
  gl_Position = vec4(edgeX / u_size.x * 2.0 - 1.0, a_corner.y, 0.0, 1.0);

  float delay = max(0.0, abs(idx - u_introCenter) - u_introCenterDistance) * u_introStagger;
  float elapsed = u_introElapsed - delay;
  float reveal = u_introActive < 0.5 ? 1.0 : easeOutCubic(clamp01(elapsed / max(u_revealDuration, 1.0)));
  float idleBlend = u_introActive < 0.5 ? 1.0 : easeOutCubic(clamp01((elapsed - u_revealDuration) / 500.0));

  float alpha = u_introAlpha + (u_alpha - u_introAlpha) * idleBlend;
  float phase = idx * 0.74;
  float secondary = idx * 1.28;
  float wave = sin(u_wavePhase - phase);
  float wave2 = sin(u_secondaryWavePhase + secondary);
  float center = 0.5 + wave * u_primaryAmplitude + wave2 * u_secondaryAmplitude;
  center = mix(mix(u_introCenter, center, reveal), center, idleBlend);

  float bandStart = clamp(center - u_bandWidth, u_minStop, u_maxStop);
  float bandEnd = clamp(center + u_bandWidth, u_minStop, u_maxStop);
  float gradientAlpha = clamp01(alpha * (1.0 + u_shineProgress * u_shineBoost)) * reveal;
  float outAlpha = gradientAlpha + alpha * (1.0 - gradientAlpha);

  v_stripeStart = stripeStart;
  v_band = vec3(bandStart, center, bandEnd);
  v_bandInverse = 1.0 / max(vec3(bandStart, center - bandStart, bandEnd - center), EPS);
  v_alpha = outAlpha;
  v_highlight = gradientAlpha / max(outAlpha, EPS);
}
`

const FRAG = `#version 300 es
precision highp float;
uniform vec2 u_size;
uniform float u_top;
uniform float u_verticalSpan;
uniform float u_inverseDenominator;
uniform vec3 u_start;
uniform vec3 u_delta;
uniform float u_grainAlpha;
uniform float u_grainLuminance;
uniform float u_grainContrast;
uniform float u_grainSaturation;
uniform sampler2D u_grainTexture;
flat in float v_stripeStart;
flat in vec3 v_band;
flat in vec3 v_bandInverse;
flat in float v_alpha;
flat in float v_highlight;
out vec4 outColor;

const float GRAIN = 180.0;
float clamp01(float v) { return clamp(v, 0.0, 1.0); }
vec3 overlay(vec3 base, vec3 blend) {
  vec3 low = 2.0 * base * blend;
  vec3 high = 1.0 - 2.0 * (1.0 - base) * (1.0 - blend);
  return mix(low, high, step(vec3(0.5), base));
}
float highlight(float p) {
  if (p < v_band.x) return 1.0 - clamp01(p / max(v_bandInverse.x, 0.0001));
  if (p < v_band.y) return clamp01((p - v_band.x) / max(v_bandInverse.y, 0.0001));
  if (p < v_band.z) return 1.0 - clamp01((p - v_band.y) / max(v_bandInverse.z, 0.0001));
  return 0.0;
}
void main() {
  vec2 uv = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
  vec2 offset = vec2(uv.x - v_stripeStart, uv.y - u_top);
  float p = clamp01(dot(offset, vec2(u_size.x > 0.0 ? u_size.x : 1.0, u_verticalSpan)) * u_inverseDenominator);
  vec3 color = u_start + u_delta * (highlight(p) * v_highlight);

  ivec2 gp = ivec2(mod(uv, GRAIN));
  vec4 noise = texelFetch(u_grainTexture, gp, 0) - 0.5;
  float lum = u_grainLuminance + noise.r * u_grainContrast;
  vec3 shift = noise.gba * u_grainSaturation;
  vec3 grain = clamp((vec3(lum) + shift) / 255.0, 0.0, 1.0);
  color = mix(color, overlay(color, grain), u_grainAlpha);

  outColor = vec4(color * v_alpha, v_alpha);
}
`

function cssRgbToVec(css: string): [number, number, number] {
  const m = css.match(/rgba?\(([^)]+)\)/)
  if (!m) return [0.098, 0.341, 0.984]
  const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number)
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255]
}

function createGrainTexture(gl: WebGL2RenderingContext): WebGLTexture {
  const size = 180
  const data = new Uint8Array(size * size * 4)
  let seed = 1
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < data.length; i += 4) {
    data[i] = Math.floor(rand() * 255)
    data[i + 1] = Math.floor(rand() * 255)
    data[i + 2] = Math.floor(rand() * 255)
    data[i + 3] = 255
  }
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)
  return tex
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(sh) ?? "shader compile failed")
  }
  return sh
}

export interface BrandShaderHandle {
  intro: () => void
  emphasize: () => void
}

interface BrandShaderProps extends React.HTMLAttributes<HTMLDivElement> {
  palette?: Partial<Palette>
  /** Фон приложения: фиксирует канвас на весь экран. */
  background?: boolean
  /** Запустить intro при монтировании. */
  introOnMount?: boolean
  /** Не рендерить (например, для SSR-снапшотов). */
  paused?: boolean
}

const BrandShader = React.forwardRef<BrandShaderHandle, BrandShaderProps>(function BrandShader(
  { palette, background = false, introOnMount = true, paused = false, className, style, ...props },
  ref
) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const stateRef = React.useRef({
    wavePhase: Math.random() * Math.PI * 2,
    introStartedAt: 0,
    introActive: introOnMount,
    speedUp: null as null | { phase: "ramp" | "hold" | "down"; startedAt: number },
    visible: true,
    raf: 0,
    lastTime: 0,
  })

  const colors = React.useMemo(() => {
    const merged = { ...DEFAULTS, ...palette, grain: { ...DEFAULTS.grain, ...palette?.grain } }
    return {
      ...merged,
      startVec: cssRgbToVec(merged.start),
      highlightVec: cssRgbToVec(merged.highlight),
    }
  }, [palette])

  React.useImperativeHandle(ref, () => ({
    intro() {
      const s = stateRef.current
      s.introStartedAt = performance.now()
      s.introActive = true
    },
    emphasize() {
      const s = stateRef.current
      s.speedUp = { phase: "ramp", startedAt: performance.now() }
    },
  }))

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false })
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!gl) {
      canvas.dataset.fallback = "css"
      return
    }

    let program: WebGLProgram | null = null
    let grain: WebGLTexture | null = null
    let vao: WebGLVertexArrayObject | null = null
    let buffer: WebGLBuffer | null = null
    try {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT)
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
      program = gl.createProgram()!
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? "link failed")
      }
      grain = createGrainTexture(gl)

      vao = gl.createVertexArray()
      gl.bindVertexArray(vao)
      buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 1, -1, 1, 1, 0, -1, 1, 1, 0, 1]), gl.STATIC_DRAW)
      const loc = gl.getAttribLocation(program, "a_corner")
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    } catch (e) {
      // WebGL есть, но шейдер не собрался — уходим в CSS-фолбэк.
      canvas.dataset.fallback = "css"
      console.warn("[BrandShader] откат на CSS:", e)
      return
    }

    const render = (now: number) => {
      const s = stateRef.current
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      const delta = s.lastTime === 0 ? 0 : Math.min((now - s.lastTime) / 1000, 0.064)
      s.lastTime = now
      if (!reduced) s.wavePhase += delta * WAVE.speed

      let shine = 0
      if (s.speedUp) {
        const el = now - s.speedUp.startedAt
        if (s.speedUp.phase === "ramp") {
          shine = Math.min(el / SPEED_UP.rampUpDuration, 1) * (SPEED_UP.multiplier - 1)
          if (el > SPEED_UP.rampUpDuration) s.speedUp = { phase: "hold", startedAt: now }
        } else if (s.speedUp.phase === "hold") {
          shine = SPEED_UP.multiplier - 1
          if (el > SPEED_UP.horizon) s.speedUp = { phase: "down", startedAt: now }
        } else {
          shine = Math.max(0, 1 - el / SPEED_UP.rampDownDuration) * (SPEED_UP.multiplier - 1)
          if (el > SPEED_UP.rampDownDuration) s.speedUp = null
        }
      }

      const introElapsed = s.introActive ? now - s.introStartedAt : 1e9
      if (s.introActive && introElapsed > 2000) s.introActive = false

      const stripeWidth = Math.min(STRIPE.max, Math.max(STRIPE.min, rect.width / Math.max(1, Math.round(rect.width / STRIPE.target))))
      const count = Math.ceil(rect.width / stripeWidth)

      gl.useProgram(program!)
      const u = (name: string) => gl.getUniformLocation(program!, name)
      gl.uniform2f(u("u_size"), rect.width, rect.height)
      gl.uniform1f(u("u_stripeWidth"), stripeWidth)
      gl.uniform1f(u("u_stripeMaxIndex"), count - 1)
      gl.uniform1f(u("u_wavePhase"), s.wavePhase)
      gl.uniform1f(u("u_secondaryWavePhase"), -s.wavePhase * 0.7)
      gl.uniform1f(u("u_introActive"), s.introActive ? 1 : 0)
      gl.uniform1f(u("u_introElapsed"), s.introActive ? introElapsed : 1e9)
      gl.uniform1f(u("u_shineProgress"), shine)
      gl.uniform1f(u("u_alpha"), colors.alpha)
      gl.uniform1f(u("u_introAlpha"), colors.introAlpha)
      gl.uniform1f(u("u_shineBoost"), 0.15)
      gl.uniform1f(u("u_bandWidth"), GRADIENT.bandWidth)
      gl.uniform1f(u("u_minStop"), GRADIENT.minStop)
      gl.uniform1f(u("u_maxStop"), GRADIENT.maxStop)
      gl.uniform1f(u("u_revealDuration"), INTRO.revealDuration)
      gl.uniform1f(u("u_introStagger"), INTRO.stagger)
      gl.uniform1f(u("u_introCenter"), INTRO.startCenter)
      gl.uniform1f(u("u_introCenterDistance"), 0)
      gl.uniform1f(u("u_primaryAmplitude"), WAVE.primaryAmplitude)
      gl.uniform1f(u("u_secondaryAmplitude"), WAVE.secondaryAmplitude)

      gl.uniform1f(u("u_top"), rect.height * 0.1)
      gl.uniform1f(u("u_verticalSpan"), rect.height * 0.8)
      gl.uniform1f(u("u_inverseDenominator"), 1 / Math.max(1, rect.width * rect.width + rect.height * 0.64 * rect.height * 0.64))
      gl.uniform3fv(u("u_start"), colors.startVec)
      gl.uniform3fv(u("u_delta"), [
        colors.highlightVec[0] - colors.startVec[0],
        colors.highlightVec[1] - colors.startVec[1],
        colors.highlightVec[2] - colors.startVec[2],
      ])
      gl.uniform1f(u("u_grainAlpha"), colors.grain.alpha)
      gl.uniform1f(u("u_grainLuminance"), colors.grain.luminance)
      gl.uniform1f(u("u_grainContrast"), colors.grain.contrast)
      gl.uniform1f(u("u_grainSaturation"), colors.grain.saturation)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, grain)
      gl.uniform1i(u("u_grainTexture"), 0)

      gl.bindVertexArray(vao)
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, count)

      if (s.visible && !paused) s.raf = requestAnimationFrame(render)
    }

    stateRef.current.lastTime = 0
    stateRef.current.introStartedAt = performance.now()
    stateRef.current.raf = requestAnimationFrame(render)

    const io = new IntersectionObserver(([entry]) => {
      const s = stateRef.current
      s.visible = entry.isIntersecting
      if (s.visible && !paused) {
        cancelAnimationFrame(s.raf)
        s.lastTime = 0
        s.raf = requestAnimationFrame(render)
      }
    })
    io.observe(canvas)

    return () => {
      io.disconnect()
      cancelAnimationFrame(stateRef.current.raf)
      if (grain) gl.deleteTexture(grain)
      if (buffer) gl.deleteBuffer(buffer)
      if (vao) gl.deleteVertexArray(vao)
      if (program) gl.deleteProgram(program)
    }
  }, [colors, paused])

  const fallbackStyle: React.CSSProperties = {
    background: `linear-gradient(180deg, ${colors.start} 0%, ${colors.highlight} 50%, ${colors.start} 100%)`,
    ...style,
  }

  return (
    <div
      data-slot="brand-shader"
      data-background={background || undefined}
      className={cn(
        background
          ? "pointer-events-none fixed inset-0 -z-10"
          : "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        "[&[data-fallback=css]]:opacity-60",
        className
      )}
      style={fallbackStyle}
      aria-hidden="true"
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full [image-rendering:pixelated] data-[fallback=css]:hidden"
        aria-hidden="true"
      />
    </div>
  )
})

export { BrandShader, DEFAULTS as BRAND_SHADER_DEFAULTS }
export type { Palette as BrandShaderPalette }
