"""Build social-media/index.html: the whole social media lab on one page.

The step pages (case.html, query.html, ...) stay the source: edit them, then run
    python3 build_lab_onepage.py
Each page's content becomes a section of index.html, its styles are merged, and its
inline script runs in its own scope. Links between pages become links to sections.
"""
import re, pathlib

D = pathlib.Path(__file__).parent / "social-media"
V = "20261202l"
# (page, section id, sidebar label, icon, optional)
STEPS = [("case.html", "case", "1 Case", "map", False), ("platform.html", "platform", "2 Platform", "layers", True),
         ("query.html", "query", "3 Query", "search", False), ("collect.html", "collect", "4 Collect", "download", False),
         ("read.html", "read", "5 Read", "table", True), ("label.html", "label", "6 Sample & classify", "tag", False),
         ("visualise.html", "visualise", "7 Visualise", "chart", False), ("report.html", "report", "8 Report", "check", False)]
LINK = {p: "#" + s for p, s, *_ in STEPS}
LINK["index.html"] = "#top"

src = {p: (D / p).read_text() for p, *_ in STEPS}

# ids used on more than one page get a page prefix
ids = {}
for p, s, *_ in STEPS:
    body = src[p]
    for i in set(re.findall(r'\bid="([A-Za-z][\w-]*)"', body)):
        ids.setdefault(i, []).append(s)
dups = {i for i, ps in ids.items() if len(ps) > 1}
assert not ({s for _, s, *_ in STEPS} & set(ids)), "a section id is already used on a page"

def relink(t):
    for p, a in LINK.items():
        t = re.sub(r'href="%s(#[\w-]+)?"' % re.escape(p), lambda m: 'href="%s"' % (m.group(1) or a), t)
    return t

def rename(t, s, in_script):
    for i in dups:
        n = f"{s}-{i}"
        t = re.sub(r'\bid="%s"' % i, f'id="{n}"', t)
        t = re.sub(r'\bfor="%s"' % i, f'for="{n}"', t)
        if in_script:
            t = re.sub(r'#%s\b(?![\w-])' % i, f'#{n}', t)
            t = re.sub(r'getElementById\((["\'])%s\1\)' % i, f'getElementById("{n}")', t)
    return t

styles, scripts_src, sections, outside, js = [], [], [], [], []
for p, s, label, icon, optional in STEPS:
    h = src[p]
    styles += [m for m in re.findall(r"<style[^>]*>.*?</style>", h.split("<body>", 1)[0], re.S)]
    for x in re.findall(r'<script src="([^"]+)"', h):
        x = re.sub(r"\?v=\w+", "", x)
        if x not in scripts_src: scripts_src.append(x)
    main = re.search(r'<main class="wrap">(.*)</main>', h, re.S).group(1)
    main = re.sub(r'\s*<nav class="next"[^>]*></nav>', "", main)
    h1 = re.search(r"<h1>(.*?)</h1>", main, re.S)
    title = re.sub(r'<span class="n">\d</span>\s*·\s*', "", h1.group(1)).strip()
    main = main.replace(h1.group(0), "", 1)
    main = rename(relink(main), s, False)
    num = re.match(r"(\d)", label).group(1)
    later = ' <span class="later-badge">For later</span>' if optional else ""
    head = f'<h2 class="pg-h"><span class="n">{num}</span> {title}{later}</h2>'
    if optional:
        sections.append(f'<section class="pg later" id="{s}"><details><summary>{head}</summary>{main}</details></section>')
    else:
        sections.append(f'<section class="pg" id="{s}">{head}{main}</section>')
    after = h.split("</main>", 1)[1]
    outside += [m for m in re.findall(r"<div id=\"[^\"]+\"></div>", after)]
    code = "\n".join(re.findall(r"<script>(.*?)</script>", after, re.S))
    code = rename(relink(code), s, True)
    js.append(f"/* ---------- {p} ---------- */\n(() => {{\n{code}\n}})();")

css = "\n".join(styles)
css += """
<style>
html { scroll-behavior: smooth; }
section.pg { scroll-margin-top: 12px; margin: 48px 0 0; padding-top: 28px; border-top: 2px solid var(--rule); }
section.pg > .pg-h, section.pg summary .pg-h { font-size: clamp(1.6rem, 1.2rem + 1.4vw, 2.2rem); margin: 0 0 14px; }
section.pg .pg-h .n { color: var(--teal); margin-right: 6px; }
section.pg.later summary { cursor: pointer; list-style: none; } section.pg.later summary::-webkit-details-marker { display: none; }
section.pg.later summary .pg-h::after { content: " ▸"; color: var(--ink-3); font-size: .7em; } section.pg.later details[open] summary .pg-h::after { content: " ▾"; }
</style>"""

start = (D / "_start.html").read_text()
scripts = "\n".join(f'<script src="{x}?v={V}"></script>' for x in scripts_src if "demo.js" not in x)
page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Social media lab · eAnalytics 2026</title>
<meta name="description" content="Read a political conflict through social media, from collecting posts to a short report.">
<link rel="stylesheet" href="../assets/css/site.css?v={V}">
{css}
</head>
<body>
<!-- built by build_lab_onepage.py from the step pages: do not edit by hand -->
<script>window.LAB_ONEPAGE = {[[s, l, i, int(o)] for _, s, l, i, o in STEPS]!r};</script>
<main class="wrap" id="top">
{start}
{chr(10).join(sections)}
</main>
{chr(10).join(outside)}
{scripts}
<script src="demo.js?v={V}"></script>
<script>
"use strict";
{chr(10).join(js)}
/* ---------- start ---------- */
document.getElementById("demoBtn").onclick = () => {{ if (confirm("Open the demo? Your own work in this browser is kept and comes back when you leave the demo.")) LAB_DEMO.open().catch(e => alert(e.message)); }};
document.getElementById("saveWork").onclick = () => LAB.exportWork();
document.getElementById("openWork").onchange = e => {{ const f = e.target.files[0]; if (f && confirm("Open this saved work as a demo? Your own work in this browser is kept and comes back when you leave the demo.")) LAB.importWork(f).catch(err => alert(err.message)); }};
</script>
</body>
</html>
"""
import sys
out = sys.argv[1] if len(sys.argv) > 1 else "index.html"
(D / out).write_text(page)
print("built", len(page), "bytes; renamed ids:", sorted(dups))
