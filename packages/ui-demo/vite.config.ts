import { defineConfig } from "vite"
import mdx from "@mdx-js/rollup"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import remarkFrontmatter from "remark-frontmatter"
import remarkGfm from "remark-gfm"

// base — подпуть GitHub Pages: https://<owner>.github.io/<repo>/
// Переопределяется через BASE_PATH=/ для локального превью и кастомного домена.
const base = process.env.BASE_PATH ?? "/Trikern-Components-Library/"

export default defineConfig({
  base,
  plugins: [
    mdx({ remarkPlugins: [remarkFrontmatter, remarkGfm] }),
    react(),
    tailwindcss(),
  ],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    // Let Vite infer the public HMR port: 5173 locally, 443 behind the preview proxy.
  },
  preview: { host: "0.0.0.0", port: 5173, allowedHosts: true },
  build: {
    outDir: "dist",
    // Один чанк на компонент не нужен — витрина небольшая, но вендоры
    // выносим отдельно, чтобы кэшировались между деплоями.
    rollupOptions: {
      output: {
        // Keep manual chunks for shared runtime and large libraries. Leave
        // Radix, charting, command search and drawer dependencies to Rollup so
        // they stay attached to the lazy route that actually needs them.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react"
          if (id.includes("@tanstack")) return "table"
          if (id.includes("react-day-picker") || id.includes("date-fns")) return "dates"
          if (id.includes("embla-carousel")) return "carousel"
          if (id.includes("react-resizable-panels")) return "resizable"
          return undefined
        },
      },
    },
  },
})
