import path from "path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import dts from "unplugin-dts/vite";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      cssFileName: "style",
      entry: path.resolve(__dirname, "./src/index.ts"),
      formats: ["es"],
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime"],
      output: {
        entryFileNames: "[name].js",
        globals: {
          react: "React",
          "react/jsx-runtime": "react/jsx-runtime",
        },
      },
    },
  },
  plugins: [
    react(),
    dts({
      bundleTypes: {
        // unplugin-dts points API Extractor at the project's `typescript`
        // package, which is the @typescript/typescript6 shim and has no
        // lib.*.d.ts files. Use API Extractor's bundled compiler instead.
        invokeOptions: { typescriptCompilerFolder: undefined },
      },
      tsconfigPath: "./tsconfig.app.json",
    }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "./src"),
    },
  },
});
