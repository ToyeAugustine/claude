import path from "node:path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { viteSingleFile } from "vite-plugin-singlefile"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  define: { "import.meta.env.VITE_ARTIFACT": "true" },
  build: { outDir: "dist-artifact", assetsInlineLimit: 100000000 },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
