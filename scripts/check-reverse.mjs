import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import vm from 'node:vm';
import { chromium } from '@playwright/test';
import deployment from '../data/deployment.json' with { type: 'json' };

const data = JSON.parse(JSON.stringify(vm.runInNewContext(await readFile('studio-site/assets/reverse-research-data.js', 'utf8') + '\nreverseResearch')));
for (const [task, count] of [['hipi', 4], ['yingchen', 10]]) {
  const d = data[task], bytes = await readFile('studio-site/' + d.src);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), d.sha256);
  assert.equal(d.stimuli.length, count);
  assert.equal(d.sample_rate, 48000); assert.equal(d.subtype, 'PCM_24');
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  if (task === 'hipi') {
    assert.equal(d.stimuli.map(s => s.human_reference_label).join(''), 'FLNR');
    assert.equal(d.stimuli.map(s => s.physical_ground_truth_label).join(''), 'LRRL');
  } else {
    assert.equal(d.stimuli.reduce((n, s) => n + s.human_reference_contribution, 0), 5);
    assert.equal(d.stimuli.reduce((n, s) => n + s.physical_event_count, 0), 13);
  }
}
assert.ok(data.abstract.includes('human-easy, machine-hard'));
assert.ok(data.abstract.includes('reverse-capability verification substantially'));
assert.equal(data.usability[2][4], null);
assert.deepEqual(data.acceptance, [['HIPI',78,19], ['YINGCHEN',90,17], ['HIPI + YINGCHEN',76,3]]);

