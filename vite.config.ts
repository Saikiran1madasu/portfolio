import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Hidden visitor counter (counts only, no personal data or cookies). It goes into the built
// home page just before </body> and only counts visits on saikiran1madasu.github.io, once
// per browser visit, so refreshes, local previews and other hosts are never counted.
// The daily "Portfolio views" workflow reads this total and sends the GitHub notification.
const VIEW_COUNTER = `<script>
    (function () {
      if (location.hostname !== "saikiran1madasu.github.io") return;
      try { if (sessionStorage.getItem("pv")) return; sessionStorage.setItem("pv", "1"); } catch (e) {}
      fetch("https://abacus.jasoncameron.dev/hit/saikiran1madasu-github-io/portfolio", { mode: "no-cors", keepalive: true }).catch(function () {});
    })();
  </script>`;

const viewCounter = {
  name: "hidden-view-counter",
  apply: "build" as const,
  transformIndexHtml: (html: string) => html.replace("</body>", `  ${VIEW_COUNTER}\n</body>`),
};

// https://vite.dev/config/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), viewCounter],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion'],
          utils: ['clsx', 'tailwind-merge']
        },
      },
    },
  },
});
