"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokens = void 0;
/**
 * Design tokens для JS/TS-доступа (документация, графики, canvas).
 * Источник правды для CSS — styles/globals.css. Файл сгенерирован brandbook.
 */
exports.tokens = {
    brand: {
        name: "Trikern",
    },
    color: {
        primary: "#1957FB",
        secondary: "#211F26",
        accent: "#1957FB",
        scales: {
            primary: {
                50: "oklch(0.971 0.0136 263.82)",
                100: "oklch(0.941 0.028 263.82)",
                200: "oklch(0.885 0.0558 263.82)",
                300: "oklch(0.808 0.096 263.82)",
                400: "oklch(0.71 0.1507 263.82)",
                500: "oklch(0.61 0.2105 263.82)",
                600: "oklch(0.52 0.2454 263.82)",
                700: "oklch(0.44 0.2254 263.82)",
                800: "oklch(0.37 0.2003 263.82)",
                900: "oklch(0.31 0.1733 263.82)",
                950: "oklch(0.24 0.1342 263.82)",
            },
            secondary: {
                50: "oklch(0.971 0.0022 298.46)",
                100: "oklch(0.941 0.004 298.46)",
                200: "oklch(0.885 0.0074 298.46)",
                300: "oklch(0.808 0.0108 298.46)",
                400: "oklch(0.71 0.0128 298.46)",
                500: "oklch(0.61 0.0134 298.46)",
                600: "oklch(0.52 0.0132 298.46)",
                700: "oklch(0.44 0.0121 298.46)",
                800: "oklch(0.37 0.0108 298.46)",
                900: "oklch(0.31 0.0094 298.46)",
                950: "oklch(0.24 0.0081 298.46)",
            },
            accent: {
                50: "oklch(0.971 0.0136 263.82)",
                100: "oklch(0.941 0.028 263.82)",
                200: "oklch(0.885 0.0558 263.82)",
                300: "oklch(0.808 0.096 263.82)",
                400: "oklch(0.71 0.1507 263.82)",
                500: "oklch(0.61 0.2105 263.82)",
                600: "oklch(0.52 0.2454 263.82)",
                700: "oklch(0.44 0.2254 263.82)",
                800: "oklch(0.37 0.2003 263.82)",
                900: "oklch(0.31 0.1733 263.82)",
                950: "oklch(0.24 0.1342 263.82)",
            },
            neutral: {
                50: "oklch(0.971 0 250)",
                100: "oklch(0.941 0 250)",
                200: "oklch(0.885 0 250)",
                300: "oklch(0.808 0 250)",
                400: "oklch(0.71 0 250)",
                500: "oklch(0.61 0 250)",
                600: "oklch(0.52 0 250)",
                700: "oklch(0.44 0 250)",
                800: "oklch(0.37 0 250)",
                900: "oklch(0.31 0 250)",
                950: "oklch(0.24 0 250)",
            },
        },
        semantic: {
            success: "oklch(0.52 0.1377 151.71)",
            warning: "oklch(0.52 0.1067 84.43)",
            destructive: "oklch(0.52 0.1628 22.22)",
            info: "oklch(0.52 0.121 267.64)",
        },
    },
    typography: {
        /** Витринные заголовки (hero, крупные титулы). */
        display: "Sora",
        /** Заголовки секций. */
        heading: "Sora",
        /** Интерфейс: кнопки, меню, бейджи, подписи. */
        ui: "Geist",
        /** Основной текст. */
        body: "Inter",
        mono: "Geist Mono",
        baseSize: 15,
        density: "normal",
    },
    shape: {
        radius: "12px",
        radiusStyle: "moderate",
        borderWidth: "1px",
        shadow: "soft",
        spacingStep: 4,
    },
    a11y: {
        level: "AA",
        reducedMotion: true,
    },
};
//# sourceMappingURL=tokens.js.map