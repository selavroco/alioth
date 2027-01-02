// Alioth SEO checks: crawlable static skill pages (EN/RU/UZ), canonical,
// hreflang, sitemap and robots under the /alioth/ GitHub Pages base path.
// Run: node scripts/check-seo.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const baseDir = (() => { const p = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); return p.endsWith(path.sep) ? p : p + path.sep; })();
const SITE = 'https://selavroco.github.io/alioth';
const skills = ['listening', 'reading', 'writing', 'speaking'];
const langs = ['en', 'ru', 'uz'];
const urlFor = (key, lang) => SITE + '/' + key + '/' + (lang === 'en' ? '' : lang + '/');
const relFor = (key, lang) => key + '/' + (lang === 'en' ? 'index.html' : lang + '/index.html');

let failed = false;
const fails = [];
function check(cond, label, detail) {
  if (cond) console.log('PASS', label);
  else { failed = true; fails.push(label + (detail ? ' :: ' + detail : '')); console.log('FAIL', label, detail || ''); }
}
const meta = (html, re) => { const m = html.match(re); return m ? m[1].trim() : ''; };
const stripText = html => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/\s+/g, ' ').trim();

const titles = new Set(), descs = new Set(), h1s = new Set();
let pagesOk = 0;

for (const key of skills) {
  for (const lang of langs) {
    const rel = relFor(key, lang);
    const label = rel;
    const file = baseDir + rel;
    if (!fs.existsSync(file)) { check(false, label + ' exists'); continue; }
    const html = fs.readFileSync(file, 'utf8');
    const problems = [];
    const title = meta(html, /<title>([\s\S]*?)<\/title>/i);
    const desc = meta(html, /<meta name="description" content="([^"]*)"/i);
    const canon = meta(html, /<link rel="canonical" href="([^"]*)"/i);
    const h1matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => stripText(m[1]));
    const textLen = stripText(html).length;

    if (!title) problems.push('no title');
    else {
      if (titles.has(title)) problems.push('duplicate title');
      titles.add(title);
      if (!/Alioth/i.test(title)) problems.push('title missing Alioth');
      if (/FluentPath/i.test(title)) problems.push('title contains FluentPath');
    }
    if (!desc) problems.push('no meta description');
    else {
      if (descs.has(desc)) problems.push('duplicate description');
      descs.add(desc);
      if (desc.length < 70 || desc.length > 320) problems.push('description length ' + desc.length);
    }
    if (canon !== urlFor(key, lang)) problems.push('canonical=' + canon);
    for (const l2 of langs) {
      const want = `<link rel="alternate" hreflang="${l2}" href="${urlFor(key, l2)}">`;
      if (!html.includes(want)) problems.push('missing hreflang ' + l2);
    }
    if (!html.includes(`hreflang="x-default"`)) problems.push('missing hreflang x-default');
    if (!new RegExp(`<html lang="${lang}"`).test(html)) problems.push('wrong html lang');
    if (h1matches.length !== 1) problems.push('h1 count=' + h1matches.length);
    else {
      if (h1s.has(h1matches[0])) problems.push('duplicate h1');
      h1s.add(h1matches[0]);
      if (!h1matches[0]) problems.push('empty h1');
    }
    if (!/<meta property="og:title"/i.test(html)) problems.push('no og:title');
    if (!/<meta property="og:url" content="([^"]*)"/i.test(html) || meta(html, /<meta property="og:url" content="([^"]*)"/i) !== urlFor(key, lang)) problems.push('og:url mismatch');
    if (textLen < 1200) problems.push('visible text too short: ' + textLen);
    // navigation: home, app CTA, diagnostic, other skills (same language)
    const mustLink = [SITE + '/', SITE + '/?start=1'];
    for (const s2 of skills) if (s2 !== key) mustLink.push(urlFor(s2, lang));
    for (const l2 of langs) mustLink.push(urlFor(key, l2));
    for (const u of mustLink) if (!html.includes('href="' + u + '"')) problems.push('missing link ' + u);
    if (!html.includes(SITE + '/#mocks') && !html.includes(SITE + '/#writing') && !html.includes(SITE + '/#speaking')) problems.push('missing app practice CTA');
    if (!html.includes('<script type="application/ld+json">')) problems.push('no JSON-LD');
    if (html.includes('<span>Practice →</span>') || html.includes('<span>Практика →</span>') || html.includes('<span>Mashq →</span>')) problems.push('duplicated Practice span in skill card');
    if (key === 'writing' || key === 'speaking') {
      const kw = { en: 'server-side AI evaluation', ru: 'серверная AI-проверка', uz: 'server AI tekshiruvi' }[lang];
      if (!html.includes(kw)) problems.push('missing server-evaluation disclaimer: ' + kw);
    }

    if (problems.length) check(false, label, problems.join('; '));
    else { pagesOk++; console.log('PASS', label, '| title:', title.slice(0, 60), '| text chars:', textLen); }
  }
}
check(pagesOk === 12, 'all 12 SEO pages valid (4 skills x EN/RU/UZ)', pagesOk + '/12');

/* sitemap.xml */
const smPath = baseDir + 'sitemap.xml';
check(fs.existsSync(smPath), 'sitemap.xml exists at base path');
if (fs.existsSync(smPath)) {
  const sm = fs.readFileSync(smPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const expected = [SITE + '/', ...skills.flatMap(k => langs.map(l => urlFor(k, l)))];
  const missing = expected.filter(u => !locs.includes(u));
  check(missing.length === 0, 'sitemap lists root + all 12 skill pages', missing.join(', '));
  check(locs.length === expected.length, 'sitemap entry count matches', locs.length + ' vs ' + expected.length);
  check(sm.includes('xmlns:xhtml'), 'sitemap declares xhtml namespace for hreflang');
  const altCount = (sm.match(/xhtml:link/g) || []).length;
  check(altCount >= 48, 'sitemap contains hreflang alternates (>=48)', String(altCount));
  let xmlOk = true;
  try {
    if (!sm.trim().startsWith('<?xml')) xmlOk = false;
    if (!sm.trim().endsWith('</urlset>')) xmlOk = false;
  } catch (e) { xmlOk = false; }
  check(xmlOk, 'sitemap is well-formed XML envelope');
}

/* robots.txt */
const rbPath = baseDir + 'robots.txt';
check(fs.existsSync(rbPath), 'robots.txt exists');
if (fs.existsSync(rbPath)) {
  const rb = fs.readFileSync(rbPath, 'utf8');
  check(rb.includes('Sitemap: ' + SITE + '/sitemap.xml'), 'robots.txt points at /alioth/sitemap.xml');
  check(/User-agent:\s*\*/i.test(rb) && /Allow:\s*\//.test(rb), 'robots.txt allows crawling');
}

/* root app page: canonical + discovery links to SEO pages */
const root = fs.readFileSync(baseDir + 'index.html', 'utf8');
check(meta(root, /<link rel="canonical" href="([^"]*)"/i) === SITE + '/', 'root app canonical is /alioth/');
for (const key of skills) {
  check(root.includes('href="' + urlFor(key, 'en') + '"'), 'root links to ' + key + ' SEO page');
}

console.log(failed ? 'RESULT: FAIL (' + fails.length + ')' : 'RESULT: PASS');
if (failed) { console.log(fails.join('\n')); process.exit(1); }
