// Runloop live QA sweep.
// Opens the running prototype (default http://127.0.0.1:4323) in a real browser and
//   1. loads every screen × state from prototype/index.html, in light and dark,
//   2. taps every visible control on each screen's main state,
// and records script errors, broken links, layout overflow, unrendered {{holes}},
// small tap targets and unlabeled controls. Writes report.md, report.json and screenshots.
//
// Usage: node sweep.mjs [--headed] [--slow] [--only=Home,Chat] [--no-dark] [--no-taps] [--base=URL]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, v] = a.replace(/^--/, '').split('=');
  return [k, v ?? true];
}));
const BASE = (args.base || 'http://127.0.0.1:4323').replace(/\/$/, '');
const HEADED = !!args.headed;
const SLOW = args.slow ? 350 : 0;
const ONLY = args.only ? String(args.only).split(',') : null;
const W = 390, H = 844;

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const OUT = path.resolve('runs', stamp);
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });

// ---- read the screen/state list from the live prototype -------------------
let indexHtml;
try { indexHtml = await (await fetch(BASE + '/index.html')).text(); }
catch { console.error(`Can't reach ${BASE}. Start it: cd prototype && python3 -m http.server 4323`); process.exit(2); }
const m = indexHtml.match(/const SCREENS = (\[[\s\S]*?\n\]);/);
if (!m) { console.error('Could not find SCREENS in index.html'); process.exit(2); }
let SCREENS = new Function('return ' + m[1])();
if (ONLY) SCREENS = SCREENS.filter((s) => ONLY.includes(s.f));

// ---- browser -----------------------------------------------------------------
let browser;
try { browser = await chromium.launch({ channel: 'chrome', headless: !HEADED, slowMo: SLOW }); }
catch { browser = await chromium.launch({ headless: !HEADED, slowMo: SLOW }); }
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true });

const issues = []; // {sev: fail|warn, screen, state, theme, kind, detail}
const add = (sev, where, kind, detail) => issues.push({ sev, ...where, kind, detail });
let checked = 0, taps = 0;

function watch(page, where) {
  const log = [];
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const t = msg.text(), src = msg.location()?.url || '';
    // The runtime fills {{holes}} after the browser has parsed the raw SVG, so Chrome logs
    // "attribute ... Expected" once per page. Harmless; the final DOM is checked in AUDIT instead.
    if (/attribute [\w:-]+: Expected/.test(t)) return;
    if (/favicon\.ico/.test(src)) return;
    log.push(['fail', 'console error', t + (src ? ' (' + src.replace(BASE, '') + ')' : '')]);
  });
  page.on('pageerror', (e) => log.push(['fail', 'script error', e.message]));
  page.on('response', (r) => {
    if (r.status() >= 400) log.push([r.url().startsWith(BASE) ? 'fail' : 'warn', 'HTTP ' + r.status(), r.url()]);
  });
  page.on('requestfailed', (r) => log.push(['warn', 'request failed', r.url() + ' ' + (r.failure()?.errorText || '')]));
  return () => { log.forEach(([s, k, d]) => add(s, where, k, d)); log.length = 0; };
}

