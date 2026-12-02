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
const TRANSLATOR = "claude-haiku-5-5", ALIGNER = "claude-sonnet-5-5";
const MAX_N = 5, MAX_TOKENS = 700;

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
        await Promise.all(ids.map(async m => { try { await callOnce(env, m, "Reply with the word OK.", 16); ok[m] = true; } catch (e) { console.log("status", m, String(e.message).slice(0, 300)); ok[m] = (String(e.message).match(/^\d{3}/) || ["error"])[0]; } }));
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
        for (let i = 0; i < n; i++) outputs.push(await callModel(env, model, prompt).catch(e => "[Error " + ((String(e.message).match(/^\d{3}/) || ["?"])[0]) + ": this model did not answer]"));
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
      /* side-by-side comparison: which phrases of each answer say the same thing as the other answers, whatever the language */
      if (p === "/align" && req.method === "POST") {
        const texts = Array.isArray(body.texts) ? body.texts.slice(0, 6).map(t => ({ lang: String(t.lang || "").slice(0, 40), text: String(t.text || "").slice(0, 3000) })) : [];
        if (texts.length < 2 || texts.some(t => !t.text.trim())) return json({ error: "Give at least two answers" }, 400);
        const prompt = `Below are ${texts.length} answers to the same question, each in a different language. Compare their content, whatever the language.

Compare MEANING, not wording. A sentence and its translation or paraphrase are the same content. Synonyms, reordered sentences, different grammar and different scripts still count as the same content. Headings, names and dates count too.

Split each answer into short phrases (1 to 12 words) that together cover the WHOLE answer. For every phrase that expresses content also found in at least one other answer, give it an id: phrases with the same meaning get the same id in every answer where they appear. Most of two answers to the same question usually overlap, so be generous. Leave out only the phrases whose content no other answer has, or that contradict the other answers.

Copy each phrase exactly as written in that answer, with the same accents, script and spelling. Leave out markdown symbols such as #, * and |.

Reply with JSON only, no other text, in this form:
{"answers":[{"lang":"<language>","same":[{"id":1,"text":"<exact phrase>"}]}],"summary":"<one or two sentences in English on what is missing, added or different between the languages>"}

` + texts.map((t, i) => `ANSWER ${i + 1} (${t.lang}):\n${t.text}`).join("\n\n");
        let out = "", last;
        for (let attempt = 0; attempt < 3 && !out; attempt++) {
          try { out = await callOnce(env, ALIGNER, prompt, 8000); } catch (e) { last = e; if (!/429|5\d\d|overloaded/i.test(e.message)) break; await new Promise(r => setTimeout(r, 1500 * 2 ** attempt)); }
        }
        if (!out) throw last || new Error("No answer");
        const m = out.match(/\{[\s\S]*\}/);
        try { return json(JSON.parse(m ? m[0] : out)); } catch { return json({ error: "The comparison could not be read. Try again." }, 502); }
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
    return d.content.map(c => c.text || "").join("");
  }
  if (provider === "google") {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GOOGLE_API_KEY}`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: Math.max(maxTokens, 64) } }) });
    const d = await r.json(); if (!r.ok) throw new Error(r.status + " " + (d.error?.message || ""));
    return (d.candidates?.[0]?.content?.parts || []).map(x => x.text || "").join("");
  }
  /* OpenAI, Mistral and DeepSeek use the same chat-completions format */
  const base = { openai: "https://api.openai.com/v1", mistral: "https://api.mistral.ai/v1", deepseek: "https://api.deepseek.com", xai: "https://api.x.ai/v1" }[provider];
  const key = { openai: env.OPENAI_API_KEY, mistral: env.MISTRAL_API_KEY, deepseek: env.DEEPSEEK_API_KEY, xai: env.GROK_API_KEY || env.XAI_API_KEY }[provider];
  const r = await fetch(base + "/chat/completions", { method: "POST",
    headers: { authorization: "Bearer " + key, "content-type": "application/json" },
    body: JSON.stringify({ model, [provider === "openai" ? "max_completion_tokens" : "max_tokens"]: maxTokens, messages: [{ role: "user", content: prompt }] }) });
  const d = await r.json(); if (!r.ok) throw new Error(r.status + " " + (d.error?.message || ""));
  return d.choices?.[0]?.message?.content || "";
}
