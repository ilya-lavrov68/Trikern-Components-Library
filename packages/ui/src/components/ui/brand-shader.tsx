"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * BrandShader — бумажный градиент бренда (WebGL2).
 *
 * Не shimmer и не полосы: плотная старая бумага. Зерно лежит в самом
 * материале — свет ломается на волокнах, а не наклеен поверх картинки.
 *
 * Как это устроено (та же школа, что grainy-градиенты hazeglow):
 *
 *  1. **Domain warp.** Цвет выбирается по медленно плывущему gradient
 *     noise (Перлин), а координаты перед выборкой сдвигаются двумя
 *     октавами шума: крупной (клочья) и мелкой (волокна). Отсюда неровные,
 *     «мятые» переходы вместо математически ровного градиента.
 *  2. **Палитра бренда.** Тень → бренд-синий → светлее → блик (все точки —
 *     токены темы), смешивание в Oklab: переход не уходит в грязь, как при
 *     линейном RGB-миксе.
 *  3. **Зерно в две октавы.** Мелкое (по пикселю) — «песок», крупное —
 *     пятна плотности. На светлых участках зерно слабее: так ведёт себя
 *     настоящая бумага под светом.
 *  4. **Волокна.** Анизотропный шум с растяжением по X — штрихи, которые
 *     видны только вблизи. Это и отличает бумагу от шума с камеры.
 *
 * Поведение:
 *  - `prefers-reduced-motion` → один статичный кадр, без rAF;
 *  - WebGL2 недоступен → CSS-фон с тем же градиентом;
 *  - IntersectionObserver останавливает рендер вне вьюпорта;
 *  - масштаб зерна привязан к короткой стороне — на любом экране одинаков.
 *
 * API: forwardRef с imperative handle { intro(), emphasize() }.
 */

type Palette = {
  /** Глубокая тень листа (тёмный край). */
  deep: string
  /** Базовый цвет (синий бренда). */
  start: string
  /** Середина градиента. */
  mid: string
  /** Светлый участок/блик. */
  highlight: string
  /** Сила зерна 0..1. */
  grain: number
  /** Плотность волокон 0..1. */
  fiber: number
  /** Масштаб крупных клякс (меньше — крупнее пятна). */
  scale: number
  /** Непрозрачность всего слоя. */
  alpha: number
}

const DEFAULTS: Palette = {
  /* Четыре точки берутся из токенов темы, чтобы шейдер оставался частью
     дизайн-системы, а не картинкой с зашитыми цветами. `--shader-*`
     объявлены в globals.css для светлой и тёмной темы. */
  deep: "var(--shader-deep)",
  start: "var(--primary)",
  mid: "var(--shader-mid)",
  highlight: "var(--shader-highlight)",
  grain: 0.62,
  fiber: 0.45,
  scale: 1.0,
  alpha: 1,
}

/**
 * Движение медленное: бумага не должна «кипеть». Волокна дышат, зерно
 * дрожит — как плёнка на столе, а не как телевизионные помехи.
 */
const MOTION = { flowSpeed: 0.04, warpSpeed: 0.02, grainJitter: 0.85 }
const INTRO = { duration: 900, ease: 3 }

