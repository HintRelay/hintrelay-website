import react from "@astrojs/react"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://hintrelay.com",
  output: "static",
  integrations: [
    react(),
    starlight({
      title: "HintRelay",
      sidebar: [{ label: "Developer guide", slug: "docs" }],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
})
