"""Rebuild the resource pages from the Markdown drafts in resources/.
Run: python3 build_resources.py"""
import re, markdown, pathlib
HERE = pathlib.Path(__file__).parent
def page(title, desc, body, extra=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Social media lab</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="../assets/css/site.css">
<style>
.prose h1 {{ margin-top: 0; }} .prose h2 {{ margin-top: 40px; }} .prose h3 {{ font-size: 13px; margin-top: 28px; }}
.prose table {{ font-size: 15.5px; margin: 10px 0 18px; display: block; overflow-x: auto; }} .prose td, .prose th {{ min-width: 110px; }}
.prose hr {{ border: 0; border-top: 1px solid var(--rule); margin: 36px 0; }}
.prose pre {{ background: #fff; border: 1px solid var(--rule); border-radius: 10px; padding: 14px 16px; overflow-x: auto; }}
.prose pre code {{ background: none; padding: 0; }}
.prose em {{ color: var(--ink-2); }}
</style>
</head>
<body>
<main class="wrap prose">
{extra}
{body}
</main>
<script src="../assets/js/ui.js"></script>
<script src="../social-media/lab.js"></script>
</body>
</html>
"""
def md2html(path):
    txt = (HERE / path).read_text()
    html = markdown.markdown(txt, extensions=["tables", "fenced_code"])
    html = re.sub(r"\[tbc([^\]]*)\]", lambda m: f'<span class="tbc">tbc{m.group(1)}</span>', html)
    html = re.sub(r'(?<!href=")(https?://[^\s<)]+[^\s<).,;])', r'<a href="\1" target="_blank" rel="noopener">\1</a>', html)
    return html
a = md2html("resources/social-media-analysis-assistant.md")
(HERE / "resources/assistant.html").write_text(page("Social media analysis assistant",
  "A file that turns your chatbot into a step-by-step guide for social media analysis.", a,
  '<div class="acts" style="margin:0 0 26px"><a class="btn primary" href="social-media-analysis-assistant.md" download>Download the chatbot file</a><span class="msg">Attach it to a new chat and type: Read the attached file and follow it.</span></div>'))
c = md2html("resources/social-media-analysis-cheat-sheet.md")
(HERE / "resources/cheat-sheet.html").write_text(page("Methods &amp; tool directory",
  "For your own work after the lab: the method, X search shortcuts, tools with the metadata they give you, and AI benchmarking resources.", c,
  '<div class="acts" style="margin:0 0 26px"><button class="btn primary" onclick="print()">Print or save as PDF</button><a class="btn" href="social-media-analysis-cheat-sheet.md" download="Methods and tool directory.md">Download as text</a></div>'))
print("built")
