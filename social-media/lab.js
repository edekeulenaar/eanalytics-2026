/* Social media lab: shared helpers for every page.
   Everything a participant enters or loads stays in their browser. */
"use strict";
const LAB = (() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const NS = "ea26-sm:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(NS + k); } catch {} },
  };

  /* ---------- page chrome ---------- */
  const PAGES = [
    ["index.html", "Start"], ["case.html", "1 Case"], ["platform.html", "2 Platform"], ["query.html", "3 Queries"],
    ["collect.html", "4 Collect"], ["read.html", "5 Read"], ["label.html", "6 Sample & code"], ["classify.html", "7 Classify"],
    ["visualise.html", "8 Visualise"], ["report.html", "9 Verify"], ["resources.html", "Resources"],
  ];
  function chrome() {
    const inLab = /\/social-media\//.test(location.pathname);
    const base = inLab ? "" : "../social-media/";
    const here = inLab ? (location.pathname.split("/").pop() || "index.html") : "resources.html";
    const top = document.createElement("div");
    top.innerHTML = `<div class="band"></div><div class="top"><div class="in">
      <a class="brand" href="../">eAnalytics 2026<small>Social media lab</small></a>
      <nav class="nav" aria-label="Steps">${PAGES.map(([h, t]) => `<a href="${base}${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    </div></div>`;
    document.body.prepend(...top.childNodes);
    const foot = document.createElement("footer");
    foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
    const i = PAGES.findIndex(([h]) => h === here);
    const nx = $(".next");
    if (nx && i >= 0) {
      const prev = PAGES[i - 1], next = PAGES[i + 1];
      nx.innerHTML = (prev ? `<a class="back" href="${prev[0]}">← ${prev[1].replace(/^\d /, "")}</a>` : "<span></span>") +
        (next ? `<a class="go" href="${next[0]}"><span>Next</span>${esc(nx.dataset.next || next[1].replace(/^\d /, ""))} →</a>` : "");
    }
  }

  let toastEl;
  function toast(m) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  async function copy(text, what = "Copied") {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch {} t.remove(); }
    toast(what + ". Now paste it with Ctrl+V (or ⌘+V on a Mac).");
  }
  function download(name, text, type = "text/plain") {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const cell = v => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const toCSV = (rows, cols) => "﻿" + [cols.join(","), ...rows.map(r => cols.map(c => cell(r[c])).join(","))].join("\n");

  /* ---------- case + side ---------- */
  const curCase = () => (typeof CASES !== "undefined" ? CASES.find(c => c.id === store.get("case")) : null) || null;
  const curPair = () => { const c = curCase(), s = store.get("side"); return c && s ? c.pairs.find(p => p.side === s) : null; };
  const otherPair = () => { const c = curCase(), s = store.get("side"); return c && s ? c.pairs.find(p => p.side !== s) : null; };
  function needCase(el) {
    if (curCase() && curPair()) return true;
    el.innerHTML = `<div class="callout warm"><b>Choose a case first.</b> Go to <a href="case.html">1 Case</a>, pick a case study and the actor you follow, then come back.</div>`;
    return false;
  }

  /* ---------- posts ---------- */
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

  /* One Zeeschuimer NDJSON item → post. Covers X (2024 and 2025 layouts),
     TikTok and Instagram; other layouts fall back to common field names. */
  function fromZee(item) {
    const d = item.data || item, plat = item.source_platform || "";
    const t = d.tweet || d;
    if (t.legacy || t.core || /twitter|x\.com/.test(plat)) {
      const L = t.legacy || {}, u = get(t, "core.user_results.result") || {};
      const author = first(u, ["core.screen_name", "legacy.screen_name"]) || "";
      const id = t.rest_id || L.id_str || item.item_id || item.id;
      return { id: String(id || ""), author, text: first(t, ["note_tweet.note_tweet_results.result.text"]) || L.full_text || "", date: iso(L.created_at),
        likes: num(L.favorite_count), reposts: num(L.retweet_count), replies: num(L.reply_count), quotes: num(L.quote_count),
        url: author && id ? `https://x.com/${author}/status/${id}` : "" };
    }
    if (/tiktok/.test(plat) || (d.stats && d.desc !== undefined)) {
      const author = get(d, "author.uniqueId") || "";
      return { id: String(d.id || item.item_id || ""), author, text: d.desc || "", date: iso(d.createTime), likes: num(get(d, "stats.diggCount")),
        reposts: num(get(d, "stats.shareCount")), replies: num(get(d, "stats.commentCount")), quotes: 0, url: author ? `https://www.tiktok.com/@${author}/video/${d.id}` : "" };
    }
    if (/instagram/.test(plat) || (d.caption !== undefined && d.user)) {
      return { id: String(d.id || d.pk || item.item_id || ""), author: get(d, "user.username") || "", text: get(d, "caption.text") || "", date: iso(d.taken_at),
        likes: num(d.like_count), reposts: 0, replies: num(d.comment_count), quotes: 0, url: d.code ? `https://www.instagram.com/p/${d.code}/` : "" };
    }
    return { id: String(first(d, ["id", "id_str", "item_id"]) || ""), author: String(first(d, ["author", "username", "user.username"]) || ""),
      text: String(first(d, ["text", "body", "full_text", "content", "caption", "desc"]) || ""), date: iso(first(d, ["timestamp", "created_at", "date"])),
      likes: num(first(d, ["likes", "like_count", "favorite_count"])), reposts: num(first(d, ["retweet_count", "shares", "reposts"])),
      replies: num(first(d, ["reply_count", "replies", "comments"])), quotes: num(d.quote_count), url: String(d.url || "") };
  }

  const COLS = {
    id: ["id", "tweet_id", "item_id", "post_id"], author: ["author", "username", "screen_name", "user", "author_username", "account"],
    text: ["body", "text", "full_text", "content", "tweet", "caption", "desc", "message"], date: ["timestamp", "created_at", "date", "time"],
    likes: ["like_count", "likes", "favorite_count", "reactions"], reposts: ["retweet_count", "retweets", "reposts", "shares", "share_count"],
    replies: ["reply_count", "replies", "comments", "comment_count"], quotes: ["quote_count", "quotes"], url: ["url", "link", "permalink"],
  };
  function guess(cols, cands) {
    const low = cols.map(c => c.toLowerCase().trim());
    for (const c of cands) { const i = low.indexOf(c); if (i >= 0) return cols[i]; }
    for (const c of cands) { const i = low.findIndex(l => l.includes(c)); if (i >= 0) return cols[i]; }
    return "";
  }
  function fromCSV(rows) {
    const cols = Object.keys(rows[0] || {}), m = {};
    for (const k in COLS) m[k] = guess(cols, COLS[k]);
    if (!m.text || !m.author) return null;
    return rows.map((r, i) => ({ _raw: r, id: String(m.id ? r[m.id] : i + 1), author: String(r[m.author] || "").replace(/^@/, ""), text: String(r[m.text] || ""),
      date: iso(m.date ? r[m.date] : ""), likes: num(r[m.likes]), reposts: num(r[m.reposts]), replies: num(r[m.replies]), quotes: num(r[m.quotes]), url: m.url ? String(r[m.url] || "") : "" }));
  }

  async function readFiles(files) {
    const items = [], rows = [];
    for (const f of files) {
      const text = /\.xlsx?$/i.test(f.name) ? "" : (await f.text()).trim();
      if (/\.(ndjson|jsonl|json)$/i.test(f.name) || (text && (text.startsWith("{") || text.startsWith("[")))) {
        if (text.startsWith("[")) { try { items.push(...JSON.parse(text)); } catch {} }
        else text.split(/\r?\n/).forEach(l => { if (l.trim()) { try { items.push(JSON.parse(l)); } catch {} } });
      } else if (/\.xlsx?$/i.test(f.name) && typeof XLSX !== "undefined") {
        const wb = XLSX.read(await f.arrayBuffer(), { type: "array" });
        rows.push(...XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" }));
      } else rows.push(...Papa.parse(text, { header: true, skipEmptyLines: true }).data);
    }
    let posts = items.length ? items.map(fromZee) : rows.length ? fromCSV(rows) : [];
    if (posts === null) throw new Error("I could not find the columns with the text and the account name in this file.");
    posts.forEach(p => { p.eng = (p.likes || 0) + (p.reposts || 0) + (p.replies || 0) + (p.quotes || 0); });
    posts = posts.filter(p => p.text || p.author);
    const seen = new Set();
    posts = posts.filter(p => { const k = p.id || p.text; if (seen.has(k)) return false; seen.add(k); return true; });
    if (!posts.length) throw new Error("I found no posts in this file.");
    return posts;
  }
  function savePosts(posts, name) {
    posts.forEach(p => { p.eng = p.likes + p.reposts + p.replies + p.quotes; });
    const ok = store.set("posts", posts.map(({ _raw, ...p }) => p));
    store.set("postsName", name || "");
    store.del("sample"); store.del("batch");
    return ok;
  }
  const posts = () => store.get("posts", []);
  function accounts(P = posts()) {
    const m = new Map();
    P.forEach(p => { const a = m.get(p.author) || { author: p.author, n: 0, eng: 0, posts: [] }; a.n++; a.eng += p.eng; a.posts.push(p); m.set(p.author, a); });
    return [...m.values()];
  }
  const line = p => `${p.id} | @${p.author} | ${String(p.text).replace(/\s+/g, " ").trim()}`;
  const codebook = () => store.get("codebook", "").split("\n").map(s => s.trim()).filter(Boolean);
  const words = () => { const p = curPair(); return p && p.queries.length ? p.queries : store.get("myWords", []).filter(Boolean); };
  const labels = () => codebook().map(l => l.split(":")[0].trim()).filter(Boolean);

  function wireSaves() {
    $$("[data-save]").forEach(el => {
      const v = store.get("f:" + el.dataset.save, null); if (v !== null) el.value = v;
      el.addEventListener("input", () => store.set("f:" + el.dataset.save, el.value));
    });
  }

  document.addEventListener("DOMContentLoaded", chrome);
  return { $, $$, esc, store, toast, copy, download, toCSV, curCase, curPair, otherPair, needCase, words, readFiles, savePosts, posts, accounts, line, codebook, labels, wireSaves };
})();
