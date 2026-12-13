/**
 * Design tokens для JS/TS-доступа (документация, графики, canvas).
 * Источник правды для CSS — styles/globals.css. Файл сгенерирован brandbook.
 */
export declare const tokens: {
    readonly brand: {
        readonly name: "Trikern";
    };
    readonly color: {
        readonly primary: "#1957FB";
        readonly secondary: "#211F26";
        readonly accent: "#1957FB";
        readonly scales: {
            readonly primary: {
                readonly 50: "oklch(0.971 0.0136 263.82)";
                readonly 100: "oklch(0.941 0.028 263.82)";
                readonly 200: "oklch(0.885 0.0558 263.82)";
                readonly 300: "oklch(0.808 0.096 263.82)";
                readonly 400: "oklch(0.71 0.1507 263.82)";
                readonly 500: "oklch(0.61 0.2105 263.82)";
                readonly 600: "oklch(0.52 0.2454 263.82)";
                readonly 700: "oklch(0.44 0.2254 263.82)";
                readonly 800: "oklch(0.37 0.2003 263.82)";
                readonly 900: "oklch(0.31 0.1733 263.82)";
                readonly 950: "oklch(0.24 0.1342 263.82)";
            };
            readonly secondary: {
                readonly 50: "oklch(0.971 0.0022 298.46)";
                readonly 100: "oklch(0.941 0.004 298.46)";
                readonly 200: "oklch(0.885 0.0074 298.46)";
                readonly 300: "oklch(0.808 0.0108 298.46)";
                readonly 400: "oklch(0.71 0.0128 298.46)";
                readonly 500: "oklch(0.61 0.0134 298.46)";
                readonly 600: "oklch(0.52 0.0132 298.46)";
                readonly 700: "oklch(0.44 0.0121 298.46)";
                readonly 800: "oklch(0.37 0.0108 298.46)";
                readonly 900: "oklch(0.31 0.0094 298.46)";
                readonly 950: "oklch(0.24 0.0081 298.46)";
            };
            readonly accent: {
                readonly 50: "oklch(0.971 0.0136 263.82)";
                readonly 100: "oklch(0.941 0.028 263.82)";
                readonly 200: "oklch(0.885 0.0558 263.82)";
                readonly 300: "oklch(0.808 0.096 263.82)";
                readonly 400: "oklch(0.71 0.1507 263.82)";
                readonly 500: "oklch(0.61 0.2105 263.82)";
                readonly 600: "oklch(0.52 0.2454 263.82)";
                readonly 700: "oklch(0.44 0.2254 263.82)";
                readonly 800: "oklch(0.37 0.2003 263.82)";
                readonly 900: "oklch(0.31 0.1733 263.82)";
                readonly 950: "oklch(0.24 0.1342 263.82)";
            };
            readonly neutral: {
                readonly 50: "oklch(0.971 0 250)";
                readonly 100: "oklch(0.941 0 250)";
                readonly 200: "oklch(0.885 0 250)";
                readonly 300: "oklch(0.808 0 250)";
                readonly 400: "oklch(0.71 0 250)";
                readonly 500: "oklch(0.61 0 250)";
                readonly 600: "oklch(0.52 0 250)";
                readonly 700: "oklch(0.44 0 250)";
                readonly 800: "oklch(0.37 0 250)";
                readonly 900: "oklch(0.31 0 250)";
                readonly 950: "oklch(0.24 0 250)";
            };
        };
        readonly semantic: {
            readonly success: "oklch(0.52 0.1377 151.71)";
            readonly warning: "oklch(0.52 0.1067 84.43)";
            readonly destructive: "oklch(0.52 0.1628 22.22)";
            readonly info: "oklch(0.52 0.121 267.64)";
        };
    };
    readonly typography: {
        /** Витринные заголовки (hero, крупные титулы). */
        readonly display: "Sora";
        /** Заголовки секций. */
        readonly heading: "Sora";
        /** Интерфейс: кнопки, меню, бейджи, подписи. */
        readonly ui: "Geist";
        /** Основной текст. */
        readonly body: "Inter";
        readonly mono: "Geist Mono";
        readonly baseSize: 15;
        readonly density: "normal";
    };
    readonly shape: {
        readonly radius: "12px";
        readonly radiusStyle: "moderate";
        readonly borderWidth: "1px";
        readonly shadow: "soft";
        readonly spacingStep: 4;
    };
    readonly a11y: {
        readonly level: "AA";
        readonly reducedMotion: true;
    };
};
export type Tokens = typeof tokens;
//# sourceMappingURL=tokens.d.ts.map