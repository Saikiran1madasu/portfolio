import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Hidden visitor counter (counts only, no personal data). It goes into the built
// home page just before </body>, so only the hosted site counts, not local previews.
// Its own key keeps it separate from the GitHub profile counter.
const VIEW_COUNTER =
  '<img src="https://komarev.com/ghpvc/?username=Saikiran1madasu-portfolio" width="1" height="1" alt="" ' +
  'aria-hidden="true" style="position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none" />';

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
