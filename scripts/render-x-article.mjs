#!/usr/bin/env node
// Reuse Astro's installed Markdown renderer; X Articles accept a smaller HTML vocabulary.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMarkdownProcessor, parseFrontmatter } from '@astrojs/markdown-remark';
import { fromHtml } from 'hast-util-from-html';

const origin = 'https://mauriciosuarez.dev';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = node => node.type === 'text' ? node.value : (node.children ?? []).map(text).join('');
function href(value) {
  const url = new URL(value, origin);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsafe article link');
  return escape(url.href).replaceAll('"', '&quot;');
}
function html(node) {
  if (node.type === 'text') return escape(node.value);
  const children = () => (node.children ?? []).map(html).join('');
  if (node.type === 'root') return children();
  if (node.type !== 'element') throw new Error('Unsupported article node');
  const tag = node.tagName;
  if (['script', 'style', 'iframe'].includes(tag)) throw new Error('Unsafe article HTML');
  if (tag === 'a') return `<a href="${href(node.properties.href)}">${children()}</a>`;
  if (tag === 'img') return `<a href="${href(node.properties.src)}">Ilustración: ${escape(node.properties.alt ?? '')}</a>`;
  // X's native converter has no table/code blocks: keep every cell and code line as text.
  if (tag === 'table') {
    const rows = node.children.flatMap(section => section.children ?? []).filter(row => row.tagName === 'tr');
    const headings = rows[0].children.filter(cell => cell.tagName === 'th').map(text);
    return '<ul>' + rows.slice(1).map(row => '<li>' + row.children.filter(cell => cell.tagName === 'td')
      .map((cell, i) => `${escape(headings[i])}: ${html(cell)}`).join(' · ') + '</li>').join('') + '</ul>';
  }
  if (tag === 'pre') return `<p>${escape(text(node))}</p>`;
  // This Postiz build strips <ol> at API ingestion, despite its X documentation.
  if (tag === 'ol') return node.children.filter(child => child.tagName === 'li')
    .map((item, i) => `<p>${i + 1}. ${item.children.map(html).join('')}</p>`).join('');
  if (['p', 'h1', 'h2', 'h3', 'ul', 'li', 'strong', 'u'].includes(tag)) return `<${tag}>${children()}</${tag}>`;
  return children();
}
const processor = await createMarkdownProcessor({ syntaxHighlight: false });
export async function render(content) {
  const result = await processor.render(content);
  return html(fromHtml(result.code, { fragment: true })).trim();
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain && process.argv[2] === '--self-test') {
  const result = await render('## Sección\n\n**Completo** y [proyecto](/es/proyectos/mantto/).\n\n| Trabajo | Costo |\n| --- | --- |\n| PDF | 3 s |\n\n```php\nif ($n < 1) {\n  run();\n}\n```\n\n![Diagrama](/articles/ejemplo.svg)');
  assert(result.includes('<h2>Sección</h2>'));
  assert(result.includes('Trabajo: PDF · Costo: 3 s'));
  assert(result.includes('if ($n &lt; 1) {\n  run();\n}'));
  assert(result.includes('href="https://mauriciosuarez.dev/es/proyectos/mantto/"'));
  assert(result.includes('Ilustración: Diagrama'));
  assert(!/<(?:table|pre|code|img|ol)\b/.test(result));
  const ordered = await render('1. Primero\n2. **Segundo**');
  assert.equal(ordered, '<p>1. Primero</p><p>2. <strong>Segundo</strong></p>');
  assert.throws(() => href('javascript:alert(1)'));
  console.log('PASS: complete headings, table cells, code, illustration links and safe absolute URLs; no network');
} else if (isMain) {
  const filename = process.argv[2];
  if (!filename || basename(filename) !== filename || !filename.endsWith('-es.md')) throw new Error('Expected a Spanish article filename');
  const root = fileURLToPath(new URL('../src/content/articles/', import.meta.url));
  const { frontmatter, content } = parseFrontmatter(await readFile(resolve(root, filename), 'utf8'));
  if (frontmatter.draft !== false || frontmatter.lang !== 'es' || !frontmatter.title?.trim()) throw new Error('Expected a published Spanish article');
  const body = await render(content);
  if (!body || body.length > 100000) throw new Error('Invalid X Article length');
  console.log(JSON.stringify({ title: frontmatter.title, html: body + '\n<p>Publicado originalmente en <a href="{article_url}">mauriciosuarez.dev</a>.</p>' }));
}
