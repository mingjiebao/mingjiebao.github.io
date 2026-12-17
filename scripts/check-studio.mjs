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
  await page.locator(".desktop-window").first().waitFor();
  assert.deepEqual(await page.locator("#nav a").allTextContents(), ["home", "works", "constellation", "about"]);
  for (const file of ["assets/monogram.svg", "studio.js", "style.css"]) {
    assert.ok((await page.request.get(url + file)).ok(), file);
  }
  await page.goto(url + '#thoughts');
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.evaluate(() => document.fonts.check('20px "PixelMplus12"')));
  await page.goto(url + "research/reverse-capability/");
  await page.getByRole("heading", { name: "When Being Wrong Is Right", exact: true }).waitFor();
  await page.goto(url + '#project-we-have-a-history');
  await page.getByRole('tab', { name: 'Shared Language', exact: true }).click();
  await page.locator('[data-language-step="3"]').click();
  await page.locator('.history-reveal').click();
  assert.match(await page.locator('#history-answer').innerText(), /gɯd/);
  assert.equal(await page.locator('.episode-record').count(), 12);
  assert.equal(await page.locator('.reflective-note').count(), 6);
  assert.equal(await page.locator('.project-personal-note').count(), 0);
  assert.equal(await page.locator('.project-connection-lists a').count(), 11);
  await page.goto(url + '#project-whatever-we-are');
  await page.getByRole('checkbox', { name: 'Debug a program', exact: true }).check();
  await page.getByRole('button', { name: 'Lover', exact: true }).click();
  assert.equal(await page.locator('.whatever-relation-label').innerText(), 'Lover');
  assert.equal(await page.locator('.whatever-activities input:disabled').count(), 0);
  await page.getByRole('button', { name: 'Leave unanswered', exact: true }).click();
  assert.equal(await page.locator('.whatever-relation-label').innerText(), 'Whatever we are.');
  assert.ok(await page.getByRole('checkbox', { name: 'Debug a program', exact: true }).isChecked());
  assert.equal(await page.locator('.whatever-passage').count(), 6);
  assert.equal(await page.locator('.project-connection-lists a').count(), 9);
  await page.goto(url + "#thoughts");
  await page.locator('[data-thought-view="graph"]').click();
  await page.locator(".thought-node").first().waitFor();
  assert.equal(await page.locator('.thought-node').count(), 37);
  await page.locator('.thought-node[data-node="relationships"]').click();
  assert.ok(await page.locator('.thought-panel').isVisible());
  await page.getByRole('button', { name: 'Close thought' }).click();
  await page.locator('[data-thought-view="index"]').click();
  await page.locator('#thought-search').fill('Modellect');
  assert.equal(await page.locator('.thought-index-row').count(), 1);
  await page.locator('.thought-index-row a').click();
  await page.locator('.thought-panel a[href$="#project-modellect"]').waitFor();
  await page.getByRole("button", { name: "Appearance settings" }).click();
  await page.getByLabel("Heading", { exact: true }).selectOption("Manrope");
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".constellation-heading h1")).fontFamily.includes("Manrope"));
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