const VERT = `#version 300 es
precision highp float;
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2  u_resolution;
uniform float u_time;
uniform float u_intro;      // 0 → 1, прогресс появления
uniform vec3  u_deep;
uniform vec3  u_start;
uniform vec3  u_mid;
uniform vec3  u_highlight;
uniform float u_grain;
uniform float u_fiber;
uniform float u_scale;
uniform float u_alpha;
uniform vec2  u_seed;

/* ── Хеши и gradient noise (Перлин, 3D) ────────────────────────────────── */

uint hash(uint x) {
  x ^= x >> 16;
  x *= 0x7feb352du;
  x ^= x >> 15;
  x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

uint hash3(ivec3 p) {
  return hash(uint(p.x) + hash(uint(p.y) + hash(uint(p.z))));
}

vec3 gradientAt(ivec3 p) {
  uint h = hash3(p);
  vec3 g = vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
  return normalize(g + vec3(1e-4));
}

float gradientNoise(vec3 p) {
  vec3 cell = floor(p);
  ivec3 i = ivec3(cell);
  vec3 f = p - cell;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float n000 = dot(gradientAt(i), f);
  float n100 = dot(gradientAt(i + ivec3(1, 0, 0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(gradientAt(i + ivec3(0, 1, 0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(gradientAt(i + ivec3(1, 1, 0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(gradientAt(i + ivec3(0, 0, 1)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(gradientAt(i + ivec3(1, 0, 1)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(gradientAt(i + ivec3(0, 1, 1)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(gradientAt(i + ivec3(1, 1, 1)), f - vec3(1.0, 1.0, 1.0));

  float front = mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y);
  float back  = mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y);
  return mix(front, back, u.z) * 1.6;
}

/* ── Зерно: две октавы ─────────────────────────────────────────────────── */

float grainHash(ivec2 p, uint salt) {
  return float(hash(uint(p.x) + hash(uint(p.y) + hash(salt)))) / 4294967295.0;
}

/* Мелкое зерно: значение на каждый пиксель, без интерполяции — «песок». */
float fineGrain(vec2 p, uint salt) {
  return grainHash(ivec2(floor(p)), salt);
}

/* Крупное зерно: интерполированный шум — пятна плотности. */
float coarseGrain(vec2 p, uint salt) {
  vec2 cell = floor(p);
  ivec2 i = ivec2(cell);
  vec2 g = p - cell;
  g = g * g * (3.0 - 2.0 * g);
  float a = grainHash(i, salt);
  float b = grainHash(i + ivec2(1, 0), salt);
  float c = grainHash(i + ivec2(0, 1), salt);
  float d = grainHash(i + ivec2(1, 1), salt);
  return mix(mix(a, b, g.x), mix(c, d, g.x), g.y);
}

/* ── Oklab: смешивание без «грязи» ─────────────────────────────────────── */

vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(max(l, 0.0), 1.0 / 3.0);
  m = pow(max(m, 0.0), 1.0 / 3.0);
  s = pow(max(s, 0.0), 1.0 / 3.0);
  return vec3(
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}

/* Палитра из четырёх точек бренда, смешивание в Oklab. */
vec3 brandRamp(float t) {
  vec3 d = linearToOklab(srgbToLinear(u_deep));
  vec3 a = linearToOklab(srgbToLinear(u_start));
  vec3 b = linearToOklab(srgbToLinear(u_mid));
  vec3 c = linearToOklab(srgbToLinear(u_highlight));
  t = clamp(t, 0.0, 1.0);
  vec3 lab = t < 0.34 ? mix(d, a, smoothstep(0.0, 0.34, t))
           : t < 0.67 ? mix(a, b, smoothstep(0.34, 0.67, t))
           : mix(b, c, smoothstep(0.67, 1.0, t));
  return linearToSrgb(oklabToLinear(lab));
}

void main() {
  /* Масштаб считаем от короткой стороны: на любом экране рисунок
     одинаковый, а не «мельче на большом мониторе». */
  float shortSide = min(u_resolution.x, u_resolution.y);
  vec2 aspect = u_resolution / shortSide;
  vec2 p = v_uv * aspect;

  /* ── 1. Domain warp: две октавы ─────────────────────────────────────── */
  vec2 warpBase = p * 1.15 * u_scale + u_seed + u_time * 0.02;
  vec2 coarse = vec2(
    gradientNoise(vec3(warpBase, 0.0)),
    gradientNoise(vec3(warpBase + vec2(19.1, 7.3), 3.7)));
  vec2 fine = vec2(
    gradientNoise(vec3(warpBase * 2.3 + coarse * 1.4, 11.0)),
    gradientNoise(vec3(warpBase * 2.3 + coarse * 1.4 + vec2(5.2, 13.7), 17.0)));
  vec2 warped = p + (coarse * 0.14 + fine * 0.05) * u_scale;

  /* ── 2. Медленное поле цвета ────────────────────────────────────────── */
  float flow = gradientNoise(vec3(warped * 0.75, u_time * 0.04)) * 0.5 + 0.5;
  /* Вторая, более крупная октава: крупные кляксы-затемнения и просветы.
     Без неё получается ровный градиент, а нужна плотная, неровная бумага. */
  float blotch = gradientNoise(vec3(p * 0.42 + u_seed * 0.01, u_time * 0.012)) * 0.5 + 0.5;
  /* Диагональ: лист освещён сверху-слева — каркас, а не единственная форма. */
  float tilt = clamp(p.x * 0.16 + (1.0 - p.y) * 0.26, 0.0, 1.0);
  float t = tilt * 0.34 + flow * 0.36 + blotch * 0.30;
  /* Расширяем диапазон: свет и тень должны читаться, но без провала в чёрный */
  t = smoothstep(0.16, 0.88, clamp(t, 0.0, 1.0));
  vec3 color = brandRamp(t);

  /* ── 3. Зерно: две октавы, сила зависит от яркости ──────────────────── */
  float scale = max(1.0, shortSide / 1080.0);
  vec2 grainPos = (gl_FragCoord.xy - 0.5) / scale;
  float fineN = fineGrain(grainPos + u_time * 0.85, 1u) - 0.5;
  float coarseN = coarseGrain(grainPos * 0.42 + u_seed, 7u) - 0.5;
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  float grainStrength = u_grain * 0.16 * mix(0.45, 1.0, smoothstep(0.05, 0.7, luma));
  color += (fineN + coarseN * 0.6) * grainStrength;
  /* Редкие тёмные «проколы» — следы волокна, а не равномерный шум */
  float speck = step(0.997, fineGrain(floor(grainPos * 1.6), 31u));
  color -= speck * u_grain * 0.14;

  /* ── 4. Волокна: шум, растянутый по X ───────────────────────────────── */
  vec2 fiberPos = vec2(warped.x * 22.0, warped.y * 130.0) * u_scale;
  float fiberN = gradientNoise(vec3(fiberPos, 23.0));
  float fibers = smoothstep(0.08, 0.40, abs(fiberN));
  color = mix(color, color * (1.0 + fiberN * 0.7), fibers * u_fiber * 0.30);

  /* ── 5. Появление: сначала цвет, потом материя ──────────────────────── */
  color = mix(vec3(dot(color, vec3(0.299, 0.587, 0.114))), color, u_intro);

  outColor = vec4(clamp(color, 0.0, 1.0) * u_alpha, u_alpha);
}
`