const server = spawn(process.execPath, ['scripts/serve.mjs'], { env: { ...process.env, PREVIEW_PORT: '4178' }, stdio: 'inherit' });
const base = 'http://127.0.0.1:4178' + deployment.basePath + '/';
let browser;
try {
  for (let i = 0; i < 50; i++) {
    if ((await fetch(base).catch(() => null))?.ok) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  const range = await fetch(base + data.hipi.src, { headers: { Range: 'bytes=0-43' } });
  assert.equal(range.status, 206); assert.equal((await range.arrayBuffer()).byteLength, 44);
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const errors = [], bad = [], wavRequests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) bad.push([r.status(), r.url()]); });
  page.on('request', r => { if (/\.wav(?:$|\?)/.test(r.url())) wavRequests.push(r.url()); });
  await page.addInitScript(() => localStorage.setItem('mingjie-light-field', 'off'));
  await page.goto(base + '#works');
  await page.goto(base + '#project-reverse-capability');
  await page.locator('.reverse-exhibit').waitFor();
  assert.equal(wavRequests.length, 0, 'Audio must not load on Works or initial project visit');
  assert.equal(await page.locator('.reverse-reveal:not([hidden])').count(), 0);
  assert.equal(await page.locator('.reverse-spectrogram,.reverse-count-timeline').count(), 0);
  const hipi = page.locator('#reverse-panel-hipi');
  assert.ok(await hipi.locator('.reverse-submit').isDisabled());
  await hipi.locator('.reverse-letters').fill('invalid');
  assert.ok(await hipi.locator('.reverse-submit').isDisabled());
  await hipi.locator('.reverse-letters').fill('f l n r');
  assert.ok(await hipi.locator('.reverse-submit').isEnabled());
  await hipi.locator('.reverse-submit').click();
  assert.deepEqual(await hipi.locator('.reverse-answers b').allTextContents(), ['FLNR', 'FLNR', 'LRRL']);
  assert.match(await hipi.locator('.reverse-verdict').innerText(), /matches the human-reference/);
  assert.equal(await hipi.locator('.reverse-analysis-table tbody tr').count(), 4);
  assert.equal(await hipi.locator('.reverse-answers > div').first().evaluate(el => getComputedStyle(el).animationName), 'none');
  await hipi.locator('[data-segment="1"]').click();
  assert.match(await hipi.locator('.reverse-segment-detail').innerText(), /high-frequency/);
  await hipi.locator('.reverse-segment-replay').click();
  await page.waitForFunction(() => { const a = document.querySelector('#reverse-panel-hipi audio'); return a.readyState >= 2 && !a.paused && a.currentTime > 23.9; });
  const native = await hipi.locator('audio').evaluate(a => ({ duration: a.duration, volume: a.volume, rate: a.playbackRate, time: a.currentTime }));
  assert.ok(Math.abs(native.duration - data.hipi.duration_seconds) < .01);
  assert.equal(native.volume, 1); assert.equal(native.rate, 1);
  assert.ok(native.time >= data.hipi.stimuli[1].start_sample / 48000);
  assert.ok(Number(await hipi.locator('.reverse-playhead').getAttribute('x1')) > 200);
  await page.locator('#reverse-tab-yingchen').click();
  assert.equal(await hipi.locator('audio').evaluate(a => a.paused), true);
  const ying = page.locator('#reverse-panel-yingchen');
  assert.doesNotMatch(await ying.innerText(), /10 generated|13 physical|reference count is/);
  await ying.locator('.reverse-count').fill('-1'); assert.ok(await ying.locator('.reverse-submit').isDisabled());
  await ying.locator('.reverse-count').fill('1.5'); assert.ok(await ying.locator('.reverse-submit').isDisabled());
  await ying.locator('.reverse-count').fill('0'); assert.ok(await ying.locator('.reverse-submit').isEnabled());
  await ying.locator('.reverse-count').fill('5'); await ying.locator('.reverse-submit').click();
  assert.deepEqual(await ying.locator('.reverse-answers b').allTextContents(), ['5','5','13']);
  assert.equal(await ying.locator('.reverse-event-select button').count(), 10);
  await ying.locator('[data-segment="6"]').click();
  assert.match(await ying.locator('.reverse-segment-detail').innerText(), /63 samples \(1.3125 ms/);
  await ying.locator('.reverse-segment-replay').click();
  await page.waitForFunction(() => { const a = document.querySelector('#reverse-panel-yingchen audio'); return a.readyState >= 2 && !a.paused && a.currentTime > 17.5; });
  await page.waitForTimeout(1300);
  assert.equal(await ying.locator('audio').evaluate(a => a.paused), true, 'Segment replay stops at recorded end');
  await ying.locator('.reverse-play').click();
  await page.waitForTimeout(150);
  await page.locator('#nav a[href="#about"]').click();
  await page.waitForFunction(() => !ReverseFeatures.controller.active);
  assert.equal(await page.locator('#reverse-panel-yingchen audio').evaluate(a => a.paused), true);
  assert.equal(await page.evaluate(() => ReverseFeatures.controller.frame), 0);
  assert.equal(await page.evaluate(() => ReverseFeatures.controller.active), false);
  await page.goto(base + '#project-reverse-capability');
  await ying.locator('.reverse-try-again').click();
  assert.equal(await ying.locator('.reverse-reveal').isHidden(), true);
  await page.locator('#reverse-tab-hipi').focus(); await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#reverse-tab-yingchen').getAttribute('aria-selected'), 'true');
  await page.keyboard.press('Home');
  assert.equal(await page.locator('#reverse-tab-hipi').getAttribute('aria-selected'), 'true');
  await hipi.locator('.reverse-try-again').click();
  for (const [i, letter] of ['R','F','L','N'].entries()) {
    await hipi.locator('fieldset').nth(i).locator('label').filter({hasText: new RegExp('^' + letter + '$')}).click();
  }
  await hipi.locator('.reverse-submit').click();
  assert.match(await hipi.locator('.reverse-verdict').innerText(), /differs from the human-reference/);
  await page.screenshot({ path: 'output/playwright/reverse-desktop.png', fullPage: true });
  for (const width of [320,390,768]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Page overflow at ' + width);
    for (const button of await page.locator('.reverse-slots label').all()) {
      assert.ok((await button.boundingBox()).width >= 44, 'Radio target remains usable at ' + width);
    }
    await page.screenshot({ path: `output/playwright/reverse-${width}.png`, fullPage: true });
    await page.locator('#reverse-tab-yingchen').click();
    await ying.locator('.reverse-count').fill('13'); await ying.locator('.reverse-submit').click();
    assert.match(await ying.locator('.reverse-verdict').innerText(), /differs from the human-reference/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await ying.locator('.reverse-try-again').click(); await page.locator('#reverse-tab-hipi').click();
  }
  await page.setViewportSize({width:1440,height:900});
  assert.match(await page.locator('.reverse-framework .reverse-paper-figure img').getAttribute('src'), /comparison-figure-1\.png$/);
  assert.match(await page.locator('.reverse-design .reverse-paper-figure img').getAttribute('src'), /framework-figure-2\.png$/);
  const connectionLinks = await page.locator('.project-connections a').evaluateAll(a => a.map(x=>x.hash));
  assert.equal(connectionLinks.length, 10);
  assert.ok(connectionLinks.includes('#constellation/node/psychoacoustics'));
  assert.ok(connectionLinks.includes('#project-listen-reason-bypass'));
  await page.goto(base + '#project-whatever-we-are');
  await page.waitForFunction(() => ReverseFeatures.controller === null);
  assert.equal(await page.locator('.whatever-exhibit').count(), 1);
  await page.goto(base + '#project-reverse-capability');
  await page.locator('.reverse-exhibit').waitFor();
  assert.equal(await page.locator('.reverse-reveal:not([hidden])').count(), 0);
  assert.deepEqual(errors, []); assert.deepEqual(bad, []);
  console.log('Reverse-Capability: WAV hashes, answers, range playback, seeking, segment stop, reveal, keyboard, lifecycle, 320/390/768/1440px and all 10 connections passed.');
} finally {
  await browser?.close(); server.kill();
}