// Checks run inside the page (and any same-origin child frames).
const AUDIT = () => {
  const out = [];
  const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; };
  const label = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || el.getAttribute('alt') || el.value || '').trim();
  const desc = (el) => { const t = label(el).replace(/\s+/g, ' ').slice(0, 40); return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (t ? ` "${t}"` : ''); };
  const se = document.scrollingElement;
  if (se.scrollWidth > innerWidth + 1) out.push(['fail', 'horizontal overflow', `page is ${se.scrollWidth}px wide in a ${innerWidth}px screen`]);
  const txt = document.body.innerText;
  const hole = txt.match(/\{\{[^}]*\}\}/);
  if (hole) out.push(['fail', 'unrendered template', hole[0]]);
  if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(txt)) out.push(['fail', 'bad value on screen', (txt.match(/.{0,30}(undefined|NaN|\[object Object\]).{0,30}/) || [''])[0]]);
  document.querySelectorAll('body *').forEach((el) => {
    if (!vis(el)) return;
    const r = el.getBoundingClientRect();
    if (r.right > innerWidth + 2 && getComputedStyle(el).position !== 'fixed' && !el.closest('[style*="overflow"],.scroll,[data-scroll]'))
      if (el.children.length === 0 && el.textContent.trim()) out.push(['warn', 'off-screen content', `${desc(el)} ends at x=${Math.round(r.right)}`]);
    const cs = getComputedStyle(el);
    const hidden = cs.position === 'absolute' && r.width <= 1 && r.height <= 1; // visually-hidden screen-reader text
    if (!hidden && el.children.length === 0 && el.textContent.trim() && cs.overflow !== 'visible' && cs.textOverflow !== 'ellipsis' && !cs.webkitLineClamp?.match(/\d/)
        && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2)) out.push(['warn', 'clipped text', desc(el)]);
  });
  document.querySelectorAll('button,a[href],[role=button],input:not([type=hidden]),select,textarea,[onclick]').forEach((el) => {
    if (!vis(el)) return;
    const r = el.getBoundingClientRect();
    const sz = `${Math.round(r.width)}×${Math.round(r.height)}`;
    if (r.width < 24 || r.height < 24) out.push(['fail', 'tap target < 24px', `${desc(el)} ${sz}`]);
    else if (r.width < 44 || r.height < 44) { if (!['INPUT', 'TEXTAREA'].includes(el.tagName) || el.type === 'checkbox' || el.type === 'radio') out.push(['warn', 'tap target < 44px', `${desc(el)} ${sz}`]); }
    if (!label(el) && !el.labels?.length && !el.getAttribute('aria-labelledby')) out.push(['fail', 'control has no name', desc(el) + ' ' + el.outerHTML.slice(0, 80)]);
  });
  document.querySelectorAll('svg, svg *').forEach((el) => {
    for (const a of el.attributes) if (/NaN|undefined|\{\{/.test(a.value)) { out.push(['fail', 'broken graphic', `<${el.tagName}> ${a.name}="${a.value.slice(0, 40)}"`]); return; }
  });
  document.querySelectorAll('img').forEach((el) => { if (vis(el) && !el.hasAttribute('alt')) out.push(['warn', 'image without alt', el.src.split('/').pop()]); });
  return out;
};

async function audit(page, where) {
  for (const fr of page.frames()) {
    try { (await fr.evaluate(AUDIT)).forEach(([s, k, d]) => add(s, where, k, (fr === page.mainFrame() ? '' : '[embedded] ') + d)); } catch {}
  }
}

const url = (f, state, theme) => {
  const q = new URLSearchParams();
  if (state !== 'default') q.set('state', state);
  if (theme === 'dark') q.set('theme', 'dark');
  return `${BASE}/${f}.dc.html${q.size ? '?' + q : ''}`;
};
const settle = (page) => page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {}).then(() => page.waitForTimeout(250));

// ---- 1. every screen × state × theme ----------------------------------------
const themes = args['no-dark'] ? ['light'] : ['light', 'dark'];
const page = await ctx.newPage();
for (const s of SCREENS) {
  for (const [state, group, title] of s.states) {
    for (const theme of themes) {
      const where = { screen: s.f, state, theme };
      const flush = watch(page, where);
      await page.goto(url(s.f, state, theme), { waitUntil: 'load' });
      await settle(page);
      await audit(page, where);
      const shot = `shots/${s.f}--${state}--${theme}.png`;
      await page.screenshot({ path: path.join(OUT, shot) });
      flush(); page.removeAllListeners('console'); page.removeAllListeners('pageerror'); page.removeAllListeners('response'); page.removeAllListeners('requestfailed');
      checked++;
      process.stdout.write(`\r${checked} states checked`);
    }
  }
}
await page.close();
console.log();

