/* eAnalytics 2026 benchmark server (Cloudflare Worker).
   - Holds the API keys as Worker secrets (never in the website or the repo).
   - Runs prompts on the models 4CAT offers, translates prompts and answers.
   - Stores group work and published benchmarks in Workers KV.
   Every write or model call needs the workshop code (secret WORKSHOP_CODE). */

/* Current models (as listed in 4CAT) and older models for comparison.
   /status checks which ones answer, so the site only offers working models. */
const MODELS = {
  "gpt-6-astra": "openai", "gpt-6.1-sol": "openai", "gpt-6.1-terra": "openai", "gpt-6-luna": "openai",
  "gpt-5.2": "openai", "gpt-5": "openai", "gpt-4.1": "openai", "gpt-4o": "openai", "gpt-4o-mini": "openai",
  "gemini-4-carbon": "google", "gemini-4-argon": "google", "gemini-3.8-flash": "google", "gemini-3.5-flash-lite": "google", "gemini-3.1-pro-preview": "google",
  "gemini-3-flash-preview": "google", "gemini-2.5-flash": "google",
  "claude-fable-5-2": "anthropic", "claude-opus-5-5": "anthropic", "claude-sonnet-5-5": "anthropic", "claude-haiku-5-5": "anthropic",
  "claude-opus-4-6": "anthropic", "claude-sonnet-4-5": "anthropic",
  "mistral-large-4": "mistral", "mistral-small-2603": "mistral", "mistral-large-2512": "mistral", "mistral-medium-latest": "mistral", "open-mistral-nemo": "mistral",
  "deepseek-v4-pro": "deepseek", "deepseek-v4-flash": "deepseek", "deepseek-chat": "deepseek", "deepseek-reasoner": "deepseek",
  "grok-4.7": "xai", "grok-4.6": "xai", "grok-4.5": "xai", "grok-4.3": "xai", "grok-4.20-0309-non-reasoning": "xai", "grok-4.20-0309-reasoning": "xai", "grok-3": "xai", "grok-3-mini": "xai",
};
const TRANSLATOR = "claude-haiku-5-5", ALIGNER = "claude-opus-5-5";
/* MAX_TOKENS covers the model's hidden reasoning as well as its answer: current Claude models (and OpenAI's
   reasoning models) think before they answer, and a low cap can end before any answer text is written. */
