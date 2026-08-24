import { defineConfig, type Plugin } from "vite";
import { handleApi } from "./server/api.mjs";

function apiPlugin(): Plugin {
  return {
    name: "aftermarket-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const handled = await handleApi(req, res);
          if (!handled) next();
        } catch (err) {
          console.error(err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "api_failed" }));
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [apiPlugin()],
  server: {
    port: 5173,
  },
});
