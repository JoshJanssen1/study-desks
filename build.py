#!/usr/bin/env python3
"""Builds the study desks from template.html + exams/<id>/.

Run:  python3 build.py
Writes <id>/index.html, <id>/manifest.webmanifest, icons/<id>-*.png, the picker at index.html, and sw.js.
Commit the generated files; Vercel serves them as a static site (no build step there).
"""
import json, os, hashlib, glob, html
from PIL import Image, ImageDraw

R = os.path.dirname(os.path.abspath(__file__))
EXTERNAL = [  # apps not on the shared engine yet
    {"name": "Network+", "code": "N10-009", "url": "https://networkplusstudyapp2.vercel.app",
     "blurb": "Networking fundamentals: the OSI model, ports, subnetting, routing and troubleshooting.", "band": "#1f6f50"},
    {"name": "Linux+", "code": "Linux", "url": "https://linuxapp-kohl.vercel.app",
     "blurb": "Linux administration: commands, permissions, services, scripting and security.", "band": "#3b3f8f"},
]
ORDER = ["secplus", "cysa"]

def rd(p): return open(os.path.join(R, p), encoding="utf-8").read()
def wr(p, s):
    p = os.path.join(R, p); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(s)
def hexrgb(h): h = h.lstrip("#"); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def icon(ex, size, path, maskable=False):
    bg = hexrgb(ex["band"]); acc = (179, 18, 30) if ex["id"] != "secplus" else (11, 79, 138)
    im = Image.new("RGB", (size, size), bg); d = ImageDraw.Draw(im); s = size
    pad = 0.22 if maskable else 0.14
    x0, x1 = s*pad, s*(1-pad); y0, y1 = s*pad*0.9, s*(1-pad*0.8); cx = s/2
    d.polygon([(x0, y0+s*0.06), (cx, y0), (x1, y0+s*0.06), (x1, y0+(y1-y0)*0.5), (cx, y1), (x0, y0+(y1-y0)*0.5)], fill=(255, 255, 255))
    t = s*0.07; L = s*0.2; cy = y0+(y1-y0)*0.46
    d.rectangle([cx-t/2, cy-L/2, cx+t/2, cy+L/2], fill=acc); d.rectangle([cx-L/2, cy-t/2, cx+L/2, cy+t/2], fill=acc)
    im.save(os.path.join(R, path))

