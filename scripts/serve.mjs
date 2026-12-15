import http from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import deployment from "../data/deployment.json" with { type: "json" };

const root = resolve("out");
const { basePath } = deployment;
const port = Number(process.env.PREVIEW_PORT ?? 4173);
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".wav": "audio/wav",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      let path = decodeURIComponent(url.pathname);
      if (basePath && (path === "/" || path === basePath)) {
        res.writeHead(302, { Location: `${basePath}/${url.search}` }).end();
        return;
      }
      if (basePath && !path.startsWith(`${basePath}/`)) {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(await readFile(resolve(root, "404.html")));
        return;
      }
      path = path.slice(basePath.length);
      if (!extname(path)) path = path.replace(/\/$/, "") + "/index.html";
      const file = resolve(root, "." + path);
      if (!file.startsWith(root + sep)) {
        res.writeHead(403).end();
        return;
      }
      const data = await readFile(file);
      res.writeHead(200, {
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(data);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(await readFile(resolve(root, "404.html")));
    }
  })
  .listen(port, "127.0.0.1");
