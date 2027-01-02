// Alioth learning-scenario checks: diagnostic -> answers -> score ->
// explanations -> saved result -> recommendation. Run: node scripts/check-learning.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const baseDir = (() => { const p = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); return p.endsWith(path.sep) ? p : p + path.sep; })();
let failed = false;
const fails = [];
function check(cond, label, detail) {
  if (cond) console.log('PASS', label);
  else { failed = true; fails.push(label + (detail ? ' :: ' + detail : '')); console.log('FAIL', label, detail || ''); }
}
function sliceFn(src, startMarker, endMarker) {
  const a = src.indexOf(startMarker);
  const b = endMarker ? src.indexOf(endMarker, a) : src.length;
  if (a < 0 || b < 0 || b <= a) return '';
  return src.slice(a, b);
}

const app = fs.readFileSync(baseDir + 'app.js', 'utf8');
const dataCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(baseDir + 'data.js', 'utf8'), dataCtx);
const C = dataCtx.window.FP_CONTENT;
check(!!C && Array.isArray(C.tests), 'data.js loads FP_CONTENT.tests');
const tests = C.tests || [];

/* ---- 1. Claimed count == real content ---- */
const reading = tests.filter(t => t.skill === 'Reading');
const listening = tests.filter(t => t.skill === 'Listening');
check(tests.length === 12, 'claimed 12 mock tests == data tests', 'data=' + tests.length);
check(reading.length === 7 && listening.length === 5, 'skill split 7 Reading / 5 Listening', reading.length + '/' + listening.length);
check(!app.includes('tests.length'), 'hero trust row prints no mock-count numeral');
{
  const declIdx = app.indexOf('wheelTick=null,wheelSpinning=false');
  const assignIdx = app.indexOf('wheelSpinning=false;page=');
  check(declIdx >= 0 && assignIdx > declIdx, 'wheelSpinning declared before startFresh assignment (no ReferenceError on ?start=1)');
  const indexHtml = fs.readFileSync(baseDir + 'index.html', 'utf8');
  check(!indexHtml.includes('id="mockCount"'), 'sidebar nav shows no hardcoded mock count');
  check(!app.includes('All 11 full mocks') && !app.includes('Все 11 полных'), 'pricing Free copy has no "11 mocks" numeral');
}
const totalQExpected = tests.reduce((n, t) => n + (t.questions || []).length, 0);
check(tests.every(t => (t.questions || []).length === 40), 'every mock has exactly 40 questions', 'total=' + totalQExpected);

/* ---- 2. Every question: correct answer + explanation ---- */
let badWhy = 0, badAnswer = 0, badShape = 0, totalQ = 0;
const badExamples = [];
for (const t of tests) {
  for (const q of t.questions || []) {
    totalQ++;
    if (!q.q || !String(q.q).trim()) { badShape++; if (badExamples.length < 5) badExamples.push(t.id + ' empty q'); }
    if (!q.why || String(q.why).trim().length < 5) { badWhy++; if (badExamples.length < 5) badExamples.push(t.id + ' missing why: ' + String(q.q || '').slice(0, 40)); }
    let ok = true;
    if (q.type === 'fill') ok = !!(q.answerText && String(q.answerText).trim() !== '');
    else if (q.type === 'multi') ok = Array.isArray(q.answer) && q.answer.length >= 1 && Array.isArray(q.options) && q.answer.every(a => Number.isInteger(a) && a >= 0 && a < q.options.length);
    else ok = Number.isInteger(q.answer) && Array.isArray(q.options) && q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length;
    if (!ok) { badAnswer++; if (badExamples.length < 5) badExamples.push(t.id + ' bad answer type=' + q.type + ' q=' + String(q.q || '').slice(0, 40)); }
  }
}
check(badWhy === 0, 'every question has an explanation (why)', badWhy + ' missing; ' + badExamples.join(' | '));
check(badAnswer === 0, 'every question has a valid correct answer for its type', badAnswer + ' bad');
check(badShape === 0, 'every question has non-empty text', badShape + ' empty');
console.log('INFO questions checked:', totalQ);

/* ---- 3. Structure per skill ---- */
check(reading.every(t => Array.isArray(t.passages) && t.passages.length === 3), 'every Reading mock has 3 passages');
check(listening.every(t => Array.isArray(t.sections) && t.sections.length === 4), 'every Listening mock has 4 sections');
let sectionQBad = 0;
for (const t of listening) for (const sec of t.sections || []) {
  if (Array.isArray(sec.questions) && sec.questions.length !== 10) sectionQBad++;
  if (!((sec.script && String(sec.script).trim()) || (sec.script1 && String(sec.script1).trim()))) sectionQBad++;
}
check(sectionQBad === 0, 'Listening sections: 10 questions + transcript each', sectionQBad + ' bad sections');