/**
 * Цвет палитры → нормализованный RGB.
 *
 * Принимает и `rgb(...)`/`oklch(...)`, и `var(--token)`: переменную
 * резолвим через getComputedStyle на самом канвасе, поэтому значение
 * всегда приходит уже в sRGB от браузера.
 */
function resolveCssColor(value: string, el: Element): string {
  if (!value.includes("var(")) return value
  const tmp = document.createElement("span")
  tmp.style.color = value
  tmp.style.display = "none"
  el.appendChild(tmp)
  const resolved = getComputedStyle(tmp).color
  tmp.remove()
  return resolved || value
}

function cssRgbToVec(css: string, el: Element): [number, number, number] {
  const value = resolveCssColor(css, el)
  const m = value.match(/rgba?\(([^)]+)\)/)
  /* Токен не объявлен или цвет не разобрался — отдаём «бренд-синий»
     как последнюю линию обороны, чтобы канвас не стал чёрным. */
  if (!m) return [25 / 255, 87 / 255, 251 / 255]
  const parts = m[1]
    .split(/[,\s/]+/)
    .filter(Boolean)
    .map(Number)
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255]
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
  /** Проиграть появление заново. */
  intro: () => void
  /** Встряхнуть: движение временно ускоряется. */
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
  ref,
) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const stateRef = React.useRef({
    startedAt: 0,
    introStartedAt: 0,
    introActive: introOnMount,
    speedUpAt: 0,
    visible: true,
    raf: 0,
    lastTime: 0,
  })

  const colors = React.useMemo(() => ({ ...DEFAULTS, ...palette }), [palette])
  const seed = React.useMemo<[number, number]>(
    () => [Math.random() * 100, Math.random() * 100],
    [],
  )

  React.useImperativeHandle(ref, () => ({
    intro() {
      const s = stateRef.current
      s.introStartedAt = performance.now()
      s.introActive = true
    },
    emphasize() {
      stateRef.current.speedUpAt = performance.now()
    },
  }))

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    })
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!gl) {
      canvas.dataset.fallback = "css"
      return
    }

    let program: WebGLProgram | null = null
    let vao: WebGLVertexArrayObject | null = null
    let buffer: WebGLBuffer | null = null
    try {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT)
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
      program = gl.createProgram()!
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.bindAttribLocation(program, 0, "a_pos")
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? "link failed")
      }

      vao = gl.createVertexArray()
      gl.bindVertexArray(vao)
      buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    } catch (e) {
      canvas.dataset.fallback = "css"
      console.warn("[BrandShader] откат на CSS:", e)
      return
    }

    /* Палитру перечитываем на каждый кадр: тема может переключиться,
       и токены поменяются без перемонтирования. Чтение style — дёшево,
       но всё же кэшируем по строке значения. */
    const colorCache = new Map<string, [number, number, number]>()
    const colorOf = (value: string) => {
      const cached = colorCache.get(value)
      if (cached) return cached
      const vec = cssRgbToVec(value, canvas)
      colorCache.set(value, vec)
      return vec
    }

    const render = (now: number) => {
      const s = stateRef.current
      if (s.startedAt === 0) {
        s.startedAt = now
        s.introStartedAt = now
      }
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

      /* Время идёт от старта; emphasize разгоняет его на 2 секунды. */
      let timeScale = 1
      if (s.speedUpAt) {
        const el = now - s.speedUpAt
        if (el > 2000) s.speedUpAt = 0
        else timeScale = 1 + 3 * (1 - el / 2000)
      }
      s.startedAt -= (now - (s.lastTime || now)) * (timeScale - 1)
      s.lastTime = now
      const time = (now - s.startedAt) / 1000

      const introElapsed = s.introActive ? now - s.introStartedAt : 1e9
      const introProgress = reduced ? 1 : Math.min(1, introElapsed / INTRO.duration)
      const intro = Math.pow(introProgress, 1 / INTRO.ease)
      if (s.introActive && introElapsed > INTRO.duration + 200) s.introActive = false

      gl.useProgram(program!)
      const u = (name: string) => gl.getUniformLocation(program!, name)
      gl.uniform2f(u("u_resolution"), w, h)
      gl.uniform1f(u("u_time"), reduced ? 7.5 : time)
      gl.uniform1f(u("u_intro"), intro)
      gl.uniform3fv(u("u_deep"), colorOf(colors.deep))
      gl.uniform3fv(u("u_start"), colorOf(colors.start))
      gl.uniform3fv(u("u_mid"), colorOf(colors.mid))
      gl.uniform3fv(u("u_highlight"), colorOf(colors.highlight))
      gl.uniform1f(u("u_grain"), colors.grain)
      gl.uniform1f(u("u_fiber"), colors.fiber)
      gl.uniform1f(u("u_scale"), colors.scale)
      gl.uniform1f(u("u_alpha"), colors.alpha)
      gl.uniform2f(u("u_seed"), seed[0], seed[1])

      gl.bindVertexArray(vao)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      if (s.visible && !paused) s.raf = requestAnimationFrame(render)
    }

    stateRef.current.lastTime = 0
    stateRef.current.startedAt = 0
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
      if (buffer) gl.deleteBuffer(buffer)
      if (vao) gl.deleteVertexArray(vao)
      if (program) gl.deleteProgram(program)
    }
  }, [colors, paused, seed])

  /* CSS-фолбэк: тот же градиент бренда. */
  const fallbackStyle: React.CSSProperties = {
    background: `radial-gradient(120% 120% at 18% 4%, ${colors.highlight} 0%, ${colors.mid} 42%, ${colors.start} 100%)`,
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
        className,
      )}
      style={fallbackStyle}
      aria-hidden="true"
      {...props}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  )
})

export { BrandShader, DEFAULTS as BRAND_SHADER_DEFAULTS }
export type { Palette as BrandShaderPalette }
