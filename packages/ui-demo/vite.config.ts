import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// base — подпуть GitHub Pages: https://<owner>.github.io/<repo>/
// Переопределяется через BASE_PATH=/ для локального превью и кастомного домена.
const base = process.env.BASE_PATH ?? "/Trikern-Components-Library/"

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    hmr: { clientPort: 443 },
  },
  preview: { host: "0.0.0.0", port: 5173, allowedHosts: true },
  build: {
    outDir: "dist",
    // Один чанк на компонент не нужен — витрина небольшая, но вендоры
    // выносим отдельно, чтобы кэшировались между деплоями.
    rollupOptions: {
      output: {
        // Функция надёжнее списка: react живёт в node_modules/react/…,
        // а в чанк по строковому имени попадает только то, что импортировано
        // самим приложением напрямую — react-dom/client тянется из main.tsx.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react"
          if (id.includes("@radix-ui") || id.includes("sonner") || id.includes("lucide-react")) return "radix"
          // Тяжёлые библиотеки витрины: грузятся только на своих страницах.
          if (id.includes("recharts") || id.includes("d3-") || id.includes("victory")) return "charts"
          if (id.includes("@tanstack")) return "table"
          if (id.includes("react-day-picker") || id.includes("date-fns")) return "dates"
          if (id.includes("embla-carousel")) return "carousel"
          if (id.includes("cmdk")) return "cmdk"
          if (id.includes("vaul")) return "vaul"
          if (id.includes("react-resizable-panels")) return "resizable"
          return undefined
        },
      },
    },
  },
})
