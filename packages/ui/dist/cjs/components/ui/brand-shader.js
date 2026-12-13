"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BRAND_SHADER_CONFIG = exports.BrandShader = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const hazeglow_1 = require("hazeglow");
const utils_1 = require("../../lib/utils.js");
/** Базовый конфиг: мягкий меш в цветах бренда, без «каши». */
const BRAND_CONFIG = {
    version: 1,
    seed: 7,
    shape: "mesh",
    center: [0.5, 0.42],
    size: [1, 1],
    roundness: 0.7,
    softness: 0.72,
    rotation: 0,
    rampDirection: 0.6,
    angle: 118,
    warp: 0.22,
    warpScale: 1.1,
    // Палитра — токены темы. Порядок задаёт направление: глубина → бренд →
    // блик. Никаких случайных цветов: всё в одной холодной семье.
    palette: ["var(--shader-deep)", "var(--primary)", "var(--shader-mid)", "var(--shader-highlight)"],
    background: "var(--shader-deep)",
    mesh: [],
    grain: 0.42,
    motion: "drift",
    speed: 0.55,
    loop: 0,
    hover: 0,
    hoverMode: "pull",
    effect: "none",
    effectSize: 8,
    effectAmount: 0.5,
};
exports.BRAND_SHADER_CONFIG = BRAND_CONFIG;
const BrandShader = React.forwardRef(function BrandShader({ grain = 0.42, speed = 0.55, background = false, introOnMount = true, paused = false, className, style, ...props }, ref) {
    // Сколько раз конфиг пересоздавали — по нему перезапускаем canvas
    const [runId, setRunId] = React.useState(0);
    const [unsupported, setUnsupported] = React.useState(false);
    const hostRef = React.useRef(null);
    /**
     * hazeglow читает размер из атрибутов `<canvas>`, а не из CSS, и сам их
     * не обновляет. В результате канвас остаётся 300×150 — дефолт браузера —
     * и растягивается стилями на всю секцию: градиент мутный, зерно крупное.
     * Выставляем буфер по реальному размеру контейнера с учётом DPR и следим
     * за ресайзом.
     */
    React.useEffect(() => {
        const host = hostRef.current;
        if (!host || unsupported || paused)
            return;
        const fit = () => {
            const canvas = host.querySelector("canvas");
            if (!canvas)
                return;
            const rect = host.getBoundingClientRect();
            if (rect.width < 1 || rect.height < 1)
                return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.round(rect.width * dpr);
            const h = Math.round(rect.height * dpr);
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                // hazeglow слушает resize канваса — после смены буфера перерисовываем
                canvas.dispatchEvent(new Event("resize"));
            }
        };
        // Канвас может появиться позже (инициализация WebGL) или быть
        // пересозданным — следим за поддеревом, а не за одним моментом.
        fit();
        const mo = new MutationObserver(fit);
        mo.observe(host, { childList: true, subtree: true });
        const ro = new ResizeObserver(fit);
        ro.observe(host);
        // Двойной кадр: hazeglow успевает создать контекст и выставить свои
        // дефолтные 300×150 уже после первого тика.
        const raf = requestAnimationFrame(() => requestAnimationFrame(fit));
        return () => { mo.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
    }, [unsupported, paused, runId]);
    const config = React.useMemo(() => (0, hazeglow_1.parseConfig)({
        ...BRAND_CONFIG,
        grain,
        speed: paused ? 0 : speed,
        motion: paused || speed === 0 ? "none" : BRAND_CONFIG.motion,
    }), [grain, speed, paused]);
    React.useImperativeHandle(ref, () => ({
        intro() {
            setRunId((n) => n + 1);
        },
        emphasize() {
            setRunId((n) => n + 1);
        },
    }));
    // introOnMount включается один раз: это и есть первый кадр
    const [hasMounted, setHasMounted] = React.useState(!introOnMount);
    React.useEffect(() => setHasMounted(true), []);
    const fallback = ((0, jsx_runtime_1.jsx)("div", { className: "absolute inset-0", style: {
            background: "radial-gradient(120% 120% at 18% 4%, var(--shader-highlight) 0%, var(--shader-mid) 42%, var(--primary) 70%, var(--shader-deep) 100%)",
        }, "aria-hidden": true }));
    return ((0, jsx_runtime_1.jsxs)("div", { ref: hostRef, "data-slot": "brand-shader", "data-background": background || undefined, className: (0, utils_1.cn)(background
            ? "pointer-events-none fixed inset-0 -z-10"
            : "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", className), "aria-hidden": "true", ...props, children: [unsupported || paused ? fallback : null, !paused && hasMounted ? ((0, jsx_runtime_1.jsx)(hazeglow_1.Hazeglow, { config: config, onUnsupported: () => setUnsupported(true), className: (0, utils_1.cn)("h-full w-full", 
                // Появление: фон проявляется, а не «включается» рывком
                "animate-in fade-in duration-[var(--motion-slow)] ease-[var(--ease-brand)]", "motion-reduce:animate-none", unsupported && "hidden"), style: style }, runId)) : null] }));
});
exports.BrandShader = BrandShader;