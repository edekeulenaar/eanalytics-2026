"""Build social-media/demo/israel.json, the lab demo, from Emillie's "Save my work as a file" export.
Public figures keep their handle (50,000 followers or more, or a verified badge and 10,000 or more). Every other account
is replaced by a code (account_001…), in the posts, mentions, replies and charts. Profile pictures, bios,
locations, coordinates and account ids are left out.
Run: python3 build_israel_demo.py "<path to the saved work .json>" """
import json, re, sys, pathlib
HERE = pathlib.Path(__file__).parent
src = json.load(open(sys.argv[1], encoding="utf-8"))
ds = src["dataset"]; rows = ds["rows"]

def num(x):
    try: return int(float(str(x).replace(",", "")))
    except Exception: return 0
fol, ver = {}, {}
for r in rows:
    a = r.get("author", ""); fol[a] = max(fol.get(a, 0), num(r.get("followers"))); ver[a] = ver.get(a, False) or str(r.get("verified")).lower() in ("true", "1", "yes")
keep = {a for a in fol if fol[a] >= 50000 or (ver[a] and fol[a] >= 10000)}
codes, n = {}, 0
def code(h):
    global n
    if not h or h in keep: return h
    if h not in codes: n += 1; codes[h] = f"account_{n:03d}"
    return codes[h]
# every handle seen anywhere gets a code unless it is a public figure
for a in sorted(fol, key=lambda a: -fol[a]): code(a)
known = {h.lower(): h for h in list(fol)}
def anon_text(t):
    if not isinstance(t, str): return t
    return re.sub(r"@(\w{1,15})", lambda m: "@" + (code(known.get(m.group(1).lower(), m.group(1))) if known.get(m.group(1).lower(), m.group(1)) not in keep else m.group(1)), t)

DROP = {"author_avatar_url", "author_banner_url", "author_bio", "author_location", "long_lat", "place_name", "author_id", "images", "videos", "quote_images", "quote_videos"}
out_rows = []
for r in rows:
    a = r.get("author", ""); c = code(a); pid = r.get("id", "")
    o = {k: v for k, v in r.items() if k not in DROP}
    o["author"] = c; o["author name"] = c if c != a else r.get("author name", "")
    o["author link"] = f"https://x.com/{c}" if c == a else ""
    o["post link"] = r.get("post link", "") if c == a else ""
    for k in ("reply to", "replied_author", "quote_author", "retweeted_user"):
        if o.get(k): o[k] = code(o[k]) if o[k] in fol or o[k] not in keep else o[k]
    if o.get("mentions"): o["mentions"] = ", ".join(code(m.strip().lstrip("@")) for m in str(o["mentions"]).split(",") if m.strip())
    for k in ("body", "quote_body"): o[k] = anon_text(o.get(k, ""))
    out_rows.append(o)
dataset = {"name": ds.get("name", "").replace(".csv", " (demo).csv"), "cols": [c for c in ds["cols"] if c not in DROP], "rows": out_rows}

st = dict(src["storage"])
posts = json.loads(st.get("ea26-sm:posts", "[]"))
for p in posts:
    real = p.get("author", ""); p["author"] = code(real); p["text"] = anon_text(p.get("text", ""))
    if p["author"] != real: p["url"] = ""
st["ea26-sm:posts"] = json.dumps(posts, ensure_ascii=False)
charts = json.loads(st.get("ea26-sm:reportCharts", "[]"))
for ch in charts:
    svg = ch["svg"]
    for real, c in sorted(codes.items(), key=lambda x: -len(x[0])):
        svg = re.sub(r"(?<![\w])@?" + re.escape(real) + r"(?![\w])", lambda m: ("@" if m.group(0).startswith("@") else "") + c, svg)
    ch["svg"] = svg
    for k in ch.get("key", []): k["t"] = anon_text(k["t"])
st["ea26-sm:reportCharts"] = json.dumps(charts, ensure_ascii=False)
for k in list(st):
    if k.startswith("ea26-sm:f:") or k in ("ea26-sm:promptB", "ea26-sm:promptA"):
        try: v = json.loads(st[k]); st[k] = json.dumps(anon_text(v), ensure_ascii=False) if isinstance(v, str) else st[k]
        except Exception: pass
st.pop("ea26-sm:demo", None); st.pop("ea26-sm:demoLabel", None)
(HERE / "social-media/demo").mkdir(exist_ok=True)
(HERE / "social-media/demo/israel.json").write_text(json.dumps({"saved": src.get("saved"), "storage": st, "dataset": dataset, "classified": src.get("classified")}, ensure_ascii=False))
print(f"{len(out_rows)} posts, {len(keep)} public figures kept, {len(codes)} accounts coded")
