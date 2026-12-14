// Runtime used for the initial crawl on machines without Python installed.
// The supported, dependency-free Python entry point is crawler.py.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = 'https://docs.cnvcdp.com/';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const host = new URL(base).host;
const crawlDate = new Date().toISOString();
const queue = [base, 'https://docs.cnvcdp.com/affiliate/bao-cao', 'https://docs.cnvcdp.com/ung-dung/connector'];
const seen = new Set();
const records = [];

function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function slug(url) {
  return new URL(url).pathname.replace(/^\/+|\/+$/g, '').replace(/[^\p{L}\p{N}_.-]+/gu, '-') || 'index';
}
function cat(url) {
  const p = new URL(url).pathname.toLowerCase();
  if (/api|developer|token/.test(p)) return 'api';
  if (/use-case|vi-du|mau|kich-ban|case/.test(p)) return 'case-studies';
  if (/bat-dau|lo-trinh|huong-dan|training/.test(p)) return 'training';
  return 'documentation';
}
function toMarkdown(html) {
  const links = [];
  let text = html
    .replace(/<(script|style|svg|button)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<a\b[^>]*class=["'][^"']*header-anchor[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, '')
    .replace(/<img\b[^>]*alt=["']([^"']*)["'][^>]*>/gi, (_, alt) => `\n[Image: ${decode(alt)}]\n`)
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs, body) => {
      const href = attrs.match(/\bhref=["']([^"']+)["']/i)?.[1];
      const label = body.replace(/<[^>]+>/g, '').trim();
      if (href && label && !href.startsWith('#')) links.push(href);
      return href && label ? `[${label}](${href})` : body;
    })
    .replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, table) => {
      const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(([, row]) =>
        [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(([, cell]) => decode(cell.replace(/<[^>]+>/g, '').trim())));
      if (!rows.length) return '';
      const line = row => `| ${row.join(' | ')} |`;
      return `\n${line(rows[0])}\n${line(rows[0].map(() => '---'))}${rows.slice(1).map(row => `\n${line(row)}`).join('')}\n`;
    })
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, body) => `\n\n\`\`\`\n${decode(body.replace(/<[^>]+>/g, ''))}\n\`\`\`\n\n`)
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, body) => `\`${decode(body.replace(/<[^>]+>/g, ''))}\``)
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, body) => `\n\n${'#'.repeat(+n)} ${body.replace(/<[^>]+>/g, '')}\n\n`)
    .replace(/<li\b[^>]*>/gi, '\n- ').replace(/<\/(li|p|div|section|blockquote|tr|ul|ol)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ');
  text = decode(text).replace(/[\u200b\u200c\u200d\ufeff]/g, '').replace(/\[​\]\([^)]*\)/g, '').replace(/[\t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return { text, links };
}

while (queue.length && seen.size < 1500) {
  const url = queue.shift();
  if (seen.has(url)) continue;
  seen.add(url);
  try {
    const response = await fetch(url, { headers: { 'user-agent': 'CNV-Knowledge-Crawler/1.0' } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || slug(url).replaceAll('-', ' ')).replace(/\s*\|\s*Hướng dẫn CNV CDP\s*$/, '')).trim();
    const content = html.match(/<div\b(?=[^>]*class=["'][^"']*\bvp-doc\b)[^>]*>([\s\S]*?)(?=<footer\b)/i)?.[1] || html;
    const { text, links } = toMarkdown(content);
    for (const href of links) {
      try {
        const next = new URL(href, url);
        next.hash = '';
        if (next.protocol.startsWith('http') && next.host === host && !/\.(png|jpe?g|gif|svg|css|js|pdf|zip)$/i.test(next.pathname) && !seen.has(next.href) && !queue.includes(next.href)) queue.push(next.href);
      } catch {}
    }
    if (!text) {
      records.push({ url, title, file: '', status: 'empty' });
      continue;
    }
    const file = `raw/${cat(url)}/${slug(url)}.md`;
    const abs = join(root, file);
    await mkdir(dirname(abs), { recursive: true });
    const body = `---\ntitle: ${JSON.stringify(title)}\nsource_url: ${url}\ncrawled_at: ${crawlDate}\nsource_type: public_documentation\n---\n\n# ${title}\n\n${text}\n`;
    await writeFile(abs, body, 'utf8');
    records.push({ url, title, file, status: 'ok' });
    console.log(`[${seen.size}] ${url}`);
  } catch (error) {
    records.push({ url, title: '', file: '', status: `error: ${error.message}` });
    console.error(`FAILED ${url}: ${error.message}`);
  }
}

const index = ['# Source Index', '', `Crawl date: ${crawlDate}`, '', '| Status | Title | Source URL | Raw file |', '|---|---|---|---|',
  ...records.map(r => `| ${r.status} | ${r.title} | [${r.url}](${r.url}) | ${r.file} |`)];
await writeFile(join(root, 'SOURCE_INDEX.md'), `${index.join('\n')}\n`, 'utf8');
console.log(`Finished: ${records.filter(r => r.status === 'ok').length} pages saved from ${records.length} URLs.`);
