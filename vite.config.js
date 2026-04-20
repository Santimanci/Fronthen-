import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { quasar, transformAssetUrls } from "@quasar/vite-plugin";

export default defineConfig({
  plugins: [
    vue({
      template: { transformAssetUrls },
    }),

    quasar({
      sassVariables: fileURLToPath(
        new URL("./src/quasar-variables.sass", import.meta.url),
      ),
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // --- AQUÍ AGREGAMOS LA CONFIGURACIÓN DE VITEST ---
  test: {
    globals: true, // Permite usar 'describe', 'test', 'expect' sin importarlos en cada archivo
    environment: "jsdom", // Simula el navegador para componentes Vue/Quasar
    alias: {
      // Asegura que Vitest también entienda el alias "@"
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
