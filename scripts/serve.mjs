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
      const headers = {
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
        "Accept-Ranges": "bytes",
        "Content-Length": data.length,
      };
      // Match static hosting: finite media duration and byte-range seeking.
      const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
      if (range && (range[1] || range[2])) {
        const start = range[1] ? Number(range[1]) : Math.max(0, data.length - Number(range[2]));
        const end = range[1] && range[2] ? Math.min(Number(range[2]), data.length - 1) : data.length - 1;
        if (start >= data.length || start > end) {
          res.writeHead(416, { "Content-Range": `bytes */${data.length}` }).end();
          return;
        }
        res.writeHead(206, { ...headers, "Content-Length": end - start + 1, "Content-Range": `bytes ${start}-${end}/${data.length}` });
        res.end(req.method === "HEAD" ? undefined : data.subarray(start, end + 1));
      } else {
        res.writeHead(200, headers);
        res.end(req.method === "HEAD" ? undefined : data);
      }
    } catch {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(await readFile(resolve(root, "404.html")));
    }
  })
  .listen(port, "127.0.0.1");
