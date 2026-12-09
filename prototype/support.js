// Minimal local runtime for Runloop .dc.html screens.
// Supports: <x-dc>, <helmet>, {{dotted.holes}}, <sc-if>, <sc-for>, onClick="{{fn}}",
// class Component extends DCLogic { renderVals() }, setState, data-props defaults,
// ?theme=dark in the URL, and <dc-import name="X" theme="..."> (rendered as an iframe).
(function () {
  // Material 3 layer: colour roles built from the Runloop palette, state layers, and every M3 component the screens use
  // (buttons, icon buttons, FAB, chips, segmented buttons, tabs, cards, lists, text fields, switch, navigation bar,
  // top app bar, progress, snackbar, bottom sheet, dialog), plus shared skeletons, spinners, banners and empty states.
  const SHARED = `x-dc{display:none}
/* ===== Material 3 colour roles, built from the Runloop palette =====
   Lime (#C6F21C) fails 3:1 as a line or text on light surfaces, so it is only ever a FILL (primary, FAB, switch track).
   Where M3 would draw primary as text, an icon or a thin line, Runloop uses on-surface instead. */
.rl{--md-primary:#C6F21C;--md-on-primary:#1D1D1D;--md-primary-container:#E6F7A6;--md-on-primary-container:#1D1D1D;
--md-secondary-container:#E2E6D6;--md-on-secondary-container:#1D1D1D;
--md-surface:#F3F4EF;--md-surface-lowest:#FFFFFF;--md-card:#FFFFFF;--md-surface-low:#EEF0E9;--md-surface-container:#E8EAE3;--md-surface-high:#E2E4DC;--md-surface-highest:#DCDED6;
--md-on-surface:#1D1D1D;--md-on-surface-variant:#4A4A4A;--md-outline:#75786E;--md-outline-variant:#D2D2CC;
--md-inverse-surface:#2F312B;--md-inverse-on-surface:#F1F2EC;--md-inverse-primary:#C6F21C;
--md-error:#B3261E;--md-on-error:#FFFFFF;--md-error-container:#F9DEDC;--md-on-error-container:#410E0B;
--md-scrim:rgba(0,0,0,.42);
--md-elev-1:0 1px 2px rgba(0,0,0,.18),0 1px 3px 1px rgba(0,0,0,.08);--md-elev-2:0 1px 2px rgba(0,0,0,.18),0 2px 6px 2px rgba(0,0,0,.08);--md-elev-3:0 4px 8px 3px rgba(0,0,0,.08),0 1px 3px rgba(0,0,0,.18)}
.rl.dark{--md-primary-container:#3D4A10;--md-on-primary-container:#E6F7A6;--md-secondary-container:#3A3F2E;--md-on-secondary-container:#E8ECD8;
--md-surface:#1D1D1D;--md-surface-lowest:#181818;--md-card:#282828;--md-surface-low:#232323;--md-surface-container:#282828;--md-surface-high:#333333;--md-surface-highest:#3D3D3D;
--md-on-surface:#F2F2F2;--md-on-surface-variant:#C4C4C4;--md-outline:#8E9186;--md-outline-variant:#444444;
--md-inverse-surface:#E6E7E0;--md-inverse-on-surface:#2F312B;--md-inverse-primary:#4C6700;
--md-error:#FFB4AB;--md-on-error:#690005;--md-error-container:#93000A;--md-on-error-container:#FFDAD6;--md-scrim:rgba(0,0,0,.6)}
/* ===== State layers (hover 8%, focus/pressed 10%) and focus ring ===== */
.md-btn,.md-icon-btn,.md-fab,.md-chip,.md-seg button,.md-nav a,.md-list-item,.pill,.row-btn,.toast button{position:relative;isolation:isolate;-webkit-tap-highlight-color:transparent}
.md-btn::after,.md-icon-btn::after,.md-fab::after,.md-chip::after,.md-seg button::after,.md-nav .ind::after,.md-list-item::after,.pill::after,.row-btn::after,.toast button::after{content:'';position:absolute;inset:0;border-radius:inherit;background:currentColor;opacity:0;transition:opacity .15s;pointer-events:none;z-index:-1}
@media (hover:hover){.md-btn:hover::after,.md-icon-btn:hover::after,.md-fab:hover::after,.md-chip:hover::after,.md-seg button:hover::after,.md-nav a:hover .ind::after,.md-list-item:hover::after,.pill:hover::after,.row-btn:hover::after,.toast button:hover::after{opacity:.08}}
.md-btn:active::after,.md-icon-btn:active::after,.md-fab:active::after,.md-chip:active::after,.md-seg button:active::after,.md-nav a:active .ind::after,.md-list-item:active::after,.pill:active::after,.row-btn:active::after,.toast button:active::after{opacity:.1}
.rl :focus-visible{outline:3px solid var(--md-on-surface);outline-offset:2px}
/* ===== Buttons: filled / tonal / outlined / text / elevated. 48px tall (outdoor touch), .lg = 56px main action ===== */
.md-btn,.pill{flex-shrink:0;height:48px;min-width:48px;padding:0 24px;border-radius:24px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:600 15px/20px Barlow,system-ui,sans-serif;letter-spacing:.01em;border:0;box-sizing:border-box;text-decoration:none;cursor:pointer;white-space:nowrap}
.md-btn.lg,.pill.lg{height:56px;padding:0 28px;border-radius:28px;font-size:16px}
.md-btn.sm{height:40px;padding:0 16px;border-radius:20px;font-size:14px}
.md-btn svg,.pill svg{flex:none}
.md-btn.filled,.pill.lime{background:var(--md-primary);color:var(--md-on-primary)}
.md-btn.tonal{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}
.md-btn.outlined,.pill.line{background:transparent;color:var(--md-on-surface);border:1px solid var(--md-outline)}
.md-btn.text{background:transparent;color:var(--md-on-surface);padding:0 12px;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.md-btn.elevated{background:var(--md-surface-low);color:var(--md-on-surface);box-shadow:var(--md-elev-1)}
.md-btn.inverse,.pill.ink{background:var(--md-on-surface);color:var(--md-surface)}
.md-btn.danger,.pill.danger{background:var(--md-error);color:var(--md-on-error)}
.md-btn.block,.pill.block{width:100%}
.md-btn[disabled],.md-btn[aria-disabled="true"],.pill[disabled],.pill[aria-disabled="true"]{background:color-mix(in srgb,var(--md-on-surface) 12%,transparent);color:color-mix(in srgb,var(--md-on-surface) 38%,transparent);border-color:transparent;box-shadow:none;cursor:not-allowed;opacity:1}
.md-btn[disabled]::after,.md-btn[aria-disabled="true"]::after{display:none}
/* ===== Icon buttons (48 target) ===== */
.md-icon-btn,.ib{width:48px;height:48px;border-radius:24px;border:0;background:transparent;color:var(--md-on-surface-variant);display:inline-flex;align-items:center;justify-content:center;flex:none;position:relative;cursor:pointer;padding:0;box-sizing:border-box}
.md-icon-btn.tonal,.ib{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}
.md-icon-btn.filled{background:var(--md-primary);color:var(--md-on-primary)}
.md-icon-btn.outlined{border:1px solid var(--md-outline);color:var(--md-on-surface)}
.md-icon-btn[aria-pressed="true"]{background:var(--md-secondary-container);color:var(--md-on-secondary-container);border-color:transparent}
.md-icon-btn.surface{background:var(--md-card);color:var(--md-on-surface);box-shadow:var(--md-elev-1)}
.md-icon-btn svg,.ib svg{width:24px;height:24px}
/* ===== FAB (primary = lime fill) ===== */
.md-fab{height:56px;min-width:56px;padding:0 16px;border-radius:16px;border:0;background:var(--md-primary);color:var(--md-on-primary);box-shadow:var(--md-elev-3);display:inline-flex;align-items:center;justify-content:center;gap:12px;font:600 16px Barlow,system-ui,sans-serif;cursor:pointer;box-sizing:border-box;text-decoration:none}
.md-fab.ext{padding:0 20px 0 16px}
.md-fab.surface{background:var(--md-card);color:var(--md-on-surface)}
.md-fab.sm{height:48px;min-width:48px;padding:0;border-radius:12px}
/* ===== Badges ===== */
.md-badge{position:absolute;top:10px;right:10px;width:6px;height:6px;border-radius:3px;background:var(--md-error)}
.md-badge.lg{top:4px;right:2px;width:auto;min-width:16px;height:16px;border-radius:8px;padding:0 4px;box-sizing:border-box;font:600 11px/16px Barlow,sans-serif;color:var(--md-on-error);text-align:center}
/* ===== Chips: assist / filter / input / suggestion. 8px corners; 40px tall for outdoor touch ===== */
.md-chip{height:40px;padding:0 16px;border-radius:8px;border:1px solid var(--md-outline-variant);background:transparent;color:var(--md-on-surface-variant);display:inline-flex;align-items:center;gap:8px;font:600 14px Barlow,system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-sizing:border-box;flex:none}
.md-chip svg{width:18px;height:18px;flex:none}
.md-chip.elevated{background:var(--md-card);border-color:transparent;box-shadow:var(--md-elev-1);color:var(--md-on-surface)}
.md-chip.assist{color:var(--md-on-surface);border-color:var(--md-outline)}
.md-chip.assist svg{color:var(--md-on-surface)}
.md-chip[aria-pressed="true"],.md-chip[aria-checked="true"],.md-chip.on{background:var(--md-secondary-container);color:var(--md-on-secondary-container);border-color:transparent;padding-left:8px}
.md-chip[aria-pressed="true"]::before,.md-chip[aria-checked="true"]::before,.md-chip.on::before{content:'';width:18px;height:18px;flex:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/%3E%3C/svg%3E") center/18px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/%3E%3C/svg%3E") center/18px no-repeat}
.md-chip.nocheck::before{display:none!important}.md-chip.nocheck{padding-left:16px!important}
.md-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -24px;padding:0 24px}
.md-chips::-webkit-scrollbar{display:none}
/* ===== Segmented button ===== */
.md-seg{display:flex;border:1px solid var(--md-outline);border-radius:24px;overflow:hidden;height:48px;box-sizing:border-box;flex:none}
.md-seg button,.md-seg a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 16px;border:0;background:transparent;color:var(--md-on-surface);font:600 14px Barlow,system-ui,sans-serif;cursor:pointer;min-width:48px;white-space:nowrap}
.md-seg > * + *{border-left:1px solid var(--md-outline)!important}
.md-seg [aria-pressed="true"],.md-seg [aria-selected="true"],.md-seg [aria-checked="true"]{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}
.md-seg [aria-pressed="true"]::before,.md-seg [aria-selected="true"]::before,.md-seg [aria-checked="true"]::before{content:'';width:18px;height:18px;flex:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/%3E%3C/svg%3E") center/18px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/%3E%3C/svg%3E") center/18px no-repeat}
/* ===== Primary tabs ===== */
.md-tabs{display:flex;border-bottom:1px solid var(--md-outline-variant)}
.md-tabs [role=tab]{flex:1;height:48px;border:0;background:transparent;color:var(--md-on-surface-variant);font:600 14px Barlow,system-ui,sans-serif;position:relative;cursor:pointer}
.md-tabs [role=tab][aria-selected="true"]{color:var(--md-on-surface)}
.md-tabs [role=tab][aria-selected="true"]::before{content:'';position:absolute;left:50%;bottom:0;width:48px;margin-left:-24px;height:3px;border-radius:3px 3px 0 0;background:var(--md-on-surface)}
/* ===== Cards (12px corners) ===== */
.md-card{flex:none;border-radius:12px;background:var(--md-card);box-shadow:var(--md-elev-1);overflow:hidden;color:var(--md-on-surface)}
.md-card.filled{background:var(--md-surface-highest);box-shadow:none}
.md-card.outlined{background:var(--md-surface);border:1px solid var(--md-outline-variant);box-shadow:none}
.md-card.primary{background:var(--md-primary);color:var(--md-on-primary);box-shadow:none}
/* ===== Lists ===== */
.md-list{flex:none;border-radius:12px;background:var(--md-card);box-shadow:var(--md-elev-1);overflow:hidden}
.md-list-item{display:flex;align-items:center;gap:16px;min-height:56px;padding:12px 16px;box-sizing:border-box;color:var(--md-on-surface);text-decoration:none;background:transparent;border:0;width:100%;text-align:left;font:inherit;cursor:pointer}
.md-list-item .hl{display:block;font-size:16px;font-weight:600;line-height:22px}
.md-list-item .sl{display:block;font-size:14px;line-height:20px;color:var(--md-on-surface-variant)}
.md-list-item .lead{width:40px;height:40px;border-radius:20px;flex:none;display:flex;align-items:center;justify-content:center}
.md-list-item .trail{flex:none;color:var(--md-on-surface-variant)}
/* ===== Text fields (outlined, floating label) ===== */
.md-field{position:relative;display:block}
.md-field input,.md-field textarea{width:100%;height:56px;box-sizing:border-box;border:1px solid var(--md-outline);border-radius:4px;background:transparent;color:var(--md-on-surface);font:500 16px Barlow,system-ui,sans-serif;padding:0 16px;outline:none}
.md-field input:focus,.md-field textarea:focus{border:2px solid var(--md-on-surface);padding:0 15px}
.md-field > span{position:absolute;left:12px;top:-9px;padding:0 4px;font:600 12px/18px Barlow,sans-serif;color:var(--md-on-surface-variant);background:var(--md-surface);pointer-events:none}
.md-field.err input{border:2px solid var(--md-error);padding:0 15px}
.md-field.err > span{color:var(--md-error)}
.md-supporting{margin:4px 16px 0;font-size:12px;line-height:16px;color:var(--md-on-surface-variant)}
/* ===== Radio & checkbox marks ===== */
.md-radio{width:20px;height:20px;border-radius:10px;border:2px solid var(--md-on-surface-variant);box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center}
[aria-checked="true"] > .md-radio{border-color:var(--md-on-surface)}
[aria-checked="true"] > .md-radio::after{content:'';width:10px;height:10px;border-radius:5px;background:var(--md-on-surface)}
/* ===== Switch ===== */
.md-switch{width:52px;height:32px;border-radius:16px;flex:none;position:relative;box-sizing:border-box;border:2px solid var(--md-outline);background:var(--md-surface-highest);cursor:pointer;padding:0;transition:background .2s}
.md-switch::before{content:'';position:absolute;top:6px;left:6px;width:16px;height:16px;border-radius:50%;background:var(--md-outline);transition:all .2s}
.md-switch[aria-checked="true"],[aria-checked="true"] > * > .md-switch,[aria-checked="true"] > .md-switch{background:var(--md-primary);border-color:var(--md-primary)}
.md-switch[aria-checked="true"]::before,[aria-checked="true"] > * > .md-switch::before,[aria-checked="true"] > .md-switch::before{top:2px;left:22px;width:24px;height:24px;background:var(--md-on-primary)}
/* ===== Navigation bar ===== */
.md-nav{position:absolute;left:0;right:0;bottom:0;height:84px;box-sizing:border-box;padding:12px 8px 16px;background:var(--md-surface-container);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));z-index:20}
.md-nav a{display:flex;flex-direction:column;align-items:center;gap:4px;font:600 12px/16px Barlow,system-ui,sans-serif;letter-spacing:.02em;color:var(--md-on-surface-variant);text-decoration:none}
.md-nav .ind{width:64px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center;position:relative;isolation:isolate}
.md-nav .ind svg{width:24px;height:24px}
.md-nav a[aria-current="page"]{color:var(--md-on-surface);font-weight:700}
.md-nav a[aria-current="page"] .ind{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}
/* ===== Top app bar (small / center) ===== */
.md-top{display:flex;align-items:center;gap:4px;height:64px;padding:0 4px;box-sizing:border-box}
.md-top h1,.md-top .ttl{flex:1;min-width:0;margin:0 0 0 4px;font:700 22px/28px 'Barlow Semi Condensed',Barlow,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* ===== Progress ===== */
.md-progress{height:4px;border-radius:2px;background:var(--md-secondary-container);overflow:hidden}
.md-progress > span{display:block;height:100%;border-radius:2px;background:var(--md-on-surface)}
/* ===== Shared states: skeleton, spinner, banner card, empty ===== */
.sk{display:block;background:var(--md-surface-high);border-radius:12px;position:relative;overflow:hidden}
.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:rl-sh 1.4s infinite}
.dark .sk::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)}
@keyframes rl-sh{to{transform:translateX(100%)}}
.spin{display:inline-block;width:20px;height:20px;border-radius:50%;border:3px solid currentColor;border-right-color:transparent;animation:rl-spin .8s linear infinite;vertical-align:middle;flex:none;box-sizing:border-box}
@keyframes rl-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sk::after,.spin{animation:none}}
.bn{display:flex;gap:12px;align-items:flex-start;padding:16px;border-radius:12px;font-size:14px;line-height:20px;background:var(--md-surface-high);color:var(--md-on-surface)}
.bn svg{flex:none;margin-top:0}
.bn b{font-weight:700}
.bn.warn{background:#FFE2B8;color:#1D1D1D}
.bn.err{background:var(--md-error-container);color:var(--md-on-error-container)}
.dark .bn.warn{background:#4A3B1C;color:#FFE9C7}
.bn a,.bn button{font:inherit;font-weight:700;text-decoration:underline;background:none;border:0;padding:12px 0;margin:-12px 0;color:inherit;cursor:pointer}
.empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:32px 24px}
.empty .ic{width:56px;height:56px;border-radius:28px;background:var(--md-secondary-container);display:flex;align-items:center;justify-content:center;color:var(--md-on-secondary-container)}
.empty b{font-size:18px;font-weight:600}
.empty p{margin:0;font-size:14px;line-height:20px;color:var(--md-on-surface-variant);max-width:280px}
.fielderr{display:flex;gap:6px;align-items:center;margin:4px 16px 0;font-size:12px;line-height:16px;font-weight:600;color:var(--md-error)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* ===== Snackbar (was .toast) ===== */
.toast,.md-snackbar{position:absolute;left:16px;right:16px;bottom:100px;z-index:40;display:flex;align-items:center;gap:8px;min-height:48px;padding:6px 8px 6px 16px;border-radius:4px;background:var(--md-inverse-surface);color:var(--md-inverse-on-surface);font-size:14px;line-height:20px;box-shadow:var(--md-elev-3);box-sizing:border-box}
.toast button,.md-snackbar button{flex:none;height:48px;padding:0 12px;border-radius:24px;border:0;background:transparent;color:var(--md-inverse-primary);font:700 14px Barlow,system-ui,sans-serif;cursor:pointer}
/* ===== Bottom sheet & dialog ===== */
.scrim{position:absolute;inset:0;z-index:50;background:var(--md-scrim)}
.sheet{position:absolute;left:0;right:0;bottom:0;z-index:51;background:var(--md-surface-low);border-radius:28px 28px 0 0;padding:8px 24px 32px;display:flex;flex-direction:column;gap:4px;box-shadow:var(--md-elev-1)}
.sheet .grab{align-self:center;width:32px;height:4px;border-radius:2px;background:var(--md-on-surface-variant);opacity:.4;margin:14px 0 18px}
.dlg{position:absolute;left:24px;right:24px;top:50%;transform:translateY(-50%);z-index:51;background:var(--md-surface-high);border-radius:28px;padding:24px;display:flex;flex-direction:column;gap:16px;box-shadow:var(--md-elev-3)}
.dlg h2,.dlg .ttl{margin:0;font:700 24px/32px 'Barlow Semi Condensed',Barlow,sans-serif}
.dlg .acts{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}
.row-btn{display:flex;align-items:center;gap:16px;min-height:56px;padding:0 16px;margin:0 -16px;border:0;border-radius:0;background:transparent;font-size:16px;font-weight:600;text-align:left;width:calc(100% + 32px);color:var(--md-on-surface);cursor:pointer}`;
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
