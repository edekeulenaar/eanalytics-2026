/* Benchmarking exercise: shared helpers.
   Talks to the benchmark server (worker/) when BENCH_API is set in config.js;
   otherwise runs in practice mode with simulated answers, clearly labelled. */
"use strict";
const B = (() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NS = "ea26-bm:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(NS + k); } catch {} },
  };

  const MODELS = [
    ["openai", "OpenAI", [["gpt-6-astra", "GPT-6 Astra"], ["gpt-6.1.sol", "GPT-6.1 Sol"], ["gpt-6.1-terra", "GPT-6.1 Terra"], ["gpt-6-luna", "GPT-6 Luna"]]],
    ["google", "Google", [["gemini-4-carbon", "Gemini 4 Carbon"], ["gemini-4-argon", "Gemini 4 Argon"], ["gemini-3.8-flash", "Gemini 3.8 Flash"], ["gemini-3.5-flash-lite-preview", "Gemini 3.5 Flash Lite"]]],
    ["anthropic", "Anthropic", [["claude-fable-5-2", "Claude Fable 5.2"], ["claude-opus-5-5", "Claude Opus 5.5"], ["claude-sonnet-5-5", "Claude Sonnet 5.5"], ["claude-haiku-5-5", "Claude Haiku 5.5"]]],
    ["mistral", "Mistral", [["mistral-large-4", "Mistral Large 4"], ["mistral-small-2603", "Mistral Small 4"]]],
    ["deepseek", "DeepSeek", [["deepseek-v4-pro", "DeepSeek V4 Pro"], ["deepseek-v4-flash", "DeepSeek V4 Flash"], ["deepseek-chat", "DeepSeek (non-reasoning)"], ["deepseek-reasoner", "DeepSeek (reasoning)"]]],
  ];
  const modelName = id => (MODELS.flatMap(m => m[2]).find(x => x[0] === id) || [id, id])[1];

  /* ---------- state: one benchmark draft per browser ---------- */
  const draft = () => store.get("draft", { caseId: "", group: "", code: "", members: "", metric: { name: "", description: "", pass: "", fail: "" }, prompts: [], run: null, results: {}, translations: {} });
  const saveDraft = d => store.set("draft", d);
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
  const PAGES = [["index.html", "Start"], ["case.html", "1 Case"], ["metric.html", "2 Metric"], ["prompts.html", "3 Prompts"], ["run.html", "4 Run"], ["grade.html", "5 Grade"], ["publish.html", "6 Publish"], ["list.html", "All benchmarks"]];
  function chrome() {
    const here = location.pathname.split("/").pop() || "index.html";
    const top = document.createElement("div");
    top.innerHTML = `<div class="band"></div><div class="top"><div class="in"><a class="brand" href="../">eAnalytics 2026<small>Benchmarking</small></a>
      <nav class="nav" aria-label="Steps">${PAGES.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav></div></div>`;
    document.body.prepend(...top.childNodes);
    if (practice() && here !== "list.html") {
      const n = document.createElement("div"); n.className = "wrap"; n.style.cssText = "padding-top:14px;padding-bottom:0";
      n.innerHTML = `<div class="callout warm" style="margin:0"><b>Practice mode.</b> The benchmark server is not connected yet, so answers and translations are simulated. Everything else works.</div>`;
      document.querySelector(".top").after(n);
    }
    const foot = document.createElement("footer"); foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
    const i = PAGES.findIndex(([h]) => h === here), nx = $(".next");
    if (nx && i >= 0) { const prev = PAGES[i - 1], next = PAGES[i + 1];
      nx.innerHTML = (prev ? `<a class="back" href="${prev[0]}">← ${prev[1].replace(/^\d /, "")}</a>` : "<span></span>") + (next ? `<a class="go" href="${next[0]}"><span>Next</span>${esc(nx.dataset.next || next[1].replace(/^\d /, ""))} →</a>` : ""); }
  }
  let toastEl;
  function toast(m) { if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); } toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2400); }
  function needCase(el) { if (curCase()) return true; el.innerHTML = `<div class="callout warm"><b>Choose a case study first</b> on <a href="case.html">1 Case</a>.</div>`; return false; }

  document.addEventListener("DOMContentLoaded", chrome);
  return { $, $$, esc, store, MODELS, modelName, draft, saveDraft, curCase, practice, api, run, translate, sim, meanPairwise, pct, avg, toast, needCase, API };
})();