/* ---- 4. Audio: every referenced file exists (resolved as the player resolves it) ---- */
const safSrc = sliceFn(app, 'function sectionAudioFiles(', 'function listenStatus(');
check(!!safSrc, 'extracted sectionAudioFiles() from app.js');
const safCtx = {};
try { vm.runInNewContext(safSrc + ';this.fn=sectionAudioFiles;', safCtx); } catch (e) { console.log('eval sectionAudioFiles error', e.message); }
check(typeof safCtx.fn === 'function', 'sectionAudioFiles evaluates');
check(app.includes('audioBase') && app.includes('method:"HEAD"'), 'player probes audio/ prefix once (HEAD) before choosing path');
check(app.includes('triedAlt') && app.includes('miniAudio.alt'), 'players fall back to alternate filename layout on error (local audio/ vs Pages repo-root mp3s)');
let audioTotal = 0, audioMissing = 0;
const missingEx = [];
if (typeof safCtx.fn === 'function') {
  for (const t of listening) for (const sec of t.sections || []) {
    for (const f of safCtx.fn(sec)) {
      audioTotal++;
      const bare = f.indexOf('audio/') === 0 ? f.slice(6) : f;
      // Player resolves audio/<file> first, then bare <file>: accept either layout
      // (local folder vs GitHub Pages repo-root mp3s).
      if (!fs.existsSync(path.join(baseDir, 'audio', bare)) && !fs.existsSync(path.join(baseDir, bare))) { audioMissing++; if (missingEx.length < 5) missingEx.push(t.id + ' -> ' + bare); }
    }
  }
}
check(audioMissing === 0 && audioTotal >= 60, 'all referenced listening audio files exist on disk', audioTotal + ' refs, missing=' + audioMissing + ' ' + missingEx.join(' | '));

let sharedAudio = 0;
if (typeof safCtx.fn === 'function') for (const t of listening) { const seen = new Set(); for (const sec of t.sections) for (const f of safCtx.fn(sec)) { if (seen.has(f)) sharedAudio++; seen.add(f); } }
check(sharedAudio === 0, 'no recording is used by two sections of one mock', sharedAudio + ' shared');

/* ---- 4b. Answers cannot be guessed from their position ---- */
{
  const pos = {}; let n = 0, ng = 0, judged = 0;
  for (const t of tests) for (const q of t.questions) {
    if (/Not Given/.test(q.kind || '')) { judged++; if (/not given/i.test(q.options[q.answer])) ng++; }
    else if (Number.isInteger(q.answer) && q.options && q.options.length > 2) { n++; pos[q.answer] = (pos[q.answer] || 0) + 1; }
  }
  const top = Math.max(...Object.values(pos)) / n;
  check(top < 0.45, 'no answer position dominates', Math.round(top * 100) + '% at the commonest position');
  check(ng / judged > 0.15, 'Not Given is a real answer', ng + ' of ' + judged);
}
check(!app.includes('Built-in checker"') || app.includes('a.source!=="Built-in checker"'), 'bands invented by the old checker are ignored');
check(!/estBand/.test(app), 'the 5-question mini test shows no band');

