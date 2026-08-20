import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const rootDir = path.resolve(__dirname);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@\/components\/ui\//, replacement: `${rootDir}/` },
      { find: /^@\/components\/home\//, replacement: `${rootDir}/` },
      { find: /^@\/components\//, replacement: `${rootDir}/` },
      { find: /^@\/hooks\//, replacement: `${rootDir}/` },
      { find: /^@\/lib\//, replacement: `${rootDir}/` },
      { find: /^@\/pages\//, replacement: `${rootDir}/` },
      { find: "@", replacement: rootDir },
    ],
  },
});
