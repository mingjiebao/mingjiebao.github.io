import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout } from "node:timers/promises";
import { chromium } from "@playwright/test";
import deployment from "../data/deployment.json" with { type: "json" };

const port = 4176;
const origin = "http://127.0.0.1:" + port;
const url = origin + deployment.basePath + "/";
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PREVIEW_PORT: String(port) },
  stdio: "inherit",
});
let browser;
try {
  for (let i = 0; ; i++) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) break;
    if (i >= 40) throw new Error("Studio preview did not start.");
    await setTimeout(100);
  }
  browser = await chromium.launch();
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  await page.goto(url);
  await page.locator(".field-cell").first().waitFor();
  assert.deepEqual(await page.locator("#nav a").allTextContents(), ["Home", "Works", "Thoughts", "About"]);
  for (const file of ["assets/monogram.svg", "studio.js", "style.css"]) {
    assert.ok((await page.request.get(url + file)).ok(), file);
  }
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.evaluate(() => document.fonts.check('20px "Space Grotesk"') && document.fonts.check('20px "Satoshi"')));
  await page.goto(url + "research/reverse-capability/");
  await page.getByRole("heading", { name: "Reverse-Capability", exact: true }).waitFor();
  await page.goto(url + "#thoughts");
  await page.locator(".writing-row").first().waitFor();
  await page.getByRole("button", { name: "Appearance settings" }).click();
  await page.getByLabel("Heading", { exact: true }).selectOption("Manrope");
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".vision-essay h1")).fontFamily.includes("Manrope"));
  await page.getByRole("button", { name: "Reset default" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url + "#about");
  await page.locator(".about-profile h1").waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(failures, []);
  console.log("Published studio: navigation, legacy URL, assets, fonts, Appearance and mobile passed.");
} finally {
  await browser?.close();
  server.kill();
}
