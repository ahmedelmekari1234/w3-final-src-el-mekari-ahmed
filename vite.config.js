import { resolve } from "node:path"
import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        jeu: resolve(import.meta.dirname, "jeu.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
      },
    },
  },
})
