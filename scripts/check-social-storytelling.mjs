#!/usr/bin/env node
// Structural/conservation checks, not an automated judgment of narrative quality or reach.
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { render } from './render-x-article.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const parse = async path => parseFrontmatter(await read(path));
const pilot = 'docs/social/pilots/endpoint-29-seconds/';
const { frontmatter: skill, content: instructions } = await parse('.agents/skills/social-storytelling/SKILL.md');
assert.equal(skill.name, 'social-storytelling');
assert(skill.description.length <= 250 && skill.description.startsWith('Trigger:'));
assert(skill.license && skill.metadata.author && skill.metadata.version);
const headings = ['Activation Contract', 'Hard Rules', 'Decision Gates', 'Execution Steps', 'Output Contract', 'References'];
assert.deepEqual([...instructions.matchAll(/^## (.+)$/gm)].map(match => match[1]), headings);
await access(new URL('.agents/skills/social-storytelling/references/editorial-review.md', root));

const x = await parse(pilot + 'x-article-es.md');
const linkedin = await parse(pilot + 'linkedin-post-en.md');
for (const [draft, lang, format] of [[x, 'es', 'x-article'], [linkedin, 'en', 'linkedin-post']]) {
  assert.equal(draft.frontmatter.lang, lang);
  assert.equal(draft.frontmatter.format, format);
  assert.equal(draft.frontmatter.status, 'review-only');
  assert.equal(draft.frontmatter.draft, true);
  assert.equal(draft.frontmatter.publish, false);
  assert(draft.frontmatter.source.startsWith('src/content/articles/'));
  assert(draft.frontmatter.cover.startsWith(pilot));
  assert(draft.frontmatter.coverAlt.trim());
  await access(new URL(draft.frontmatter.source, root));
  await access(new URL(draft.frontmatter.cover, root));
}
assert(linkedin.content.trim().length <= 3000, 'LinkedIn post must fit installed provider limit');
const original = await parse(x.frontmatter.source);
const php = value => [...value.matchAll(/```php\n([\s\S]*?)```/g)].map(match => match[1]);
assert.equal(php(original.content).length, 1);
assert.deepEqual(php(x.content), php(original.content), 'Keep the original PHP example exactly');
for (const term of ['completeExecution()', 'OpenAI/Gemini', 'DomPDF', 'Resend', 'ShouldQueue',
  'lockForUpdate', 'Mail::to()->send()', 'tries=3', 'Mail::assertQueued', '<env>', '$_SERVER',
  'Queue::fake()', 'assertPushed()', 'handle()', 'docker compose restart api worker', 'php artisan queue:restart']) {
  assert(original.content.includes(term), `Expected source evidence: ${term}`);
  assert(x.content.includes(term), `Missing technical detail: ${term}`);
}
for (const match of x.content.matchAll(/!\[[^\]]*\]\((\/articles\/[^)]+)\)/g)) {
  await access(new URL('public' + match[1], root));
}
for (const [lang, label] of [['es', 'email de encuesta'], ['en', 'survey email']]) {
  const svg = await read(pilot + `cover-${lang}.svg`);
  assert(svg.includes(label));
  assert(!svg.includes('encuesta + WhatsApp') && !svg.includes('survey + WhatsApp'));
}
const html = await render(x.content);
assert(html.length > 5000 && html.length <= 100000, 'Complete native X Article, not a thread summary');
assert(!/<(?:ol|table|code|pre|img|script|style|iframe)\b/.test(html));
assert(html.includes('<h2>') && html.includes('<h3>'));
assert(html.includes('Costo: ~5–15 s'));
assert(html.includes('GenerateMaintenanceExecutiveReportJob::dispatch($mr-&gt;id, $user-&gt;id);'));
assert(html.includes('&lt;env&gt;') && html.includes('$_SERVER'));
assert(html.includes('no un benchmark reproducible'));
assert(html.includes('https://mauriciosuarez.dev/es/articulos/endpoint-29-segundos/'));
console.log(`PASS: local skill metadata, review-only drafts, exact PHP, technical details/assets and native X HTML (${html.length} chars); LinkedIn (${linkedin.content.trim().length}/3000 chars). No network. Editorial review remains manual.`);

const memory = 'docs/social/pilots/agent-memory-current-decisions/';
const memoryX = await parse(memory + 'x-article-es.md');
const memoryLinkedin = await parse(memory + 'linkedin-post-en.md');
for (const [draft, lang, format] of [[memoryX, 'es', 'x-article'], [memoryLinkedin, 'en', 'linkedin-post']]) {
  assert.equal(draft.frontmatter.lang, lang);
  assert.equal(draft.frontmatter.format, format);
  assert.equal(draft.frontmatter.draft, true);
  assert.equal(draft.frontmatter.status, 'review-only');
  assert.equal(draft.frontmatter.publish, false);
  assert(draft.frontmatter.coverAlt.trim().length > 0 && draft.frontmatter.coverAlt.length <= 500);
  const source = await parse(draft.frontmatter.source);
  assert.equal(source.frontmatter.draft, false);
  assert.equal(source.frontmatter.lang, lang);
  const section = lang === 'es' ? 'articulos' : 'writing';
  assert.equal(draft.frontmatter.articleURL, `https://mauriciosuarez.dev/${lang}/${section}/${source.frontmatter.routeSlug}/`);
  assert.equal(draft.content.split(draft.frontmatter.articleURL).length - 1, 1);
  const cover = await readFile(new URL(draft.frontmatter.cover, root));
  const approved = await readFile(new URL('public' + source.frontmatter.ogImage, root));
  assert(cover.equals(approved), 'Reuse approved cover bytes without changing the design');
  assert.equal(cover.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(cover.readUInt32BE(16), 1200);
  assert.equal(cover.readUInt32BE(20), 630);
}
const memorySource = await parse(memoryX.frontmatter.source);
assert.equal(memoryX.frontmatter.title, memorySource.frontmatter.title);
const attribution = `Publicado originalmente en [mauriciosuarez.dev](${memoryX.frontmatter.articleURL}).`;
assert.equal(memoryX.content.trim(), memorySource.content.trim() + '\n\n' + attribution, 'Preserve every approved paragraph, YAML, caption and source in X');
const memoryHTML = (await read(memory + 'x-article-es.html')).trim();
assert.equal(memoryHTML, await render(memoryX.content), 'Export must match the existing native renderer');
assert(memoryHTML.length > 5000 && memoryHTML.length <= 100000);
assert(!/<(?:ol|table|code|pre|img|script|style|iframe)\b/.test(memoryHTML));
for (const match of memorySource.content.matchAll(/!\[[^\]]*\]\((\/articles\/[^)]+)\)/g)) {
  assert(memoryHTML.includes(`href="https://mauriciosuarez.dev${match[1]}"`), 'Keep descriptive diagram links');
}
assert(memoryLinkedin.content.trim().length <= 3000);
for (const term of ['hypothetical example', 'Current rules', 'Execution evidence', 'unknown', 'proposed procedure', 'not a benchmark result', 'Liao.gg', 'Anthropic']) {
  assert(memoryLinkedin.content.includes(term), `Keep claim boundaries in LinkedIn: ${term}`);
}
const liveManifest = await read('docs/social-drafts.json');
assert(!liveManifest.includes('agent-memory-current-decisions'), 'Review-only resources must stay outside the operational manifest');
console.log(`PASS: memory review-only X (${memoryHTML.length}/100000 chars) and LinkedIn (${memoryLinkedin.content.trim().length}/3000 chars), entire source preserved, localized URLs/alt, approved 1200x630 covers and descriptive diagram links. No API/upload/schedule.`);