const MAX_N = 5, MAX_TOKENS = 4000;
/* a short, readable error for the page, with the provider's own message */
const errText = e => "[Error " + ((String(e.message).match(/^\d{3}/) || ["?"])[0]) + ": " + String(e.message).replace(/^\d{3}\s*/, "").replace(/\s+/g, " ").slice(0, 220) + "]";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allow = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ? origin : (env.ALLOWED_ORIGIN || "*");
    const cors = { "Access-Control-Allow-Origin": allow, "Vary": "Origin", "Access-Control-Allow-Methods": "GET,POST,PUT,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,X-Workshop-Code" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
    const url = new URL(req.url), p = url.pathname.replace(/\/+$/, "");
    const authed = req.headers.get("X-Workshop-Code") === env.WORKSHOP_CODE;
    try {
      if (p === "/models" && req.method === "GET") return json({ models: Object.keys(MODELS) });
      if (p === "/status" && req.method === "GET") {
        const cached = await env.BENCH.get("status", "json");
        if (cached && Date.now() - cached.t < 6 * 3600e3 && url.searchParams.get("fresh") !== "1") return json(cached);
        const ids = Object.keys(MODELS), ok = {};
        await Promise.all(ids.map(async m => { try { await callOnce(env, m, "Reply with the word OK.", 16); ok[m] = true; } catch (e) { console.log("status", m, String(e.message).slice(0, 300)); const code = (String(e.message).match(/^\d{3}/) || [])[0]; ok[m] = code || true; }  /* an empty reply to this tiny test still means the model is reachable */ }));
        const st = { t: Date.now(), models: ok };
        await env.BENCH.put("status", JSON.stringify(st));
        return json(st);
      }

      if (p === "/benchmarks" && req.method === "GET") {
        const list = await env.BENCH.list({ prefix: "pub:" });
        const items = await Promise.all(list.keys.map(k => env.BENCH.get(k.name, "json")));
        return json({ benchmarks: items.filter(Boolean).map(b => ({ id: b.id, name: b.name, caseStudy: b.caseStudy, languages: b.languages, metric: b.metric, results: b.results, published: b.published, group: b.group })) });
      }
      if (p.startsWith("/benchmarks/") && req.method === "GET") {
        const b = await env.BENCH.get("pub:" + p.split("/")[2], "json");
        return b ? json(b) : json({ error: "Not found" }, 404);
      }
      if (p.startsWith("/groups/") && req.method === "GET") {
        const g = await env.BENCH.get("grp:" + p.split("/")[2], "json");
        return json(g || {});
      }

      /* feedback form: anyone can send; reading needs the workshop code */
      if (p === "/feedback" && req.method === "POST") {
        const b = await req.json().catch(() => null);
        if (!b || typeof b !== "object") return json({ error: "Empty form" }, 400);
        const clip = (x, n = 4000) => String(x ?? "").slice(0, n);
        const entry = { at: new Date().toISOString(), name: clip(b.name, 200), office: clip(b.office, 200), platforms: Array.isArray(b.platforms) ? b.platforms.slice(0, 20).map(x => clip(x, 300)) : [],
          features: Array.isArray(b.features) ? b.features.slice(0, 30).map(x => clip(x, 500)) : [], tasks: clip(b.tasks), languages: clip(b.languages, 500), missing: clip(b.missing), other: clip(b.other) };
        if (![entry.tasks, entry.missing, entry.other, entry.languages].some(x => x.trim()) && !entry.platforms.length && !entry.features.length) return json({ error: "Empty form" }, 400);
        await env.BENCH.put("fb:" + Date.now() + "-" + Math.random().toString(36).slice(2, 8), JSON.stringify(entry));
        return json({ ok: true });
      }
      if (p === "/feedback" && req.method === "GET") {
        if (!authed) return json({ error: "Wrong or missing workshop code" }, 401);
        const out = []; let cursor;
        do { const l = await env.BENCH.list({ prefix: "fb:", cursor }); out.push(...await Promise.all(l.keys.map(k => env.BENCH.get(k.name, "json")))); cursor = l.list_complete ? null : l.cursor; } while (cursor);
        return json({ feedback: out.filter(Boolean).sort((a, b) => a.at < b.at ? -1 : 1) });
      }

      if (!authed) return json({ error: "Wrong or missing workshop code" }, 401);
      const body = await req.json().catch(() => ({}));

      if (p === "/run" && req.method === "POST") {
        const { model, prompt } = body, n = Math.min(MAX_N, Math.max(1, +body.n || 1));
        if (!MODELS[model]) return json({ error: "Unknown model" }, 400);
        if (!prompt || prompt.length > 4000) return json({ error: "Missing or too long prompt" }, 400);
        const outputs = [];
        for (let i = 0; i < n; i++) outputs.push(await callModel(env, model, prompt).catch(e => { console.log("run", model, e.message); return errText(e); }));
        return json({ model, outputs });
      }
      if (p === "/translate" && req.method === "POST") {
        const { text, to } = body;
        if (!text || !Array.isArray(to) || to.length > 8) return json({ error: "Missing text or languages" }, 400);
        const out = {};
        for (const lang of to) {
          out[lang] = (await callModel(env, TRANSLATOR,
            `Translate the following text into ${lang}. Keep the meaning, tone and any incomplete sentence exactly as it is. Reply with the translation only, nothing else.\n\n${text}`)).trim();
        }
        return json({ translations: out });
      }
      /* side-by-side comparison. The page splits each answer into numbered segments (clauses).
         The model says, for each segment, which segments of the LATER answers carry the same meaning
         (links are made two-way on the page). Long answers are split into batches of segments that run
         in parallel, so every segment is covered; segments the model skips are asked about again. */
      if (p === "/align" && req.method === "POST") {
        const L = "ABCDEF";
        const ans = Array.isArray(body.answers) ? body.answers.slice(0, 6).map(a => ({ lang: String(a.lang || "").slice(0, 40), segs: (Array.isArray(a.segs) ? a.segs : []).slice(0, 400).map(x => String(x).slice(0, 1500)) })) : [];
        if (ans.length < 2 || ans.some(a => !a.segs.length)) return json({ error: "Give at least two answers" }, 400);
        if (ans.reduce((n, a) => n + a.segs.join(" ").length, 0) > 80000) return json({ error: "The answers are too long to compare" }, 400);
        const texts = ans.map((a, i) => `ANSWER ${L[i]} (${a.lang}):\n` + a.segs.map((x, k) => `${L[i]}${k + 1}: ${x}`).join("\n")).join("\n\n");
        const ask = (ids, withSummary) => `You compare answers to the same question written in different languages. Each answer is split into numbered segments.

Compare MEANING, not wording. Two segments match when they carry the same content: the same fact, claim, name, date, action, heading, list item or argument, even if one is a translation, a paraphrase, shorter, longer, or split differently. A segment that matches only part of another still matches if its main content is there. Ignore differences of style and order: a match can sit anywhere in the other answer.
Headings match headings with the same role (for example "Lacunes" and "Lagunas", "Contexte" and "Antecedentes"). Closing notes, caveats and disclaimers match the other answers' closing notes with the same purpose (for example a note that the text is a draft, should be checked by experts, or may be incomplete), even when worded differently.

Examples of matches:
- "Il a nommé un envoyé personnel chargé de rencontrer les parties" and "designó a un enviado que se reunió con ambas partes".
- "This summary is a first draft for expert review" and "Ce résumé est une ébauche qui doit être relue par des experts".
- "He first sought to prevent a clash at sea, then reciprocal restraint" and "pidió a ambas partes que se contuvieran para evitar un enfrentamiento".
Examples of no match:
- "He visited Moscow" and "He visited Washington" (different facts).
- "The talks failed in 2017" and "Las conversaciones concluyeron con un acuerdo en 2017" (they contradict each other: list both on the X line).
- "le texte des Articles 37 à 38" and "el texto de los Artículos 36 a 38" (the same passage with a conflicting number: list it as a match AND both on the X line).

${texts}

TASK: for each of these segments, list the segments of the answers that come AFTER its own answer (a segment of A lists matches in B, C...; a segment of B lists matches in C...) that carry the same meaning. Write "-" when there is none.
Segments to do: ${ids.join(" ")}

Reply in plain text, one line per segment, exactly like this and nothing else:
A1: B1
A2: B2 B3
A3: -
X: <segments that contradict a segment of another answer, including a conflicting date, number or name (list both sides), separated by spaces, or ->${withSummary ? "\nSUMMARY: <one or two sentences in English: what one language says that the others leave out or contradict>" : ""}`;
        const call = async prompt => { let out = "", last;
          for (let attempt = 0; attempt < 3 && !out; attempt++) {
            try { out = await callOnce(env, ALIGNER, prompt, 16000); } catch (e) { last = e; if (!/429|5\d\d|overloaded|reasoning|empty/i.test(e.message)) break; await new Promise(r => setTimeout(r, 1500 * 2 ** attempt)); }
          }
          if (!out) throw last || new Error("No answer"); return out; };
        const m = {}, x = new Set(); let summary = "";
        const VALID = new RegExp(`^[${L.slice(0, ans.length)}]\\d+$`);
        const read = out => out.split("\n").forEach(line => {
          const k = line.match(/^\s*([A-F]\d+|X|SUMMARY)\s*:\s*(.*)$/); if (!k) return;
          if (k[1] === "SUMMARY") { summary = summary || k[2].trim(); return; }
          const ids = (k[2].match(/[A-F]\d+/g) || []).filter(v => VALID.test(v));
          if (k[1] === "X") ids.forEach(v => x.add(v)); else if (VALID.test(k[1])) m[k[1]] = ids.filter(v => v[0] > k[1][0]);
        });
        const todo = ans.slice(0, -1).flatMap((a, i) => a.segs.map((_, k) => L[i] + (k + 1)));
        const batches = []; for (let i = 0; i < todo.length; i += 40) batches.push(todo.slice(i, i + 40));
        (await Promise.all(batches.map((ids, i) => call(ask(ids, i === 0))))).forEach(read);
        const missed = todo.filter(id => !(id in m));
        if (missed.length) read(await call(ask(missed, !summary)));
        return json({ m, x: [...x], summary, model: ALIGNER, missed: todo.filter(id => !(id in m)).length });
      }
      if (p.startsWith("/groups/") && req.method === "PUT") {
        const code = p.split("/")[2];
        if (!/^[a-z0-9-]{4,40}$/i.test(code)) return json({ error: "Bad group code" }, 400);
        const prev = await env.BENCH.get("grp:" + code, "json") || {};
        const next = { ...prev, ...body, grades: { ...(prev.grades || {}), ...(body.grades || {}) }, updated: new Date().toISOString() };
        await env.BENCH.put("grp:" + code, JSON.stringify(next));
        return json(next);
      }
      if (p === "/benchmarks" && req.method === "POST") {
        const id = crypto.randomUUID().slice(0, 8);
        const b = { ...body, id, published: new Date().toISOString() };
        await env.BENCH.put("pub:" + id, JSON.stringify(b));
        return json({ id });
      }
      return json({ error: "Not found" }, 404);
    } catch (e) {
      return json({ error: e.message }, 500);
    }
  },
};

