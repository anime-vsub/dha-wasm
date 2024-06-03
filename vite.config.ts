import { defineConfig } from "vite"
import dts from "vite-plugin-dts"

export default defineConfig({
  build: {
    lib: {
      entry: ["src/main.ts"],
      fileName: (_,str) => str,
      formats: ["es"],
    },
    assetsInlineLimit: 0,
  },
  plugins: [dts()]
})
