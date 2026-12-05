import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages（プロジェクトサイト）で公開するため base を設定し、
// 出力先は従来どおり docs フォルダにする
export default defineConfig({
  base: "/reversi-master/",
  plugins: [react()],
  build: {
    outDir: "docs",
  },
});