// ---- 2. tap every visible control on each main screen -------------------------
if (!args['no-taps']) {
  const tapLog = [];
  for (const s of SCREENS) {
    const p = await ctx.newPage();
    await p.goto(url(s.f, 'default', 'light')); await settle(p);
    const n = await p.locator('button:visible, a[href]:visible, [role=button]:visible').count();
    for (let i = 0; i < n; i++) {
      await p.goto(url(s.f, 'default', 'light')); await settle(p);
      const el = p.locator('button:visible, a[href]:visible, [role=button]:visible').nth(i);
      const name = ((await el.getAttribute('aria-label').catch(() => null)) || (await el.innerText().catch(() => '')) || '').trim().replace(/\s+/g, ' ').slice(0, 40) || `control #${i + 1}`;
      const where = { screen: s.f, state: 'default', theme: 'light', tap: name };
      const flush = watch(p, where);
      const before = await p.evaluate(() => { let h = 0; const t = location.href + document.body.innerHTML + [...document.querySelectorAll('input,textarea')].map((e) => e.value + e.checked).join(); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h; });
      try { await el.click({ timeout: 2500 }); } catch (e) { add('warn', where, 'tap failed', e.message.split('\n')[0]); flush(); p.removeAllListeners(); continue; }
      await settle(p);
      const after = await p.evaluate(() => { let h = 0; const t = location.href + document.body.innerHTML + [...document.querySelectorAll('input,textarea')].map((e) => e.value + e.checked).join(); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h; }).catch(() => 'navigated');
      const landed = p.url().replace(BASE, '');
      if (before === after) add('warn', where, 'tap does nothing', `"${name}" changed nothing on screen`);
      else await audit(p, where);
      tapLog.push(`${s.f} · "${name}" → ${before === after ? '(no change)' : landed}`);
      flush(); p.removeAllListeners();
      taps++;
      process.stdout.write(`\r${taps} taps tested`);
    }
    await p.close();
  }
  fs.writeFileSync(path.join(OUT, 'taps.txt'), tapLog.join('\n') + '\n');
  console.log();
}
await browser.close();

// ---- report -------------------------------------------------------------------
// Collapse duplicates (same kind + detail on the same screen across states/themes).
const groups = new Map();
for (const i of issues) {
  const k = [i.sev, i.screen, i.kind, i.detail].join('|');
  if (!groups.has(k)) groups.set(k, { ...i, where: [] });
  groups.get(k).where.push(i.tap ? `tap "${i.tap}"` : `${i.state}/${i.theme}`);
}
const rows = [...groups.values()].sort((a, b) => (a.sev > b.sev ? 1 : -1) || a.screen.localeCompare(b.screen));
const fails = rows.filter((r) => r.sev === 'fail'), warns = rows.filter((r) => r.sev === 'warn');
const esc = (t) => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (list) => list.length ? '| Screen | Problem | Detail | Where |\n|---|---|---|---|\n' + list.map((r) => `| ${r.screen} | ${r.kind} | ${esc(r.detail)} | ${esc(r.where.slice(0, 4).join(', '))}${r.where.length > 4 ? ` +${r.where.length - 4}` : ''} |`).join('\n') : '_None._';
const md = `# Runloop QA sweep · ${stamp}

Base: ${BASE} · ${SCREENS.length} screens · ${checked} state loads · ${taps} taps
**Verdict: ${fails.length ? `FIX FIRST (${fails.length} failures)` : 'PASS'}** · ${warns.length} warnings

## Failures
${table(fails)}

## Warnings
${table(warns)}

Screenshots: \`shots/\` · tap log: \`taps.txt\`
`;
fs.writeFileSync(path.join(OUT, 'report.md'), md);
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ base: BASE, checked, taps, issues: rows }, null, 2));
fs.rmSync(path.resolve('runs/latest'), { force: true });
fs.symlinkSync(stamp, path.resolve('runs/latest'));
console.log(`${fails.length} failures, ${warns.length} warnings → ${path.join(OUT, 'report.md')}`);
process.exit(fails.length ? 1 : 0);
