# How agents look at the CuraSaathi prototype

The prototype is one file, `/Users/anisha/CuraSaathi/prototype/index.html`, served at http://127.0.0.1:4321. The design spec is `/Users/anisha/CuraSaathi/docs/DESIGN.md`.

The page shows three phones, each its own app instance:

| Phone | JS handle | User | Mode | Language |
|---|---|---|---|---|
| `#phone-hari` | `apps.hari` | Hari Ba, 72, elderly patient | Simple | Nepali (switchable) |
| `#phone-care` | `window.care` | Sarita, his daughter (caregiver) | Standard | English |
| `#phone-sita` | `apps.sita` | Sita, 38, teacher and patient | Standard | English |

## Take a screenshot of any state

Write a scenario file into your scratch folder: copy index.html and append a script before `</body>` that drives the app. Then screenshot it with headless Chrome:

```bash
S=<your scratch dir>
python3 -I - "$S" <<'EOF'
import sys
S=sys.argv[1]; h=open('/Users/anisha/CuraSaathi/prototype/index.html').read()
err="<script>window.onerror=(m,s,l)=>{document.body.insertAdjacentHTML('afterbegin','<div style=\"background:red;color:#fff;padding:8px\">ERR '+m+' @'+l+'</div>')};</script>"
h=h.replace('<script>\n/* ===', err+'<script>\n/* ===',1)
js="apps.hari.simulate();"   # <-- drive the state you want here
open(f'{S}/shot.html','w').write(h.replace('</body>',f'<script>setTimeout(()=>{{{js}}},900)</script></body>'))
EOF
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1300,900 --virtual-time-budget=8000 --screenshot=$S/shot.png file://$S/shot.html
```

Then open the PNG with the Read tool. A red bar at the top means a script error.

## Useful drivers

- `apps.hari.simulate()`: full-screen reminder for the next due dose (advances the clock if needed)
- `apps.hari.advance(45)`: let 45 minutes pass, so due doses become missed
- `apps.hari.go('more')`, `.go('family')`, `.go('today')`, `.go('history')`, `.go('report')`, `.go('settings')`
- `apps.hari.newWiz(); apps.hari.go('wizard'); apps.hari.wiz.step = 3; apps.hari.render()`: add-medicine wizard step 4
- `apps.hari.setLang('en')`: Hari's phone in English
- `apps.hari.startSetup()`: first-time setup
- `care.control('quick')`: link Sarita to Hari instantly; `care.control('reset')` unlinks
- `care.screen='person'; care.tab='today'; care.render()`: caregiver detail view
- `apps.sita.screen='history'; apps.sita.render()`: Standard tabs are `today`, `meds`, `history`, `report`
- `openReport(apps.sita)`: A4 PDF preview overlay
- To click a real button: `document.querySelector('#phone-hari [data-a=takeGroup]').click()`

Measuring is better than guessing. Use `getComputedStyle` and `getBoundingClientRect` in the scenario script, write the results into `document.title`, and read them with `--dump-dom | grep -o '<title>[^<]*'`.

Don't edit `prototype/index.html` unless your brief says you are the implementer.
