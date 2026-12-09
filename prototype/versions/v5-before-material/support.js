// Minimal local runtime for Runloop .dc.html screens.
// Supports: <x-dc>, <helmet>, {{dotted.holes}}, <sc-if>, <sc-for>, onClick="{{fn}}",
// class Component extends DCLogic { renderVals() }, setState, data-props defaults,
// ?theme=dark in the URL, and <dc-import name="X" theme="..."> (rendered as an iframe).
(function () {
  // Shared state components: skeletons, banners, toasts, spinners, sheets, dialogs. Colours come from each screen's .rl tokens.
  const SHARED = `x-dc{display:none}
.sk{display:block;background:var(--sf2);border-radius:12px;position:relative;overflow:hidden}
.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:rl-sh 1.4s infinite}
.dark .sk::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)}
@keyframes rl-sh{to{transform:translateX(100%)}}
.spin{display:inline-block;width:18px;height:18px;border-radius:50%;border:2.5px solid currentColor;border-right-color:transparent;animation:rl-spin .8s linear infinite;vertical-align:middle;flex:none;box-sizing:border-box}
@keyframes rl-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sk::after,.spin{animation:none}}
.bn{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;font-size:14px;line-height:1.45;background:var(--sf2);color:var(--ink)}
.bn svg{flex:none;margin-top:1px}
.bn b{font-weight:700}
.bn.warn{background:#FFE2B8;color:#1D1D1D}
.bn.err{background:#FAD4CC;color:#1D1D1D}
.dark .bn.warn{background:#4A3B1C;color:#FFE9C7}
.dark .bn.err{background:#4D2620;color:#FFDCD4}
.bn a,.bn button{font:inherit;font-weight:700;text-decoration:underline;background:none;border:0;padding:0;color:inherit;cursor:pointer}
.toast{position:absolute;left:16px;right:16px;bottom:100px;z-index:40;display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-radius:16px;background:var(--ink);color:var(--bg);font-size:15px;line-height:1.35;box-shadow:0 10px 30px rgba(0,0,0,.22)}
.toast button{flex:none;height:40px;padding:0 14px;border-radius:20px;border:0;background:var(--acc);color:var(--on);font-weight:600;font-size:14px}
.scrim{position:absolute;inset:0;z-index:50;background:rgba(0,0,0,.42)}
.sheet{position:absolute;left:0;right:0;bottom:0;z-index:51;background:var(--sf);border-radius:24px 24px 0 0;padding:10px 20px 30px;display:flex;flex-direction:column;gap:6px}
.sheet .grab{align-self:center;width:40px;height:4px;border-radius:2px;background:var(--line);margin-bottom:8px}
.dlg{position:absolute;left:24px;right:24px;top:50%;transform:translateY(-50%);z-index:51;background:var(--sf);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:12px}
.row-btn{display:flex;align-items:center;gap:14px;min-height:56px;padding:0 4px;border:0;background:transparent;font-size:16px;font-weight:600;text-align:left;width:100%;color:var(--ink)}
.pill{height:48px;padding:0 20px;border-radius:24px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:600;box-sizing:border-box}
.pill.lime{background:var(--acc);color:var(--on);border:0}
.pill.line{background:transparent;color:var(--ink);border:1px solid var(--line)}
.pill.ink{background:var(--ink);color:var(--bg);border:0}
.pill.danger{background:#B3261E;color:#fff;border:0}
.pill[disabled],.pill[aria-disabled="true"]{opacity:.45;cursor:not-allowed}
.empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:28px 20px}
.empty .ic{width:56px;height:56px;border-radius:28px;background:var(--sf2);display:flex;align-items:center;justify-content:center;color:var(--ink)}
.empty b{font-size:18px;font-weight:600}
.empty p{margin:0;font-size:14px;line-height:1.45;color:var(--mute);max-width:280px}
.fielderr{display:flex;gap:6px;align-items:center;margin-top:8px;font-size:14px;font-weight:600;color:#B3261E}
.dark .fielderr{color:#FF9A8A}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`;
  document.documentElement.appendChild(Object.assign(document.createElement('style'), { textContent: SHARED }));
  // Tell the prototype frame which screen and state are showing.
  try { const q = new URLSearchParams(location.search); parent !== window && parent.postMessage({ rlScreen: location.pathname.split('/').pop(), rlState: q.get('state') || 'default' }, '*'); } catch (e) {}

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) { this.state = Object.assign({}, this.state, typeof patch === 'function' ? patch(this.state) : patch); this.__rerender && this.__rerender(); }
  }
  window.DCLogic = DCLogic;

  const HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  const ONLY = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;

  function lookup(path, scope) {
    const parts = path.split('.');
    let v = scope;
    for (const p of parts) { if (v == null) return undefined; v = v[p]; }
    return v;
  }
  function str(v) { return v == null ? '' : String(v); }
  function sub(text, scope) { return text.replace(HOLE, (_, p) => str(lookup(p, scope))); }
  function evalAttr(text, scope) {
    if (text == null) return undefined;
    const m = text.match(ONLY);
    return m ? lookup(m[1], scope) : sub(text, scope);
  }

  function render(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(sub(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-if') {
      if (evalAttr(node.getAttribute('value'), scope)) node.childNodes.forEach((c) => render(c, scope, out));
      return;
    }
    if (tag === 'sc-for') {
      const list = evalAttr(node.getAttribute('list'), scope) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => {
        const s = Object.create(scope); s[as] = item; s.index = i;
        node.childNodes.forEach((c) => render(c, s, out));
      });
      return;
    }
    if (tag === 'dc-import') {
      const f = document.createElement('iframe');
      const q = new URLSearchParams();
      for (const a of node.attributes) if (!/^(name|hint-)/.test(a.name)) q.set(a.name, sub(a.value, scope));
      f.src = node.getAttribute('name') + '.dc.html?' + q.toString();
      f.style.cssText = 'width:100%;height:100%;border:0;display:block';
      out.appendChild(f);
      return;
    }
    const el = node.namespaceURI === 'http://www.w3.org/2000/svg'
      ? document.createElementNS(node.namespaceURI, tag)
      : document.createElement(tag);
    for (const a of node.attributes) {
      if (a.name.startsWith('hint-')) continue;
      if (a.name.startsWith('on')) {
        const fn = evalAttr(a.value, scope);
        const type = a.name.slice(2).toLowerCase();
        if (typeof fn === 'function') el.addEventListener(type, (e) => { if (type === 'click' || type === 'submit') e.preventDefault(); fn(e); });
        continue;
      }
      const v = evalAttr(a.value, scope);
      if (v === false && !a.name.startsWith('aria-')) continue;
      el.setAttribute(a.name, str(v));
    }
    if (tag === 'a' && keep && el.getAttribute('href') && /\.dc\.html$/.test(el.getAttribute('href'))) {
      el.setAttribute('href', el.getAttribute('href') + keep);
    }
    node.childNodes.forEach((c) => render(c, scope, el));
    out.appendChild(el);
  }

  let keep = '';

  function boot() {
    const xdc = document.querySelector('x-dc');
    if (!xdc) return;
    const helmet = xdc.querySelector('helmet');
    if (helmet) { Array.from(helmet.childNodes).forEach((n) => document.head.appendChild(n)); helmet.remove(); }

    const tpl = document.createElement('template');
    tpl.innerHTML = xdc.innerHTML;
    xdc.innerHTML = ''; // the template now lives in tpl; leaving it in the page would duplicate ids

    const params = new URLSearchParams(location.search);
    const scriptEl = document.querySelector('script[type="text/x-dc"]');
    const props = {};
    let Comp = DCLogic;
    if (scriptEl) {
      try {
        const spec = JSON.parse(scriptEl.getAttribute('data-props') || '{}');
        for (const k in spec) if (!k.startsWith('$') && spec[k] && 'default' in spec[k]) props[k] = spec[k].default;
      } catch (e) { console.error(e); }
      Comp = new Function('DCLogic', scriptEl.textContent + '\n;return Component;')(DCLogic);
    }
    params.forEach((v, k) => { props[k] = v; });
    if (params.get('theme')) keep = '?theme=' + encodeURIComponent(params.get('theme'));

    const comp = new Comp(props);
    const mount = document.createElement('div');
    mount.setAttribute('data-dc-root', '');
    xdc.after(mount);

    const draw = () => {
      const scrolls = Array.from(mount.querySelectorAll('*')).filter((e) => e.scrollTop || e.scrollLeft).map((e) => [pathOf(e), e.scrollTop, e.scrollLeft]);
      const vals = typeof comp.renderVals === 'function' ? comp.renderVals() || {} : {};
      const frag = document.createDocumentFragment();
      tpl.content.childNodes.forEach((c) => render(c, vals, frag));
      mount.replaceChildren(frag);
      scrolls.forEach(([p, t, l]) => { const e = byPath(p); if (e) { e.scrollTop = t; e.scrollLeft = l; } });
    };
    const pathOf = (e) => { const p = []; while (e && e !== mount) { p.unshift(Array.prototype.indexOf.call(e.parentNode.children, e)); e = e.parentNode; } return p; };
    const byPath = (p) => p.reduce((e, i) => e && e.children[i], mount);
    comp.__rerender = draw;
    draw();
    const focus = mount.querySelector('[data-scrollto="true"]');
    if (focus) focus.scrollIntoView({ block: 'center' });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

// <rl-map view="x y w h" route="d" start="x y" end="x y" mini label="..."> : one shared base map for every screen.
// World units match the Runners map at 1:1 (390 x 844 screen). Roads use non-scaling strokes so they keep their
// on-screen width at every zoom; labels are scaled back to a constant on-screen size.
(function () {
  const VARS = `.rl{--m-land:#EEECE7;--m-urban:#E7E4DE;--m-street:#FFFFFF;--m-art:#FFFFFF;--m-case:#D3CFC6;--m-hwy:#FADF8E;--m-hwycase:#D9B65A;--m-water:#A6D0EF;--m-wlabel:#3D6E98;--m-park:#C7E4BE;--m-plabel:#3B7340;--m-label:#5A5E64;--m-halo:#FFFFFF;--m-air:#DEDBD4;--m-route:#1F5FE0;--m-routecase:#FFFFFF}
.rl.dark{--m-land:#202226;--m-urban:#25282C;--m-street:#2F3338;--m-art:#3A3F46;--m-case:#17181B;--m-hwy:#6B5A2F;--m-hwycase:#3C331E;--m-water:#1A2C42;--m-wlabel:#86ABD2;--m-park:#1D3125;--m-plabel:#7DB583;--m-label:#AFB3B9;--m-halo:#1D1D1D;--m-air:#2B2E33;--m-route:#7FA2FF;--m-routecase:#1D1D1D}
rl-map{display:block;position:relative;overflow:hidden;background:var(--m-land)}
rl-map svg{display:block;width:100%;height:100%}`;
  document.documentElement.appendChild(Object.assign(document.createElement('style'), { textContent: VARS }));

  let streets = '';
  function buildStreets() {
    if (streets) return streets;
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const S = 23, X0 = -80, Y0 = 110, NX = 26, NY = 30, pts = [];
    for (let j = 0; j < NY; j++) { pts[j] = []; for (let i = 0; i < NX; i++) pts[j][i] = [X0 + i * S + (rnd() - 0.5) * 9, Y0 + j * S + (rnd() - 0.5) * 9]; }
    const inside = (p) => ((p[0] - 205) / 250) ** 2 + ((p[1] - 440) / 330) ** 2 < 1;
    const seg = [];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = pts[j][i];
      if (i < NX - 1 && inside(a) && inside(pts[j][i + 1]) && rnd() > 0.2) seg.push('M' + a.map(Math.round).join(' ') + 'L' + pts[j][i + 1].map(Math.round).join(' '));
      if (j < NY - 1 && inside(a) && inside(pts[j + 1][i]) && rnd() > 0.2) seg.push('M' + a.map(Math.round).join(' ') + 'L' + pts[j + 1][i].map(Math.round).join(' '));
    }
    return (streets = seg.join(''));
  }

  const RING = 'M32 430a168 236 0 1 0 336 0a168 236 0 1 0-336 0';
  const ART = [
    'M200 194L215 300L205 400L195 470L205 540L205 666L200 760L250 880',
    'M329 278L420 296L540 300',
    'M-60 440L32 430L120 460L195 470L300 470L368 520L480 565L600 600',
    'M-40 260L55 290L160 330L205 400',
    'M200 194L216 120L212 40L230 -40',
    'M205 540L120 560L40 600'
  ];
  const PLACES = [
    ['Maharajgunj', 214, 222], ['Lazimpat', 236, 300], ['Thamel', 128, 350], ['Kalimati', 52, 492], ['Tripureshwor', 122, 522],
    ['Baneshwor', 290, 456], ['Chabahil', 338, 262], ['Boudha', 386, 334], ['Kupondole', 216, 578], ['Patan', 186, 636], ['Balaju', 40, 280], ['Budhanilkantha', 226, 70]
  ];

  function world(k, mini) {
    const t = (x, y, s, fill, extra) => `<text x="${x}" y="${y}" style="font:600 ${12 * k}px Barlow,system-ui,sans-serif;fill:${fill};paint-order:stroke;stroke:var(--m-halo);stroke-width:${3 * k}px;stroke-linejoin:round;${extra || ''}">${s}</text>`;
    const NS = 'vector-effect="non-scaling-stroke"';
    let g = '';
    g += '<rect x="-400" y="-400" width="1300" height="1700" style="fill:var(--m-land)"/>';
    g += '<ellipse cx="205" cy="440" rx="250" ry="330" style="fill:var(--m-urban)"/>';
    g += '<path d="M-400 -400H900V60C780 90 640 30 520 70C420 105 300 40 230 85C150 125 60 60 -20 100C-120 140 -260 80 -400 110Z" style="fill:var(--m-park)"/>';
    g += '<path d="M300 760C360 720 480 730 600 760V1300H260Z" style="fill:var(--m-park)"/>';
    g += '<rect x="176" y="414" width="30" height="60" rx="3" style="fill:var(--m-park)"/>';
    g += '<rect x="214" y="334" width="34" height="30" rx="3" style="fill:var(--m-park)"/>';
    g += '<rect x="168" y="654" width="26" height="20" rx="3" style="fill:var(--m-park)"/>';
    g += '<path d="M318 370L392 352L404 398L330 416Z" style="fill:var(--m-air)"/>';
    g += `<path d="M326 392L398 374" style="fill:none;stroke:var(--m-street);stroke-width:4px" ${NS}/>`;
    g += '<path d="M520 320C440 350 390 420 345 470C312 508 272 534 222 540C172 546 134 552 112 576C90 602 80 662 60 760L36 920" style="fill:none;stroke:var(--m-water);stroke-width:12;stroke-linecap:round"/>';
    g += '<path d="M86 100C100 200 88 300 104 400C112 470 112 520 112 572" style="fill:none;stroke:var(--m-water);stroke-width:7;stroke-linecap:round"/>';
    g += `<path d="${buildStreets()}" style="fill:none;stroke:var(--m-street);stroke-width:${mini ? 1 : 2.4}px;stroke-linecap:round" ${NS}/>`;
    const art = ART.join('');
    g += `<path d="${art}" style="fill:none;stroke:var(--m-case);stroke-width:${mini ? 3 : 7.5}px;stroke-linecap:round;stroke-linejoin:round" ${NS}/>`;
    g += `<path d="${art}" style="fill:none;stroke:var(--m-art);stroke-width:${mini ? 2 : 5.5}px;stroke-linecap:round;stroke-linejoin:round" ${NS}/>`;
    g += `<path id="rl-ring" d="${RING}" style="fill:none;stroke:var(--m-hwycase);stroke-width:${mini ? 3.5 : 9.5}px" ${NS}/>`;
    g += `<path d="${RING}" style="fill:none;stroke:var(--m-hwy);stroke-width:${mini ? 2.5 : 7}px" ${NS}/>`;
    if (!mini) {
      PLACES.forEach(([s, x, y]) => { g += t(x, y, s, 'var(--m-label)'); });
      g += t(178, 410, 'Ratna Park', 'var(--m-plabel)');
      g += t(252, 332, 'Narayanhiti', 'var(--m-plabel)');
      g += t(330, 436, 'Airport', 'var(--m-label)');
      g += t(120, 22, 'Shivapuri National Park', 'var(--m-plabel)');
      g += t(380, 800, 'Phulchoki', 'var(--m-plabel)');
      g += `<text style="font:italic 600 ${12 * k}px Barlow,system-ui,sans-serif;fill:var(--m-wlabel);paint-order:stroke;stroke:var(--m-halo);stroke-width:${3 * k}px" transform="translate(282 522) rotate(-32)">Bagmati</text>`;
      g += `<text style="font:700 ${11 * k}px Barlow,system-ui,sans-serif;letter-spacing:.08em;fill:var(--m-label);paint-order:stroke;stroke:var(--m-halo);stroke-width:${3 * k}px"><textPath href="#rl-ring" startOffset="8%">RING ROAD</textPath></text>`;
    }
    return g;
  }

  class RLMap extends HTMLElement {
    connectedCallback() { this.draw(); }
    draw() {
      const v = (this.getAttribute('view') || '0 0 390 844').split(/[\s,]+/).map(Number);
      const r = this.getBoundingClientRect();
      const sc = r.width && r.height ? Math.max(r.width / v[2], r.height / v[3]) : 1;
      const k = 1 / sc, mini = this.hasAttribute('mini');
      let g = world(k, mini);
      const route = this.getAttribute('route');
      if (route) {
        g += `<path d="${route}" style="fill:none;stroke:var(--m-routecase);stroke-width:${mini ? 5 : 9}px;stroke-linecap:round;stroke-linejoin:round" vector-effect="non-scaling-stroke"/>`;
        g += `<path d="${route}" style="fill:none;stroke:var(--m-route);stroke-width:${mini ? 3 : 5.5}px;stroke-linecap:round;stroke-linejoin:round" vector-effect="non-scaling-stroke"/>`;
      }
      const end = this.getAttribute('end');
      if (end) { const [x, y] = end.split(/\s+/).map(Number); g += `<circle cx="${x}" cy="${y}" r="${7 * k}" style="fill:#1D1D1D;stroke:#fff;stroke-width:${2.5 * k}"/>`; }
      const start = this.getAttribute('start');
      if (start) { const [x, y] = start.split(/\s+/).map(Number); g += `<circle cx="${x}" cy="${y}" r="${(mini ? 4 : 9) * k}" style="fill:#C6F21C;stroke:#1D1D1D;stroke-width:${(mini ? 1.5 : 3) * k}"/>`; }
      const label = this.getAttribute('label');
      this.innerHTML = `<svg viewBox="${v.join(' ')}" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"'}>${g}</svg>`;
    }
  }
  if (!customElements.get('rl-map')) customElements.define('rl-map', RLMap);
})();
