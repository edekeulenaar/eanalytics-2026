"""Add the classified posts (Actor, Position) to social-media/demo/israel.json, anonymised the same way as the demo posts.
Run: python3 add_israel_classified.py "<path to the 'all posts tagged.csv'>" """
import csv, json, re, sys, pathlib
HERE = pathlib.Path(__file__).parent
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig")))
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
for a in sorted(fol, key=lambda a: -fol[a]): code(a)
known = {h.lower(): h for h in fol}
def anon_text(t):
    if not isinstance(t, str): return t
    return re.sub(r"@(\w{1,15})", lambda m: "@" + (code(known.get(m.group(1).lower(), m.group(1))) if known.get(m.group(1).lower(), m.group(1)) not in keep else m.group(1)), t)
DROP = {"author_avatar_url", "author_banner_url", "author_bio", "author_location", "long_lat", "place_name", "author_id", "images", "videos", "quote_images", "quote_videos"}
out = []
for r in rows:
    a = r.get("author", ""); c = code(a)
    o = {k: v for k, v in r.items() if k not in DROP}
    o["author"] = c; o["author name"] = c if c != a else r.get("author name", "")
    o["author link"] = f"https://x.com/{c}" if c == a else ""
    o["post link"] = r.get("post link", "") if c == a else ""
    for k in ("reply to", "replied_author", "quote_author", "retweeted_user"):
        if o.get(k): o[k] = code(o[k]) if o[k] in fol or o[k] not in keep else o[k]
    if o.get("mentions"): o["mentions"] = ", ".join(code(m.strip().lstrip("@")) for m in str(o["mentions"]).split(",") if m.strip())
    for k in ("body", "quote_body"): o[k] = anon_text(o.get(k, ""))
    out.append(o)
p = HERE / "social-media/demo/israel.json"
d = json.loads(p.read_text())
by_id = {r["id"]: r["author"] for r in d["dataset"]["rows"]}
same = sum(1 for o in out if by_id.get(o["id"]) == o["author"])
print(f"{same} of {len(out)} authors match the demo's codes")
assert same == len(out), "codes differ from the demo"
d["classified"] = {"name": "eAnalytics - Israel - war crimes debate - X - all posts tagged (demo).csv", "rows": out}
p.write_text(json.dumps(d, ensure_ascii=False))
