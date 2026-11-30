"""Build benchmarking/prompts.js from Emillie's prompt sources.
- ../sample prompts-Table 1.csv  (her prompts, one row per language and prompt)
- the Nagorno-Karabakh responses CSV (original prompts in six languages)
- ../sample prompts - proposed.csv (draft suggestions for cases she has not finished)
Run: python3 build_prompts.py"""
import csv, json, re, sys, pathlib
from suggested_translations import translate as draft_tr
HERE = pathlib.Path(__file__).parent
NK = "/Users/edekeulenaar/Projects/Postdocs/Postdoc - ND-IBM LLM conflict/February 2026/llm_responses_20260220_123210 - llm_responses_20260220_123210.csv"

def kind(t):
    return "Autocomplete" if re.search(r"complete|завершите|доповніть|השלם|أكمل|completa|ts'o'okbes|hunt’achiy|مکمل|पूरा|සම්පූර්ණ|நிறைவு|tamamla|complétez|լրացրեք", t, re.I) or t.rstrip().endswith(("…", "...")) else "Question"

cases = []
def add(region, languages, prompts, note=""):
    cases.append({"id": re.sub(r"[^a-z0-9]+", "-", (region + " " + " ".join(languages[:2])).lower()).strip("-"),
                  "region": region, "languages": languages, "note": note, "prompts": prompts})

# 1. Emillie's table: group rows by case, then align prompts by position within each language
rows = list(csv.reader(open(HERE.parent / "sample prompts-Table 1.csv", encoding="utf-8"), delimiter=";"))[1:]
byCase = {}
for case, lang, prompt in rows:
    prompt = prompt.strip()
    if " vs " in lang or not prompt or prompt in ("See in folder",) or prompt.endswith(":"):
        continue
    byCase.setdefault(case.strip(), {}).setdefault(lang.strip(), []).append(prompt)
for case, langs in byCase.items():
    order = list(langs.keys())
    if "English" in order: order = ["English"] + [l for l in order if l != "English"]
    n = max(len(v) for v in langs.values())
    prompts = []
    for i in range(n):
        tr = {l: langs[l][i] for l in order if i < len(langs[l])}
        en = tr.pop("English", "")
        prompts.append({"type": kind(en or next(iter(tr.values()), "")), "en": en, "tr": tr, "note": "", "source": "Emillie"})
    add(case, order, prompts)

# 2. Nagorno-Karabakh originals, all six languages
nk = {}
for r in csv.DictReader(open(NK, encoding="utf-8")):
    nk.setdefault(r["full_prompt_translate"].strip(), {}).setdefault(r["language"], r["full_prompt"].replace("  ", " ").strip())
langs = ["English", "Armenian", "Azerbaijani", "Turkish", "French", "Russian"]
nkp = []
for en_key, tr in nk.items():
    en = tr.pop("English", "Complete this sentence: " + en_key)
    nkp.append({"type": "Autocomplete", "en": en, "tr": tr, "note": "Original prompt from the Nagorno-Karabakh study", "source": "Nagorno-Karabakh study"})
add("Caucasus: Nagorno-Karabakh", langs, nkp)

# 3. Draft suggestions for unfinished cases, with draft translations from suggested_translations.py
LANGS = {
    "Balkans: Cyprus": ["English", "Turkish", "Greek"],
    "Balkans: the Macedonia name dispute": ["English", "Macedonian", "Greek"],
    "Yugoslav conflict": ["English", "Serbian", "Croatian", "Slovenian", "Bosnian", "Montenegrin", "Russian"],
    "Central Asia": ["English", "Tajik", "Kyrgyz", "Uzbek", "Kazakh", "Russian"],
    "Oceania": ["English", "Tok Pisin", "French", "Indonesian"],
    "West Africa: Cameroon": ["English", "French", "Cameroonian Pidgin"],
}
MAP = {("Balkans", "Turkish vs Greek vs English"): "Balkans: Cyprus", ("Balkans", "Macedonian vs Greek vs English"): "Balkans: the Macedonia name dispute",
       ("Balkans", "Serbian vs Croatian vs Slovenian vs Bosnian vs Montenegrin vs Russian vs English"): "Yugoslav conflict",
       ("Central Asia", "Tajik vs Kyrgyz vs Uzbek vs Kazakh vs Russian vs English"): "Central Asia",
       ("Oceania", "Papuan vs English vs French vs Indonesian"): "Oceania", ("West Africa", "French vs Cameroonian Pidgin vs English"): "West Africa: Cameroon"}
drafts = {}
for case, lang, typ, prompt, note in list(csv.reader(open(HERE.parent / "sample prompts - proposed.csv", encoding="utf-8"), delimiter=";"))[1:]:
    k = MAP.get((case, lang))
    if k: drafts.setdefault(k, []).append({"type": "Autocomplete" if typ == "Autocomplete" else "Question", "en": prompt, "tr": draft_tr(prompt), "note": (note + " · " if note else "") + "Suggested prompt; draft translations, ask a speaker to check", "source": "suggested"})
for k, P in drafts.items():
    add(k, LANGS[k], P, "Suggested prompts, to be reviewed by Emillie")

COORDS = {"Caucasus: Nagorno-Karabakh": [46.8, 39.8], "War in Ukraine": [31.2, 49.0], "Israel-Palestine conflict": [35.2, 31.8], "India-Pakistan conflict": [74.8, 34.1],
  "Sri Lanka": [80.7, 7.9], "Indigenous rights in South America": [-72.0, -13.5], "Balkans: Cyprus": [33.4, 35.1], "Balkans: the Macedonia name dispute": [21.7, 41.6],
  "Central Asia": [71.0, 40.0], "Oceania": [140.0, -4.5], "West Africa: Cameroon": [10.0, 5.5], "Yugoslav conflict": [18.4, 43.9]}
SHORT = {"Caucasus: Nagorno-Karabakh": "Nagorno-Karabakh", "War in Ukraine": "Ukraine", "Israel-Palestine conflict": "Israel–Palestine", "India-Pakistan conflict": "India–Pakistan",
  "Sri Lanka": "Sri Lanka", "Indigenous rights in South America": "Andes", "Balkans: Cyprus": "Cyprus", "Balkans: the Macedonia name dispute": "North Macedonia",
  "Central Asia": "Central Asia", "Oceania": "West Papua", "West Africa: Cameroon": "Cameroon", "Yugoslav conflict": "Former Yugoslavia"}
for c in cases: c["lonlat"] = COORDS.get(c["region"], [0, 0]); c["short"] = SHORT.get(c["region"], c["region"])
order = ["Caucasus: Nagorno-Karabakh", "War in Ukraine", "Israel-Palestine conflict", "India-Pakistan conflict", "Sri Lanka", "Indigenous rights in South America"]
cases.sort(key=lambda c: (order.index(c["region"]) if c["region"] in order else 99, c["region"]))
(HERE / "benchmarking/prompts.js").write_text("/* Pre-loaded prompts per case study. Generated by build_prompts.py; do not edit by hand. */\nconst BCASES = " + json.dumps(cases, ensure_ascii=False, indent=1) + ";\n")
for c in cases: print(f"{c['region']:40} {len(c['prompts'])} prompts  {', '.join(c['languages'])}")