/* ---- 5. Scoring logic (extracted from app.js) ---- */
const scoreCtx = {};
const scoreSrc = [
  sliceFn(app, 'function normAns(', 'function hasAns('),
  sliceFn(app, 'function isCorrect(', 'function ansText('),
  sliceFn(app, 'function band(', 'function finish('),
].join('\n');
try { vm.runInNewContext(scoreSrc + ';this.normAns=normAns;this.isCorrect=isCorrect;this.band=band;', scoreCtx); } catch (e) { console.log('eval scoring error', e.message); }
check(typeof scoreCtx.isCorrect === 'function' && typeof scoreCtx.band === 'function', 'extracted isCorrect()/band() from app.js');
if (scoreCtx.band) {
  const table = { rawBand: tests[0].rawBand };
  let mono = true;
  for (let n = 0; n < 40; n++) if (scoreCtx.band(table, n) > scoreCtx.band(table, n + 1)) mono = false;
  check(scoreCtx.band(table, 40) === 9 && scoreCtx.band(table, 39) === 9, 'band(39-40 correct) = 9.0', '40->' + scoreCtx.band(table, 40));
  check(scoreCtx.band(table, 30) === 7, 'band(30) = 7.0', '30->' + scoreCtx.band(table, 30));
  check(mono, 'band conversion is monotonic over raw 0..40');
  check(scoreCtx.band(table, 0) >= 1 && scoreCtx.band(table, 0) < 3, 'band(0) is a low floor band, not NaN', '0->' + scoreCtx.band(table, 0));
}
if (scoreCtx.isCorrect) {
  const fill = { type: 'fill', answerText: '2018', aliases: ['2018'] };
  check(scoreCtx.isCorrect(fill, ' 2018. ') === true, 'isCorrect fill: trim + trailing punctuation');
  check(scoreCtx.isCorrect(fill, '2019') === false, 'isCorrect fill: wrong value rejected');
  check(scoreCtx.isCorrect(fill, '') === false, 'isCorrect fill: empty rejected');
  const mcq = { type: 'mcq', answer: 1, options: ['a', 'b', 'c'] };
  check(scoreCtx.isCorrect(mcq, 1) === true && scoreCtx.isCorrect(mcq, 0) === false, 'isCorrect mcq by index');
  const multi = { type: 'multi', answer: [2, 3], options: ['a', 'b', 'c', 'd', 'e'] };
  check(scoreCtx.isCorrect(multi, [3, 2]) === true && scoreCtx.isCorrect(multi, [2]) === false, 'isCorrect multi order-insensitive');
}

/* ---- 6. Persistence: save -> checksum -> reload parse; tamper rejected ---- */
const freshSrc = sliceFn(app, 'function fresh(){', 'function fnv1a(');
const storeSrc = sliceFn(app, 'function fnv1a(', 'function load(){');
const mem = new Map();
const storeCtx = { localStorage: { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }, console };
try { vm.runInNewContext(freshSrc + '\n' + storeSrc + ';this.fresh=fresh;this.stateChecksum=stateChecksum;this.parseStored=parseStored;this.validState=validState;this.withDefaults=withDefaults;', storeCtx); } catch (e) { console.log('eval storage error', e.message); }
check(typeof storeCtx.parseStored === 'function', 'extracted storage core (fresh/checksum/parseStored)');
if (storeCtx.parseStored) {
  const st = storeCtx.fresh();
  st.profile = { name: 'Ali', target: '7.5' };
  st.attempts = [{ id: 'mock-1', skill: 'Listening', estimatedBand: 6.5, rawScore: 27, total: 40 }];
  st.meta = { schemaVersion: 4, rev: 1, updatedAt: new Date().toISOString(), deviceId: 'd_test' };
  delete st.meta.checksum;
  st.meta.checksum = storeCtx.stateChecksum(st);
  const raw = JSON.stringify(st);
  const parsed = storeCtx.parseStored(raw);
  check(!!parsed && parsed.attempts[0].estimatedBand === 6.5 && parsed.profile.target === '7.5', 'saved state survives a reload round-trip (attempt + profile intact)');
  const tampered = raw.replace('"Ali"', '"Bob"');
  check(storeCtx.parseStored(tampered) === null, 'tampered saved state is rejected by checksum (backup fallback can engage)');
  check(storeCtx.validState({}) === false && storeCtx.validState(parsed) === true, 'validState rejects shapeless objects');
  const norm = storeCtx.withDefaults({ attempts: 'bad', vocab: 7 });
  check(Array.isArray(norm.attempts) && Array.isArray(norm.vocab), 'withDefaults normalizes corrupt collections to arrays');
}

/* ---- 7. Scenario wiring in app.js (diagnostic -> result -> recommendation) ---- */
check((app.match(/t\('mvp\.preliminary'\)/g) || []).length >= 2, 'preliminary-estimate label wired into result surfaces (>=2)');
check(app.includes('mvp.vsPrevious') && app.includes('hist-delta'), 'history shows change vs previous attempt');
check(app.includes('S.attempts.unshift(a)') && app.includes('save();run=null;resultsMock'), 'finish() saves the attempt before showing results');
check(app.includes("list+'</div>'+nextStepHTML()"), 'mock result page ends with next-lesson recommendation');
check(app.includes('esc(q.why)') && app.includes('correctText(q)'), 'review renders correct answer + explanation per question');
check(app.includes('function renderMiniDone') && app.includes('mini-review'), 'mini-mock diagnostic renders score + review + recommendation');
check(app.includes('history-row') && app.includes('rawScore'), 'Results history lists attempts with raw score');

console.log(failed ? 'RESULT: FAIL (' + fails.length + ')' : 'RESULT: PASS');
if (failed) { console.log(fails.join('\n')); process.exit(1); }
