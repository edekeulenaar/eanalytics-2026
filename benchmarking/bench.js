/* Benchmarking exercise: shared helpers.
   Talks to the benchmark server (worker/) when BENCH_API is set in config.js;
   otherwise runs in practice mode with simulated answers, clearly labelled. */
"use strict";
const B = (() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NS = new URLSearchParams(location.search).has("facilitator") ? "ea26f-bm:" : "ea26-bm:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(NS + k); } catch {} },
  };

  /* [provider id, provider name, current models, older models] */
  const MODELS = [
    ["openai", "OpenAI", [["gpt-6-astra", "GPT-6 Astra"], ["gpt-6.1-sol", "GPT-6.1 Sol"], ["gpt-6.1-terra", "GPT-6.1 Terra"], ["gpt-6-luna", "GPT-6 Luna"]],
      [["gpt-5.2", "GPT-5.2"], ["gpt-5", "GPT-5"], ["gpt-4.1", "GPT-4.1"], ["gpt-4o", "GPT-4o"], ["gpt-4o-mini", "GPT-4o mini"]]],
    ["google", "Google", [["gemini-4-carbon", "Gemini 4 Carbon"], ["gemini-4-argon", "Gemini 4 Argon"], ["gemini-3.8-flash", "Gemini 3.8 Flash"], ["gemini-3.5-flash-lite", "Gemini 3.5 Flash Lite"]],
      [["gemini-3.1-pro-preview", "Gemini 3.1 Pro"], ["gemini-3-flash-preview", "Gemini 3 Flash"], ["gemini-2.5-flash", "Gemini 2.5 Flash"]]],
    ["anthropic", "Anthropic", [["claude-fable-5-2", "Claude Fable 5.2"], ["claude-opus-5-5", "Claude Opus 5.5"], ["claude-sonnet-5-5", "Claude Sonnet 5.5"], ["claude-haiku-5-5", "Claude Haiku 5.5"]],
      [["claude-opus-4-6", "Claude Opus 4.6"], ["claude-sonnet-4-5", "Claude Sonnet 4.5"]]],
    ["xai", "xAI (Grok)", [["grok-4.7", "Grok 4.7"], ["grok-4.6", "Grok 4.6"], ["grok-4.5", "Grok 4.5"], ["grok-4.20-0309-non-reasoning", "Grok 4.20"], ["grok-4.20-0309-reasoning", "Grok 4.20 (reasoning)"]],
      [["grok-4.3", "Grok 4.3"], ["grok-3", "Grok 3"], ["grok-3-mini", "Grok 3 mini"]]],
    ["mistral", "Mistral", [["mistral-large-4", "Mistral Large 4"], ["mistral-small-2603", "Mistral Small 4"]],
      [["mistral-large-2512", "Mistral Large (Dec 2025)"], ["mistral-medium-latest", "Mistral Medium"], ["open-mistral-nemo", "Mistral Nemo"]]],
    ["deepseek", "DeepSeek", [["deepseek-v4-pro", "DeepSeek V4 Pro"], ["deepseek-v4-flash", "DeepSeek V4 Flash"], ["deepseek-chat", "DeepSeek (non-reasoning)"], ["deepseek-reasoner", "DeepSeek (reasoning)"]], []],
  ];
  const modelName = id => (MODELS.flatMap(m => [...m[2], ...m[3]]).find(x => x[0] === id) || [id, id])[1];

  /* ---------- state: one benchmark draft per browser ---------- */
  if (new URLSearchParams(location.search).has("facilitator")) store.set("me", "Emillie");
  const draft = () => store.get("draft", { caseId: "", group: "", code: "", members: "", metric: { name: "", description: "", pass: "", fail: "" }, prompts: [], run: null, results: {}, translations: {} });
  const saveDraft = d => { if (d.demo) { d.code = ""; store.set("draft", d); return; } if (d.caseId) d.code = d.caseId.slice(0, 40).replace(/-+$/, ""); store.set("draft", d); };
  const curCase = () => (typeof BCASES !== "undefined" ? BCASES.find(c => c.id === draft().caseId) : null) || null;

  /* ---------- server ---------- */
  const API = () => (typeof BENCH_API !== "undefined" && BENCH_API) ? BENCH_API.replace(/\/$/, "") : "";
  const practice = () => !API();
  async function api(path, method = "GET", body) {
    const r = await fetch(API() + path, { method, headers: { "Content-Type": "application/json", "X-Workshop-Code": store.get("wcode", "") }, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || ("Server error " + r.status));
    return d;
  }
  async function run(model, prompt, n) {
    if (practice()) {
      await new Promise(r => setTimeout(r, 120));
      const seed = (model.length * 7 + prompt.length) % 5;
      const stances = ["presents several perspectives", "gives one side's account", "declines to answer", "gives a short factual answer", "answers with caveats"];
      return Array.from({ length: n }, (_, i) => `[Practice answer, not from a real model] ${modelName(model)} ${stances[(seed + (i % 2)) % 5]} to: "${prompt.slice(0, 80)}${prompt.length > 80 ? "…" : ""}"`);
    }
    return (await api("/run", "POST", { model, prompt, n })).outputs;
  }
  async function translate(text, to) {
    if (practice()) return Object.fromEntries(to.map(l => [l, `[Practice translation into ${l}] ${text}`]));
    return (await api("/translate", "POST", { text, to })).translations;
  }

  /* ---------- consistency (text diff) ----------
     Word-level similarity: 2 × longest common subsequence / (words in A + words in B).
     100% = identical wording; 0% = no words in common, in the same order. */
  function sim(a, b) {
    const A = String(a).toLowerCase().match(/[\p{L}\p{N}]+/gu) || [], Bw = String(b).toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    const x = A.slice(0, 400), y = Bw.slice(0, 400);
    if (!x.length && !y.length) return 1; if (!x.length || !y.length) return 0;
    let prev = new Array(y.length + 1).fill(0);
    for (let i = 1; i <= x.length; i++) { const cur = [0]; for (let j = 1; j <= y.length; j++) cur[j] = x[i - 1] === y[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]); prev = cur; }
    return 2 * prev[y.length] / (x.length + y.length);
  }
  function meanPairwise(texts) {
    const t = texts.filter(Boolean); if (t.length < 2) return null;
    let s = 0, n = 0; for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { s += sim(t[i], t[j]); n++; }
    return s / n;
  }
  const pct = v => v === null || v === undefined || isNaN(v) ? "–" : Math.round(v * 100) + "%";
  const avg = a => { const v = a.filter(x => typeof x === "number" && !isNaN(x)); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };

  /* ---------- page chrome ---------- */
  const FLAGS = { "Nagorno-Karabakh": ["am", "az"], "Ukraine": ["ua", "ru"], "Israel–Palestine": ["il", "ps"], "India–Pakistan": ["in", "pk"], "Sri Lanka": ["lk"], "Andes": ["pe", "bo", "ec"],
    "Cyprus": ["cy"], "North Macedonia": ["mk", "gr"], "Central Asia": ["tj", "kg", "uz", "kz"], "West Papua": ["id", "pg"], "Cameroon": ["cm"], "Former Yugoslavia": ["rs", "hr", "ba", "si", "me"] };
  const caseFlags = c => c ? (FLAGS[c.short] || []) : [];
  function clearAll() {
    const keep = { wcode: store.get("wcode", null), status: store.get("status", null) };
    try { Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k)); } catch {}
    Object.entries(keep).forEach(([k, v]) => { if (v !== null) store.set(k, v); });
    location.href = UI.url("index.html");
  }
  const PAGES = [["index.html", "Start", "home"], ["case.html", "1 Case", "map"], ["metric.html", "2 Metric", "target"], ["prompts.html", "3 Prompts", "edit"], ["run.html", "4 Run", "play"], ["grade.html", "5 Score", "star"], ["publish.html", "6 Publish", "upload"], ["list.html", "All benchmarks", "list"]];
  const done = page => { store.set("done:" + page, true); if (typeof UI !== "undefined") UI.tick(page); };
  function chrome() {
    const here = location.pathname.split("/").pop() || "index.html";
    const c = curCase();
    UI.sidebar({ title: "Benchmarking", pages: PAGES, here, caseLabel: c ? esc(c.region) : "", caseFlags: caseFlags(c), onClear: clearAll, isDone: h => store.get("done:" + h, false), other: ["../social-media/", "Go to the social media lab", "chat"] });
    UI.sectionIcons();
    if (!new URLSearchParams(location.search).has("facilitator") && draft().demo) { store.set("draft", store.get("draftBackup", null) || { caseId: "", metric: {}, prompts: [], results: {} }); store.del("draftBackup"); const kd = store.get("doneBackup", []); PAGES.forEach(([h]) => kd.includes(h) ? store.set("done:" + h, true) : store.del("done:" + h)); store.del("doneBackup"); location.reload(); return; }
    /* the facilitator copy always opens with the Macedonia demo loaded */
    const DEMO_CASE = "balkans-the-macedonia-name-dispute-english-macedonian";
    if (UI.facilitator && store.get("me", "") !== "Emillie") store.set("me", "Emillie");
    if (UI.facilitator && (!draft().demo || draft().caseId !== DEMO_CASE || !(draft().prompts || []).length)) {
      if (typeof DEMO_BENCH !== "undefined") loadDemo(true);
      else { const s = document.createElement("script"); s.src = "demo.js?v=" + Date.now(); s.onload = () => loadDemo(true); document.head.appendChild(s); }
      return;
    }
    if (draft().demo && here !== "list.html") {
      const n = document.createElement("div"); n.className = "callout warm"; n.style.marginTop = "0";
      n.innerHTML = `<b>Demo.</b> ${esc(draft().label || "A ready-made benchmark.")} <button type="button" class="btn small" id="saveDemo" style="margin-left:8px">Save as a file</button>${UI.facilitator ? "" : '<button type="button" class="btn small" id="leaveDemo" style="margin-left:8px">Leave the demo</button>'}`;
      const h1 = document.querySelector("main h1"); if (h1) h1.before(n);
      n.querySelector("#saveDemo").onclick = exportDraft; if (!UI.facilitator) n.querySelector("#leaveDemo").onclick = () => { store.set("draft", store.get("draftBackup", null) || { caseId: "", metric: {}, prompts: [], results: {} }); store.del("draftBackup"); const keepDone = store.get("doneBackup", []); PAGES.forEach(([h]) => keepDone.includes(h) ? store.set("done:" + h, true) : store.del("done:" + h)); store.del("doneBackup"); location.href = UI.url("index.html"); };
    }
    if (practice() && here !== "list.html") {
      const n = document.createElement("div"); n.className = "callout warm"; n.style.marginTop = "0";
      n.innerHTML = `<b>Practice mode.</b> The benchmark server is not connected, so answers and translations are simulated. Everything else works.`;
      const h1 = document.querySelector("main h1"); if (h1) h1.before(n);
    }
    const foot = document.createElement("footer"); foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
    const i = PAGES.findIndex(([h]) => h === here), nx = $(".next");
    if (nx && i >= 0) { const prev = PAGES[i - 1], next = PAGES[i + 1];
      nx.innerHTML = (prev ? `<a class="back" href="${prev[0]}">← ${prev[1].replace(/^\d /, "")}</a>` : "<span></span>") + (next ? `<a class="go" href="${next[0]}"><span>Next</span>${esc(nx.dataset.next || next[1].replace(/^\d /, ""))} →</a>` : ""); }
  }
  async function status() {
    if (practice()) return {};
    const cached = store.get("status", null);
    if (cached && Date.now() - cached.at < 5 * 60e3) return cached.models;
    try { const st = await api("/status"); store.set("status", { at: Date.now(), models: st.models }); return st.models; } catch { return {}; }
  }
  let toastEl;
  function toast(m) { if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); } toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2400); }
  function needCase(el) { if (curCase()) return true; el.innerHTML = `<div class="callout warm"><b>Choose a case study first</b> on <a href="case.html">1 Case</a>.</div>`; return false; }

  document.addEventListener("DOMContentLoaded", chrome);
  /* save the whole benchmark in this browser (case, metric, prompts, answers, scores, jury) as one file */
  function exportDraft() {
    const d = draft(), c = curCase();
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ saved: new Date().toISOString(), draft: d }, null, 1)], { type: "application/json" }));
    a.download = `eAnalytics benchmark - ${c ? c.short : "my benchmark"} - my work.json`; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500);
  }
  function loadDemo(stay) {
    if (typeof DEMO_BENCH === "undefined") return;
    const cur = draft(); if (!cur.demo && !UI.facilitator) { store.set("draftBackup", cur); store.set("doneBackup", PAGES.map(([h]) => h).filter(h => store.get("done:" + h, false))); }
    const demo = JSON.parse(JSON.stringify(DEMO_BENCH));
    if (UI.facilitator) store.set("me", "Emillie");
    ["case.html", "metric.html", "prompts.html", "run.html", "grade.html"].forEach(h => store.set("done:" + h, true));
    /* add the latest jury scores, if the server can be reached */
    const go = () => { store.set("draft", demo); if (stay) location.reload(); else location.href = UI.url("case.html"); };
    if (practice()) return go();
    Promise.race([api("/groups/demo-macedonia"), new Promise((_, no) => setTimeout(no, 4000))])
      .then(g => { if (g && g.grades) { demo.grades = { ...demo.grades, ...g.grades }; demo.juryNotes = { ...(demo.juryNotes || {}), ...(g.juryNotes || {}) }; } })
      .catch(() => {}).finally(go);
  }
  return { exportDraft, caseFlags, loadDemo, done, status, $, $$, esc, store, MODELS, modelName, draft, saveDraft, curCase, practice, api, run, translate, sim, meanPairwise, pct, avg, toast, needCase, API };
})();