/* Retry when a provider is busy (429) or failing (5xx), with growing waits,
   so 20+ participants running at once do not break the session. */
async function callModel(env, model, prompt) {
  let last;
  for (let attempt = 0; attempt < 4; attempt++) {
    try { return await callOnce(env, model, prompt); }
    catch (e) { last = e; if (!/429|5\d\d|overloaded|rate|timeout/i.test(e.message)) break; await new Promise(r => setTimeout(r, 1500 * 2 ** attempt)); }
  }
  throw last;
}

async function callOnce(env, model, prompt, maxTokens = MAX_TOKENS) {
  const provider = MODELS[model];
  if (provider === "anthropic") {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
      headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model, max_tokens: maxTokens, messages: [{ role: "user", content: prompt }] }) });
    const d = await r.json(); if (!r.ok) throw new Error(r.status + " " + (d.error?.message || ""));
    const text = (d.content || []).map(c => c.type === "text" ? c.text : "").join("");
    if (!text.trim()) throw new Error(d.stop_reason === "refusal" ? "the model declined to answer this prompt (refusal" + (d.stop_details?.category ? ", " + d.stop_details.category : "") + ")"
      : d.stop_reason === "max_tokens" ? "the model used its whole length limit on reasoning before writing an answer" : "empty answer (stop reason: " + d.stop_reason + ")");
    return text;
  }
  if (provider === "google") {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GOOGLE_API_KEY}`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: Math.max(maxTokens, 64) } }) });
    const d = await r.json(); if (!r.ok) throw new Error(r.status + " " + (d.error?.message || ""));
    const text = (d.candidates?.[0]?.content?.parts || []).map(x => x.text || "").join("");
    if (!text.trim()) throw new Error("empty answer (finish reason: " + (d.candidates?.[0]?.finishReason || d.promptFeedback?.blockReason || "unknown") + ")");
    return text;
  }
  /* OpenAI, Mistral and DeepSeek use the same chat-completions format */
  const base = { openai: "https://api.openai.com/v1", mistral: "https://api.mistral.ai/v1", deepseek: "https://api.deepseek.com", xai: "https://api.x.ai/v1" }[provider];
  const key = { openai: env.OPENAI_API_KEY, mistral: env.MISTRAL_API_KEY, deepseek: env.DEEPSEEK_API_KEY, xai: env.GROK_API_KEY || env.XAI_API_KEY }[provider];
  const r = await fetch(base + "/chat/completions", { method: "POST",
    headers: { authorization: "Bearer " + key, "content-type": "application/json" },
    body: JSON.stringify({ model, [provider === "openai" ? "max_completion_tokens" : "max_tokens"]: maxTokens, messages: [{ role: "user", content: prompt }] }) });
  const d = await r.json(); if (!r.ok) throw new Error(r.status + " " + (d.error?.message || ""));
  const text = d.choices?.[0]?.message?.content || "";
  if (!text.trim()) throw new Error(d.choices?.[0]?.finish_reason === "length" ? "the model used its whole length limit on reasoning before writing an answer" : "empty answer (finish reason: " + (d.choices?.[0]?.finish_reason || "unknown") + ")");
  return text;
}
