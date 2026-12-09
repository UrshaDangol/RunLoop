// Minimal local runtime for Runloop .dc.html screens.
// Supports: <x-dc>, <helmet>, {{dotted.holes}}, <sc-if>, <sc-for>, onClick="{{fn}}",
// class Component extends DCLogic { renderVals() }, setState, data-props defaults,
// ?theme=dark in the URL, and <dc-import name="X" theme="..."> (rendered as an iframe).
(function () {
  document.documentElement.appendChild(Object.assign(document.createElement('style'), { textContent: 'x-dc{display:none}' }));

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
        if (typeof fn === 'function') el.addEventListener(a.name.slice(2).toLowerCase(), (e) => { e.preventDefault(); fn(e); });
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
