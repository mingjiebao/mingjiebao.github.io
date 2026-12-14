import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import deployment from "../data/deployment.json" with { type: "json" };

const output = "out";
const source = "studio-site";
const siteUrl = deployment.origin + deployment.basePath;
const files = ["index.html", "style.css", "studio.js", "assets", "fonts", "FONT-LICENSES.txt"];

await readFile(join(output, "index.html"));
for (const file of files) {
  await cp(join(source, file), join(output, file), { recursive: true });
}

const oldRoutes = {
  about: "about",
  build: "works-design",
  music: "works-music",
  writing: "thoughts/writings",
  research: "works-research",
  "research/reverse-capability": "project-reverse-capability",
  "research/audio-captcha-sok": "works-research",
  "research/modellect": "project-modellect",
};
for (const [path, fragment] of Object.entries(oldRoutes)) {
  const directory = join(output, path);
  const destination = deployment.basePath + "/#" + fragment;
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), [
    "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\">",
    "<title>Mingjie Bao</title>",
    '<meta name="robots" content="noindex">',
    '<meta http-equiv="refresh" content="0;url=' + destination + '">',
    '<a href="' + destination + '">Continue to the updated site</a></html>',
  ].join("\n"));
}

await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + siteUrl + "/sitemap.xml\n");
await writeFile(join(output, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + siteUrl + "/</loc></url></urlset>\n");