exams = [json.load(open(os.path.join(R, "exams", i, "exam.json"))) for i in ORDER]
tpl = rd("template.html")
core = ["/", "/index.html", "/engine/app.js", "/engine/pwa.js"]
for ex in exams:
    i = ex["id"]
    files = [f"/exams/{i}/{f}" for f in ex["scripts"]]
    ver = hashlib.sha1("".join(rd(f.lstrip("/")) for f in files + ["/engine/app.js", "/engine/pwa.js"]).encode()).hexdigest()[:8]
    cfg = {k: ex[k] for k in ("id", "name", "code", "mockN", "mockMin", "minPerQ", "startAdvice")}
    scripts = f"<script>const EX={json.dumps(cfg, ensure_ascii=False)};</script>\n" + "\n".join(
        f'<script src="{f}?v={ver}"></script>' for f in files + ["/engine/app.js", "/engine/pwa.js"])
    out = (tpl.replace("{{CRAM}}", rd(f"exams/{i}/cram.html").rstrip())
              .replace("{{RESOURCES}}", rd(f"exams/{i}/resources.html").rstrip())
              .replace("{{SCRIPTS}}", scripts)
              .replace("{{NAME}}", ex["name"]).replace("{{CODE}}", ex["code"]).replace("{{ID}}", i)
              .replace("{{DESC}}", html.escape(ex["desc"])).replace("{{BAND}}", ex["band"]).replace("{{BANDDARK}}", ex["bandDark"]))
    assert "{{" not in out, i
    wr(f"{i}/index.html", out)
    wr(f"{i}/manifest.webmanifest", json.dumps({
        "name": f"{ex['name']} Study Desk", "short_name": ex["name"], "description": ex["desc"], "id": f"/{i}/",
        "start_url": f"/{i}/#home", "scope": f"/{i}/", "display": "standalone", "background_color": "#ffffff", "theme_color": ex["band"],
        "icons": [{"src": f"/icons/{i}-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": f"/icons/{i}-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": f"/icons/{i}-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, indent=1))
    for n, sz, m in (("192", 192, False), ("512", 512, False), ("maskable-512", 512, True), ("apple-touch-icon", 180, False), ("favicon-32", 32, False)):
        icon(ex, sz, f"icons/{i}-{n}.png", m); core.append(f"/icons/{i}-{n}.png")
    core += [f"/{i}/", f"/{i}/index.html", f"/{i}/manifest.webmanifest"] + files

# ---------- picker ----------
cards = "".join(f'''<a class="ex" href="/{e["id"]}/" data-id="{e["id"]}" style="--c:{e["band"]}"><span class="code">{e["code"]}</span><h2>{e["name"]}</h2><p>{html.escape(e["blurb"])}</p><p class="st" data-st="{e["id"]}"></p><span class="go">Open the study desk →</span></a>''' for e in exams)
cards += "".join(f'''<a class="ex ext" href="{e["url"]}" target="_blank" rel="noopener" style="--c:{e["band"]}"><span class="code">{e["code"]}</span><h2>{e["name"]}</h2><p>{html.escape(e["blurb"])}</p><p class="st">Separate app for now; moving to this site soon.</p><span class="go">Open ↗</span></a>''' for e in EXTERNAL)
names = json.dumps({e["id"]: e["name"] for e in exams})
picker = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Study desks: CompTIA exam prep</title>
<meta name="description" content="Free CompTIA study desks for Security+, CySA+, Network+ and Linux: study timelines, practice exams, PBQ labs and flashcards, from Ash &amp; Anchor Digital.">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/secplus-favicon-32.png"><meta name="theme-color" content="#14171f">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,600;7..72,700&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#0f1217);--ink:light-dark(#10131a,#e6e9ef);--mute:light-dark(#596070,#9aa2b2);--line:light-dark(#dfe2e8,#29303c);--pan:light-dark(#f3f5f8,#171b24)}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Literata,Georgia,serif}}
header{{background:#14171f;color:#fff;padding:calc(36px + env(safe-area-inset-top)) 0 36px}}.wrap{{max-width:1100px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-left))}}
h1{{font-size:clamp(32px,6vw,48px);line-height:1.05;margin:0 0 10px}}header p{{margin:0;opacity:.8;max-width:60ch}}
#cont{{margin:24px 0 0}}#cont a{{display:inline-block;background:#fff;color:#14171f;text-decoration:none;font-weight:700;border-radius:10px;padding:12px 18px}}
main{{padding:28px 0 40px}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:16px}}
.ex{{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:inherit;border-radius:16px;border:1px solid var(--line);border-top:8px solid var(--c);padding:18px 20px;background:var(--pan)}}
.ex:hover,.ex:focus-visible{{outline:3px solid var(--c);outline-offset:2px}}.ex h2{{margin:0;font-size:28px;line-height:1.1}}.ex p{{margin:0}}.code{{font-size:13px;color:var(--mute)}}
.st{{font-size:14px;color:var(--mute);min-height:1.4em}}.go{{margin-top:auto;padding-top:10px;font-weight:700;color:var(--c)}}@media (prefers-color-scheme:dark){{.go{{color:var(--ink)}}}}
footer{{border-top:1px solid var(--line);padding:20px 0 32px;font-size:14px;color:var(--mute)}}footer a{{color:inherit}}
</style></head><body>
<header><div class="wrap"><h1>Study desks</h1><p>Free CompTIA exam prep: a study timeline built around your exam date, practice exams, performance-based labs and flashcards. Pick your exam.</p><div id="cont"></div></div></header>
<main><div class="wrap"><div class="grid">{cards}</div></div></main>
<footer><div class="wrap">A free study resource built by <a href="https://ashandanchordigital.com" target="_blank" rel="noopener">Ash &amp; Anchor Digital</a>, a veteran-owned web design studio in New Braunfels, Texas. Progress saves in your browser, separately for each exam. Not affiliated with or endorsed by CompTIA.</div></footer>
<script>
{{const N={names};
const days=d=>{{const p=String(d||'').split('-').map(Number);if(p.length!==3||!p[0])return null;const t=new Date();return Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}};
for(const el of document.querySelectorAll('[data-st]')){{const id=el.dataset.st;let s=null;try{{s=JSON.parse(localStorage.getItem(id+'-desk-v1'))}}catch(e){{}}
 if(!s){{el.textContent='Not started';continue}}const n=Object.values(s.qs||{{}}).reduce((a,q)=>a+(q.n||0),0),dl=days(s.examDate);
 el.textContent=n+(n===1?' answer':' answers')+' logged'+(dl!=null&&dl>=0?' · '+(dl?dl+' days to your exam':'exam day'):'')}}
let last=null;try{{last=localStorage.getItem('desk-last')}}catch(e){{}}
if(last&&N[last])document.getElementById('cont').innerHTML='<a href="/'+last+'/">Continue '+N[last]+' →</a>';
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{{}});}}
</script></body></html>
'''
wr("index.html", picker)

# ---------- service worker ----------
ver = hashlib.sha1("".join(rd(p.lstrip("/") or "index.html") if not p.endswith((".png", "/")) else p for p in core).encode()).hexdigest()[:8]
sw = rd("engine/sw.template.js").replace("__VERSION__", ver).replace("__CORE__", json.dumps(sorted(set(core))))
wr("sw.js", sw)
print("built", ", ".join(e["id"] for e in exams), "sw", ver)
