/* Social media lab: shared helpers for every page.
   Everything a participant enters or loads stays in their own browser:
   - the full spreadsheet (all columns) in IndexedDB, which holds large files;
   - a light copy of the posts, the codes and form entries in localStorage.
   Each participant works in their own browser, so 20+ people never share state. */
"use strict";
const LAB = (() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const FAC = new URLSearchParams(location.search).has("facilitator");
  const NS = FAC ? "ea26f-sm:" : "ea26-sm:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { markDirty(); try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(NS + k); } catch {} },
  };

  /* ---------- IndexedDB for the full dataset ---------- */
  const DB = FAC ? "ea26f-sm" : "ea26-sm", OS = "kv";
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(OS);
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idbSet(k, v) { markDirty(); const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(OS, "readwrite"); t.objectStore(OS).put(v, k); t.oncomplete = () => res(true); t.onerror = () => rej(t.error); }); }
  async function idbGet(k) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(OS, "readonly"); const q = t.objectStore(OS).get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }

  /* ---------- one page ----------
     index.html holds every step as a section (built by build_lab_onepage.py).
     When something you do in one section changes what a later section shows,
     the page reloads at that later section as you scroll to it. */
  const ONE = Array.isArray(window.LAB_ONEPAGE) ? window.LAB_ONEPAGE : null;
  /* the step pages now live as sections of index.html */
  { const pg = location.pathname.split("/").pop(), steps = ["case", "platform", "query", "collect", "read", "label", "visualise", "report"];
    if (window.LAB_REDIRECT && !ONE && /\/social-media\//.test(location.pathname) && steps.includes(pg.replace(/\.html$/, ""))) location.replace("index.html" + location.search + "#" + pg.replace(/\.html$/, "")); }
  let gestureAt = 0, gestureSec = -1, dirtyFrom = Infinity;
  const secIndex = el => { const s = el && el.closest && el.closest("section.pg"); return s ? [...document.querySelectorAll("section.pg")].indexOf(s) : -1; };
  function markDirty() { if (ONE && Date.now() - gestureAt < 4000 && gestureSec >= 0) dirtyFrom = Math.min(dirtyFrom, gestureSec); }
  if (ONE) {
    ["pointerdown", "keydown", "change", "drop"].forEach(t => addEventListener(t, e => { const i = secIndex(e.target); if (i >= 0) { gestureAt = Date.now(); gestureSec = i; } }, true));
    addEventListener("DOMContentLoaded", () => {
      const secs = [...document.querySelectorAll("section.pg")];
      const io = new IntersectionObserver(es => es.forEach(e => { const i = secs.indexOf(e.target);
        if (e.isIntersecting && i > dirtyFrom) { dirtyFrom = Infinity; history.replaceState(null, "", "#" + e.target.id); location.reload(); } }), { rootMargin: "0px 0px -65% 0px" });
      secs.forEach(s => io.observe(s));
      /* sections fill in after loading: go back to the section in the address once they have */
      const t = location.hash && document.getElementById(location.hash.slice(1)), t0 = Date.now();
      if (t) [400, 1200, 2500].forEach(ms => setTimeout(() => { if (!moved && gestureAt < t0) t.scrollIntoView({ behavior: "instant", block: "start" }); }, ms));
    });
    let moved = false; ["wheel", "touchmove", "keydown"].forEach(t => addEventListener(t, () => { moved = true; }, { passive: true, once: true }));
  }

  /* ---------- page chrome ---------- */
  const PAGES = ONE ? [["#top", "Start", "home"], ...ONE.map(([s, l, i, o]) => ["#" + s, l, i, o ? "off" : undefined]), ["resources.html", "Resources", "book"]] : [
    ["index.html", "Start", "home"], ["case.html", "1 Case", "map"], ["platform.html", "2 Platform", "layers", "off"], ["query.html", "3 Query", "search"],
    ["collect.html", "4 Collect", "download"], ["read.html", "5 Read", "table", "off"], ["label.html", "6 Sample & classify", "tag"],
    ["visualise.html", "7 Visualise", "chart"], ["report.html", "8 Report", "check"], ["resources.html", "Resources", "book"],
  ];
  const done = page => { store.set("done:" + page, true); if (typeof UI !== "undefined") UI.tick(ONE ? "#" + page.replace(/\.html$/, "") : page); };
  function chrome() {
    const inLab = /\/social-media\//.test(location.pathname);
    const base = inLab ? "" : "../social-media/";
    const here = ONE ? "" : inLab ? (location.pathname.split("/").pop() || "index.html") : "resources.html";
    const c = curCase();
    if (typeof UI !== "undefined") {
      UI.sidebar({ title: "Social media lab", pages: PAGES, here, base, caseLabel: c ? esc(c.short) : "", caseFlags: caseFlags(c), onClear: clearAll, isDone: h => store.get("done:" + (ONE ? h.replace(/^#(.+)$/, "$1.html") : h), false),
        other: [base + "../benchmarking/", "Go to the benchmarking exercise", "scale"] });
      UI.sectionIcons();
    }
    if (!FAC && store.get("demo", false)) { leaveDemo(); return; }
    /* the facilitator copy always opens with the Israel demo loaded */
    const loadIsrael = () => fetch(base + "demo/israel.json", { cache: "no-cache" }).then(r => r.text()).then(t => importWork(new File([t], "israel.json"), "Emillie's run of the Israel case, with real posts from X. Accounts with fewer than 50,000 followers are anonymised.", true)).catch(() => {});
    const DEMO_V = "2026-12-01d";
    if (FAC && (store.get("demoV", "") !== DEMO_V || !store.get("demo", false) || store.get("case", "") !== "israel" || !store.get("posts", []).length)) { loadIsrael(); return; }
    if (FAC) Promise.all([idbGet("dataset"), idbGet("classified")]).then(([ds, cl]) => { if (!ds || !(ds.rows || []).length || !cl || !(cl.rows || []).length) loadIsrael(); }).catch(() => {});
    if (store.get("demo", false)) {
      const n = document.createElement("div"); n.className = "callout warm demo-bar";
      n.innerHTML = `<b>Demo.</b> ${esc(store.get("demoLabel", "A ready-made run of the lab on the Venezuela case, with invented posts."))} ${FAC ? "" : '<button type="button" class="btn small">Leave the demo</button>'}`;
      const h1 = document.querySelector("main h1"); if (h1) h1.before(n);
      if (!FAC) n.querySelector("button").onclick = leaveDemo;
    }
    const foot = document.createElement("footer");
    foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
    const i = PAGES.findIndex(([h]) => h === here);
    const nx = $(".next");
    if (nx && i >= 0) {
      /* the optional pages (Platform, Read) are skipped by Next and Back, unless you are on one of them */
      const main = p => !p[3];
      let prev = null, next = null;
      for (let k = i - 1; k >= 0; k--) if (main(PAGES[k])) { prev = PAGES[k]; break; }
      for (let k = i + 1; k < PAGES.length; k++) if (main(PAGES[k])) { next = PAGES[k]; break; }
      nx.innerHTML = (prev ? `<a class="back" href="${prev[0]}">← ${prev[1].replace(/^\d /, "")}</a>` : "<span></span>") +
        (next && next[0] !== "resources.html" ? `<a class="go" href="${next[0]}"><span>Next</span>${esc(nx.dataset.next || next[1].replace(/^\d /, ""))} →</a>` : "");
    }
  }

  let toastEl;
  function toast(m) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  async function copy(text, what = "Copied") {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch {} t.remove(); }
    toast(what + ". Now paste it with Ctrl+V (or ⌘+V on a Mac).");
  }
  function download(name, text, type = "text/plain") {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const cell = v => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const toCSV = (rows, cols) => "﻿" + [cols.map(cell).join(","), ...rows.map(r => cols.map(c => cell(r[c])).join(","))].join("\r\n");

  /* ---------- case ---------- */
  const caseFlags = c => c && c.cc ? c.cc.map(x => x[0]) : [];
  /* "Clear" in the sidebar: forget everything this participant chose in the lab */
  function clearAll() {
    if (FAC) { try { Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k)); } catch {} location.reload(); return; }
    try { Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k)); } catch {}
    try { indexedDB.deleteDatabase(DB); } catch {}
    location.href = UI.url((location.pathname.includes("/social-media/") ? "" : "../social-media/") + "index.html");
  }
  /* a participant's own case study, saved in this browser */
  const customCase = () => {
    const u = store.get("customCase", null); if (!u || !u.name) return null;
    return { id: "custom", custom: true, region: "Your own case", short: u.name, title: u.name, summary: u.description || "", rq: u.rq || "", master: u.query || "",
      colorGroups: [], timeTip: "", countries: [], cc: [], platforms: [], periods: [], groups: [], gap: "", extra: "",
      actorHint: "Type of actor: politician, user, news media, government, civil society, influencer, etc.", positionHints: [] };
  };
  const curCase = () => store.get("case") === "custom" ? customCase() : ((typeof CASES !== "undefined" ? CASES.find(c => c.id === store.get("case")) : null) || null);
  const fileName = kind => {
    const c = curCase(); const nm = c ? c.short.replace(/:/g, " -").replace(/·/g, "-").replace(/[\/\\?%*|"<>]/g, "").replace(/\s+/g, " ").trim() : "my case";
    return `eAnalytics - ${nm} - X - ${kind}.csv`;
  };

  /* ---------- reading posts ---------- */
  const num = v => { if (v === null || v === undefined || v === "") return 0; const n = +String(v).replace(/[, ]/g, ""); return isFinite(n) ? n : 0; };
  const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const first = (o, ps) => { for (const p of ps) { const v = get(o, p); if (v !== undefined && v !== null && v !== "") return v; } };
  const iso = v => {
    if (v === undefined || v === null || v === "") return "";
    if (typeof v === "number" || /^\d{9,13}$/.test(String(v))) { const n = +v; return new Date(n < 1e12 ? n * 1000 : n).toISOString(); }
    const m = String(v).match(/^(\d{4}-\d{2}-\d{2})[ T]?(\d{2}:\d{2}(:\d{2})?)?/);
    if (m) return m[1] + "T" + (m[2] || "00:00") + (m[3] ? "" : ":00") + "Z";
    const d = new Date(v); return isNaN(d) ? String(v) : d.toISOString();
  };
  /* https://x.com/user/status/123 → https://x.com/user/ */
  function authorLink(postLink, author) {
    const s = String(postLink || "");
    let m = s.match(/^(https?:\/\/(?:www\.)?(?:x|twitter)\.com\/[^\/?#]+)\/status\//i); if (m) return m[1] + "/";
    m = s.match(/^(https?:\/\/(?:www\.)?tiktok\.com\/@[^\/?#]+)/i); if (m) return m[1] + "/";
    if (/instagram\.com/i.test(s) && author) return `https://www.instagram.com/${author}/`;
    return author ? `https://x.com/${author}/` : "";
  }

  /* One Zeeschuimer NDJSON item → post (X 2024/2025 layouts, TikTok, Instagram). */
  function fromZee(item) {
    const d = item.data || item, plat = item.source_platform || "";
    const t = d.tweet || d;
    if (t.legacy || t.core || /twitter|x\.com/.test(plat)) {
      const L = t.legacy || {}, u = get(t, "core.user_results.result") || {};
      const author = first(u, ["core.screen_name", "legacy.screen_name"]) || "";
      const id = t.rest_id || L.id_str || item.item_id || item.id;
      return { id: String(id || ""), author, author_name: first(u, ["core.name", "legacy.name"]) || "", followers: num(get(u, "legacy.followers_count")),
        text: first(t, ["note_tweet.note_tweet_results.result.text"]) || L.full_text || "", date: iso(L.created_at), language: L.lang || "",
        likes: num(L.favorite_count), reposts: num(L.retweet_count), replies: num(L.reply_count), quotes: num(L.quote_count), views: num(get(t, "views.count")),
        reply_to: L.in_reply_to_screen_name || "", url: author && id ? `https://x.com/${author}/status/${id}` : "", _raw: {} };
    }
    if (/tiktok/.test(plat) || (d.stats && d.desc !== undefined)) {
      const author = get(d, "author.uniqueId") || "";
      return { id: String(d.id || item.item_id || ""), author, author_name: get(d, "author.nickname") || "", followers: num(get(d, "authorStats.followerCount")), text: d.desc || "", date: iso(d.createTime), language: "",
        likes: num(get(d, "stats.diggCount")), reposts: num(get(d, "stats.shareCount")), replies: num(get(d, "stats.commentCount")), quotes: 0, views: num(get(d, "stats.playCount")),
        url: author ? `https://www.tiktok.com/@${author}/video/${d.id}` : "", _raw: {} };
    }
    return { id: String(first(d, ["id", "id_str", "item_id", "pk"]) || ""), author: String(first(d, ["author", "username", "user.username"]) || ""), author_name: "", followers: 0,
      text: String(first(d, ["text", "body", "full_text", "content", "caption.text", "desc"]) || ""), date: iso(first(d, ["timestamp", "created_at", "date", "taken_at"])), language: "",
      likes: num(first(d, ["likes", "like_count", "favorite_count"])), reposts: num(first(d, ["retweet_count", "shares", "reposts"])),
      replies: num(first(d, ["reply_count", "replies", "comments", "comment_count"])), quotes: num(d.quote_count), views: num(first(d, ["views", "view_count", "play_count", "impression_count"])),
      url: String(d.url || (d.code ? `https://www.instagram.com/p/${d.code}/` : "")), _raw: {} };
  }

  const COLS = {
    id: ["id", "tweet_id", "item_id", "post_id"], author: ["author", "username", "screen_name", "user", "author_username", "account"],
    author_name: ["author_fullname", "author_name", "name"], followers: ["author_followers", "followers", "followers_count"],
    text: ["body", "text", "full_text", "content", "tweet", "caption", "desc", "message"], date: ["timestamp", "created_at", "date", "time"],
    likes: ["like_count", "likes", "favorite_count", "reactions"], reposts: ["retweet_count", "retweets", "reposts", "shares", "share_count"],
    replies: ["reply_count", "replies", "comments", "comment_count"], quotes: ["quote_count", "quotes"], views: ["impression_count", "views", "view_count", "play_count"],
    url: ["post link", "link", "url", "permalink"], language: ["language_guess", "language", "lang"], reply_to: ["reply to", "in_reply_to_screen_name", "in_reply_to_user", "reply_to"],
  };
  const DERIVED = ["author link", "engagement", "unix_timestamp", "collected_from_url", "Actor", "Position", "sampled", "relevant"];
  function guess(cols, cands) {
    const low = cols.map(c => c.toLowerCase().trim());
    for (const c of cands) { const i = low.indexOf(c); if (i >= 0) return cols[i]; }
    return "";
  }
  function fromCSV(rows) {
    const cols = Object.keys(rows[0] || {}), m = {};
    for (const k in COLS) m[k] = guess(cols, COLS[k]);
    if (!m.text || !m.author) return null;
    const used = new Set([...Object.values(m).filter(Boolean), ...DERIVED]);
    return rows.map((r, i) => {
      const extra = {}; cols.forEach(c => { if (!used.has(c)) extra[c] = r[c]; });
      return { id: String(m.id ? r[m.id] : i + 1), author: String(r[m.author] || "").replace(/^@/, ""), author_name: m.author_name ? r[m.author_name] : "", followers: num(r[m.followers]),
        text: String(r[m.text] || ""), date: iso(m.date ? r[m.date] : ""), language: m.language ? r[m.language] : "",
        likes: num(r[m.likes]), reposts: num(r[m.reposts]), replies: num(r[m.replies]), quotes: num(r[m.quotes]), views: num(r[m.views]),
        reply_to: m.reply_to ? String(r[m.reply_to] || "").replace(/^@/, "") : "", url: m.url ? String(r[m.url] || "") : "", _raw: extra, _codes: { Actor: r.Actor || "", Position: r.Position || "", irrelevant: String(r.relevant || "").toLowerCase() === "no" }, _sampled: String(r.sampled || "").toLowerCase() === "yes" };
    });
  }
  async function readFiles(files) {
    const items = [], rows = [];
    for (const f of files) {
      if (/\.xlsx?$/i.test(f.name) && typeof XLSX !== "undefined") {
        const wb = XLSX.read(await f.arrayBuffer(), { type: "array" });
        rows.push(...XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" })); continue;
      }
      const text = (await f.text()).trim();
      if (/\.(ndjson|jsonl|json)$/i.test(f.name) || text.startsWith("{") || text.startsWith("[")) {
        if (text.startsWith("[")) { try { items.push(...JSON.parse(text)); } catch {} }
        else text.split(/\r?\n/).forEach(l => { if (l.trim()) { try { items.push(JSON.parse(l)); } catch {} } });
      } else rows.push(...Papa.parse(text, { header: true, skipEmptyLines: true }).data);
    }
    let P = items.length ? items.map(fromZee) : rows.length ? fromCSV(rows) : [];
    if (P === null) throw new Error("I could not find the columns with the text and the account name in this file.");
    P = P.filter(p => p.text || p.author);
    const seen = new Set();
    P = P.filter(p => { const k = p.id || p.text; if (seen.has(k)) return false; seen.add(k); return true; });
    if (!P.length) throw new Error("I found no posts in this file.");
    P.forEach(p => { p.eng = p.likes + p.reposts + p.replies + p.quotes + p.views; p.authorUrl = authorLink(p.url, p.author); });
    return P;
  }

  /* ---------- the dataset ---------- */
  const BASE_COLS = ["author", "author link", "post link", "author name", "followers", "date", "body", "reply to", "likes", "reposts", "replies", "quotes", "views", "engagement", "language", "id"];
  function toRow(p) {
    return { "author": p.author, "author link": p.authorUrl || authorLink(p.url, p.author), "post link": p.url, "author name": p.author_name || "", "followers": p.followers || "",
      "date": (p.date || "").slice(0, 10), "body": p.text, "reply to": p.reply_to || "", "likes": p.likes, "reposts": p.reposts, "replies": p.replies, "quotes": p.quotes, "views": p.views,
      "engagement": p.eng, "language": p.language || "", "id": p.id, ...(p._raw || {}) };
  }
  /* Save a newly read file: full rows to IndexedDB, light posts to localStorage. */
  async function saveDataset(P, name) {
    const extraCols = [...new Set(P.flatMap(p => Object.keys(p._raw || {})))];
    const codes = {}; P.forEach(p => { if (p._codes && (p._codes.Actor || p._codes.Position || p._codes.irrelevant)) codes[p.id] = p._codes; });
    await idbSet("dataset", { name, cols: [...BASE_COLS, ...extraCols], rows: P.map(toRow) });
    const light = P.map(p => ({ id: p.id, author: p.author, text: String(p.text).slice(0, 600), date: p.date, likes: p.likes, reposts: p.reposts, replies: p.replies, quotes: p.quotes, views: p.views, eng: p.eng, followers: p.followers || 0, url: p.url }));
    let ok = store.set("posts", light);
    if (!ok) ok = store.set("posts", light.map(p => ({ ...p, text: p.text.slice(0, 160) })));
    store.set("postsName", name || ""); store.set("postsCount", P.length);
    const sampled = P.filter(p => p._sampled).map(p => [p.id, "from your file"]);
    if (sampled.length) store.set("sample", sampled); else store.del("sample");
    store.set("codes", codes);
    return ok;
  }
  const dataset = () => idbGet("dataset");
  const posts = () => store.get("posts", []);
  function accounts(P = posts()) {
    const m = new Map();
    P.forEach(p => { const a = m.get(p.author) || { author: p.author, n: 0, eng: 0, posts: [] }; a.n++; a.eng += p.eng; a.posts.push(p); m.set(p.author, a); });
    return [...m.values()];
  }
  const line = p => `${p.id} | @${p.author} | ${String(p.text).replace(/\s+/g, " ").trim()}`;

  function wireSaves() {
    $$("[data-save]").forEach(el => {
      const v = store.get("f:" + el.dataset.save, null); if (v !== null) el.value = v;
      el.addEventListener("input", () => store.set("f:" + el.dataset.save, el.value));
    });
  }
  function dropZone(zone, input, onFiles) {
    input.onchange = e => { onFiles([...e.target.files]); e.target.value = ""; };
    ["dragenter", "dragover"].forEach(t => zone.addEventListener(t, e => { e.preventDefault(); zone.classList.add("over"); }));
    ["dragleave", "drop"].forEach(t => zone.addEventListener(t, e => { e.preventDefault(); zone.classList.remove("over"); }));
    zone.addEventListener("drop", e => onFiles([...e.dataTransfer.files]));
  }

  document.addEventListener("DOMContentLoaded", chrome);
  async function leaveDemo() {
    try { Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k)); } catch {}
    try { const keep = JSON.parse(localStorage.getItem(NS + "demoBackup") || localStorage.getItem("ea26-demo:labBackup") || "{}"); Object.entries(keep).forEach(([k, v]) => localStorage.setItem(k, v)); localStorage.removeItem(NS + "demoBackup"); localStorage.removeItem("ea26-demo:labBackup"); } catch {}
    try { const ds = await idbGet("datasetBackup"); await idbSet("dataset", ds || null); await idbSet("datasetBackup", null); const cl = await idbGet("classifiedBackup"); await idbSet("classified", cl || null); await idbSet("classifiedBackup", null); } catch {}
    location.href = UI.url((location.pathname.includes("/social-media/") ? "" : "../social-media/") + "index.html");
  }
  /* save everything this browser holds for the lab (choices, codes, data, charts) as one file */
  async function exportWork() {
    const keep = {}; Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => keep[k] = localStorage.getItem(k));
    let ds = null, cl = null; try { ds = await idbGet("dataset"); cl = await idbGet("classified"); } catch {}
    const c = curCase();
    download(`eAnalytics - ${c ? c.short.replace(/[\/\\?%*:|"<>]/g, "-") : "lab"} - my work.json`, JSON.stringify({ saved: new Date().toISOString(), storage: keep, dataset: ds, classified: cl }), "application/json");
  }
  /* open a saved work file as a demo: this browser's own work is kept and comes back on "Leave the demo" */
  async function importWork(file, label, stay) {
    const d = JSON.parse(await file.text());
    if (!d || !d.storage) throw new Error("This is not a saved work file.");
    if (!store.get("demo", false)) {
      const keep = {}; Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => keep[k] = localStorage.getItem(k));
      try { localStorage.setItem(NS + "demoBackup", JSON.stringify(keep)); } catch {}
      try { const ds = await idbGet("dataset"); if (ds) await idbSet("datasetBackup", ds); const cl = await idbGet("classified"); if (cl) await idbSet("classifiedBackup", cl); } catch {}
    }
    Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
    Object.entries(d.storage).forEach(([k, v]) => { const m = k.match(/^ea26f?-sm:(.*)$/); if (m) try { localStorage.setItem(NS + m[1], v); } catch {} });
    try { await idbSet("dataset", d.dataset || null); await idbSet("classified", d.classified || null); } catch {}
    store.set("demo", true); store.set("demoLabel", label || `Opened from a saved work file (${file.name}).`);
    if (stay) { store.set("demoV", "2026-12-01d"); return location.reload(); }
    location.href = UI.url((location.pathname.includes("/social-media/") ? "" : "../social-media/") + "case.html");
  }
  return { importWork, exportWork, idbSet, idbGet, leaveDemo, caseFlags, customCase, done, $, $$, esc, store, toast, copy, download, toCSV, curCase, fileName, readFiles, saveDataset, dataset, posts, accounts, line, wireSaves, dropZone, authorLink, BASE_COLS };
})();
