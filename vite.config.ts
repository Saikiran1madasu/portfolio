import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Hidden visitor counter, same as the GitHub profile: an invisible komarev image just before
// </body> of the built (hosted) home page. Counts only, no personal data. Local previews
// don't include it. The daily "Portfolio views" workflow reads the total and notifies on GitHub.
const VIEW_COUNTER =
  '<img src="https://komarev.com/ghpvc/?username=Saikiran1madasu-portfolio" width="1" height="1" alt=""' +
  ' aria-hidden="true" style="position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none" />';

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
