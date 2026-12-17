import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import vm from 'node:vm';
import { chromium } from '@playwright/test';
import deployment from '../data/deployment.json' with { type: 'json' };

const source = await readFile('studio-site/assets/history-research-data.js', 'utf8');
const data = JSON.parse(JSON.stringify(vm.runInNewContext(source + '\nhistoryResearch')));
const server = spawn(process.execPath, ['scripts/serve.mjs'], {
  env: { ...process.env, PREVIEW_PORT: '4177' }, stdio: 'inherit'
});
const base = 'http://127.0.0.1:4177' + deployment.basePath + '/';
const pageURL = base + '#project-we-have-a-history';
let browser;
try {
  for (let i = 0; i < 50; i++) {
    if ((await fetch(base).catch(() => null))?.ok) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => localStorage.setItem('mingjie-light-field', 'off'));
  await page.goto(pageURL);
  await page.locator('.episode-record').first().waitFor();
  assert.equal(await page.locator('.episode-record[open]').count(), 0);
  assert.deepEqual(await page.locator('.episode-record').evaluateAll(rows => rows.map(row => row.id)), data.episodes.map(episode => 'episode-' + episode.id));
  assert.deepEqual(new Set(data.episodes.map(episode => episode.id.toUpperCase())), new Set(data.source.appendixASelectedIds));
  for (const episode of data.episodes) {
    const row = page.locator('#episode-' + episode.id);
    await row.locator('summary').click();
    assert.deepEqual(await row.locator('.episode-context > p').allTextContents(), episode.context);
    assert.deepEqual(await row.locator('.episode-commentary > p').allTextContents(), episode.commentary);
    const turns = episode.conversations.flatMap(conversation => conversation.turns);
    assert.deepEqual(await row.locator('.source-speaker').allTextContents(), turns.map(turn => turn.speaker));
    assert.deepEqual(await row.locator('.source-turn > p:not(.source-speaker)').allTextContents(), turns.flatMap(turn => turn.paragraphs));
    await row.locator('summary').click();
  }
  for (const note of data.notes) {
    assert.deepEqual(await page.locator('#' + note.id + ' > p:not(.note-number)').allTextContents(), note.paragraphs);
  }
  assert.deepEqual(await page.locator('.reflective-introduction p').allTextContents(), data.notesIntroduction);
  for (const code of ['F', 'SL', 'AW', 'RR', '']) {
    await page.locator('[data-dimension="' + code + '"]').click();
    assert.equal(await page.locator('.episode-record:visible').count(), data.episodes.filter(episode => !code || episode.dimensions.includes(code)).length);
  }
  await page.locator('[data-dimension="RR"]').click();
  await page.goto(pageURL + '/episode-e26');
  await page.locator('#episode-e26[open]').waitFor();
  assert.equal(await page.locator('.episode-record:visible').count(), 12);
  await page.locator('#episode-e26 .episode-note-links a').click();
  await page.waitForURL('**/note-02');
  await page.waitForFunction(() => document.activeElement?.id === 'note-02');
  await page.locator('#note-02 > a').click();
  await page.waitForURL('**/episode-e26');
  await page.locator('#episode-e26[open]').waitFor();
  await page.reload();
  await page.locator('#episode-e26[open]').waitFor();
  await page.goto(base + '#episode-e49');
  await page.waitForURL('**/episode-e49');
  assert.ok(page.url().includes('project-we-have-a-history/episode-e49'));
  await page.locator('#episode-e49[open]').waitFor();
  await page.goto(pageURL);
  const feature = page.locator('.history-feature');
  const initialHeight = (await feature.boundingBox()).height;
  for (const label of ['Reveal response', 'Notice the musical references', 'Notice the production experience', 'Notice the computational language']) {
    await page.getByRole('button', { name: label, exact: true }).click();
  }
  assert.equal(await page.locator('#history-scene-f mark').innerText(), 'state transitions');
  await page.locator('#history-scene-f [data-study-action="replay"]').click();
  assert.equal(await page.locator('#history-scene-f .study-response').count(), 0);
  await page.getByRole('tab', { name: 'Shared Language', exact: true }).click();
  for (let i = 0; i < 4; i++) {
    await page.locator('[data-language-step="' + i + '"]').click();
    if (i < 3) assert.equal(await page.locator('#history-scene-sl .source-speaker').count(), 2);
  }
  await page.locator('.study-character').click();
  assert.match(await page.locator('#history-answer').innerText(), /ɯ\s+gɯd/);
  await page.locator('#history-scene-sl [data-study-action="replay"]').click();
  assert.equal(await page.locator('[data-language-step="0"]').getAttribute('aria-pressed'), 'true');
  await page.getByRole('tab', { name: 'Autobiographical Witnessing', exact: true }).click();
  await page.getByRole('button', { name: 'Revisit the earphone memory' }).click();
  assert.ok(await page.locator('#witnessing-memory').isVisible());
  assert.equal(await page.locator('#witnessing-memory .study-reflection > p:not(.source-subheading)').count(), 3);
  assert.equal(await page.locator('.history-earphones animate').count(), 0);
  await page.locator('#history-scene-aw [data-study-action="replay"]').click();
  assert.equal(await page.locator('#witnessing-memory').isVisible(), false);
  await page.getByRole('tab', { name: 'Rupture and Repair', exact: true }).click();
  for (let i = 0; i < 5; i++) await page.locator('#history-scene-rr [data-study-action="advance"]').click();
  assert.equal(await page.locator('#history-scene-rr .source-speaker').count(), 8);
  assert.match(await page.locator('#history-scene-rr .history-explanation').innerText(), /does not establish whether the underlying memory/);
  await page.locator('#history-scene-rr [data-study-action="replay"]').click();
  assert.equal(await page.locator('#history-scene-rr .source-speaker').count(), 2);
  assert.ok(Math.abs((await feature.boundingBox()).height - initialHeight) < 2);
  await page.getByRole('tab', { name: 'Familiarity', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.getByRole('tab', { name: 'Shared Language', exact: true }).getAttribute('aria-selected'), 'true');
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const name of ['Familiarity', 'Shared Language', 'Autobiographical Witnessing', 'Rupture and Repair']) {
      await page.getByRole('tab', { name, exact: true }).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    }
  }
  assert.equal(await page.locator('.research-stats').count(), 0);
  assert.equal(await page.locator('.project-personal-note').count(), 0);
  assert.deepEqual(errors, []);
  console.log('History Revision II: complete source rendering, 12 episodes, 6 notes, filters, anchors, four interactions, replay, keyboard, reduced motion and 1440/768/390/320px passed.');
} finally {
  await browser?.close();
  server.kill();
}
