// Alioth monetization honesty checks: no fake discounts, countdowns,
// social-proof counters, invented guarantees or rigged prize wheels.
// Run: node scripts/check-pricing.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const baseDir = (() => { const p = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); return p.endsWith(path.sep) ? p : p + path.sep; })();
const app = fs.readFileSync(baseDir + 'app.js', 'utf8');
let failed = false;
const fails = [];
function check(cond, label, detail) {
  if (cond) console.log('PASS', label);
  else { failed = true; fails.push(label + (detail ? ' :: ' + detail : '')); console.log('FAIL', label, detail || ''); }
}

/* Removed dishonest mechanics must stay removed (whole app.js) */
const bannedGlobal = [
  'function wheel(){', 'spinWheel', 'function showSale', 'showSale(',
  '100% СКИДКА', '230 000 сум', 'pcSocial', 'pcTimer', 'Скидка истекает',
  '2 847 отзывов', '700 000+', '10 000+', '4.8 из 5',
  '300 мок-тестов', 'Индивидуальный куратор',
  'Гарантия возврата', 'Гарантия результата', 'Проверяем гарантию',
  'VISA · MasterCard', 'человек начали подготовку'
];
for (const b of bannedGlobal) check(!app.includes(b), 'removed fake element absent: ' + b);

/* Pricing slice checks */
const pStart = app.indexOf('function pricing(){');
const pEnd = app.indexOf('function updateWritePace(){', pStart);
const pricing = pStart >= 0 && pEnd > pStart ? app.slice(pStart, pEnd) : '';
check(!!pricing, 'pricing() found');
check(!/Гарант/.test(pricing), 'no guarantee claims inside pricing()');
check(!pricing.includes('/ день') && !pricing.includes('/ day'), 'no per-day price framing (full totals only)');
check(!pricing.includes('setInterval'), 'no ticking countdown timer in pricing()');
check(pricing.includes('pc-off'), 'Free plan shows limitations explicitly (pc-off rows)');

/* Price math: parse constants, recompute the displayed saving */
const mMonth = pricing.match(/PRO_MONTH=(\d+)/);
const mYear = pricing.match(/PRO_YEAR=(\d+)/);
check(!!mMonth && !!mYear, 'PRO_MONTH / PRO_YEAR constants declared');
if (mMonth && mYear) {
  const month = Number(mMonth[1]), year = Number(mYear[1]);
  const pct = Math.round((month * 12 - year) / (month * 12) * 100);
  const per = Math.round(year / 12);
  console.log('INFO prices: month=' + month + ' year=' + year + ' computed saving=' + pct + '% perMonth=' + per);
  check(Number.isInteger(month) && month > 0 && year > 0 && year < month * 12, 'year price is below 12 monthly payments');
  check(pricing.includes('PRO_MONTH*12-PRO_YEAR'), 'displayed saving percent is computed from the constants, not hardcoded');
  check(pricing.includes('perMonth') && pricing.includes('Math.round(PRO_YEAR/12)'), 'monthly equivalent is computed from the year price');
}

/* Terms must state cancellation + no-charge-yet honestly */
check(/отмен/i.test(pricing), 'cancellation terms present (RU string)');
check(pricing.includes('nothing is charged today') || pricing.includes('ничего не списывается') || pricing.includes('hech narsa yechilmaydi'), 'honest no-charge-until-payment-launch note present');
check(pricing.includes('49000') || pricing.includes('PRO_MONTH'), 'full monthly price constant shown to users');
check(pricing.includes('0 ') || pricing.includes("0 '+esc(sum)"), 'Free plan shows explicit 0 price');

/* Loader honesty: planLoading must not fake progress */
const lStart = app.indexOf('function planLoading(){');
const lEnd = app.indexOf('function planGetAccess(){', lStart);
const loading = lStart >= 0 && lEnd > lStart ? app.slice(lStart, lEnd) : '';
check(!!loading && !loading.includes('setInterval'), 'planLoading has no fake progress interval');
check(loading.includes('pricing()'), 'planLoading goes straight to pricing');

console.log(failed ? 'RESULT: FAIL (' + fails.length + ')' : 'RESULT: PASS');
if (failed) { console.log(fails.join('\n')); process.exit(1); }
