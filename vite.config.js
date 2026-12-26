import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

function serveLocalAssetFolder() {
  const assetRoot = path.resolve(process.cwd(), "Asset");

  return {
    name: "serve-local-asset-folder",
    configureServer(server) {
      server.middlewares.use("/Asset", (req, res, next) => {
        const cleanUrl = (req.url || "").split("?")[0];
        const decoded = decodeURIComponent(cleanUrl).replace(/^\/+/, "");
        const filePath = path.resolve(assetRoot, decoded);

        if (!filePath.startsWith(assetRoot) || !fs.existsSync(filePath)) {
          return next();
        }

        const stat = fs.statSync(filePath);
        if (!stat.isFile()) return next();

        const ext = path.extname(filePath).toLowerCase();
        const mime =
          ext === ".png"
            ? "image/png"
            : ext === ".jpg" || ext === ".jpeg"
              ? "image/jpeg"
              : ext === ".webp"
                ? "image/webp"
                : "application/octet-stream";

        res.setHeader("Content-Type", mime);
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        fs.createReadStream(filePath).pipe(res);
      });
    },
    closeBundle() {
      const distAsset = path.resolve(process.cwd(), "dist", "Asset");
      if (fs.existsSync(assetRoot) && !fs.existsSync(distAsset)) {
        fs.mkdirSync(path.dirname(distAsset), { recursive: true });
        fs.cpSync(assetRoot, distAsset, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveLocalAssetFolder()],
});
