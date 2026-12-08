import tailwindcss from "@tailwindcss/postcss";
import { defineConfig } from "vite";

export default defineConfig({
  css: { postcss: { plugins: [tailwindcss()] } },
  build: {
    // O manifesto permite ao prerender injetar o script de /ferramentas só nessa página.
    manifest: true,
    rolldownOptions: {
      input: { main: "index.html", ferramentas: "src/tools-entry.tsx" },
    },
  },
  plugins: [
    {
      name: "development-entry",
      apply: "serve",
      transformIndexHtml() {
        return [{ tag: "script", attrs: { type: "module", src: "/src/main.tsx" }, injectTo: "body" }];
      },
    },
  ],
});
