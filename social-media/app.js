/* Social media analysis lab: page logic. */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const { store, toast, copy, download, toCSV, esc } = EA;
  const TBC = '<span class="tbc">tbc</span>';

  const state = {
    caseId: store.get("case", null),
    side: store.get("side", null),
    posts: [],          // normalised posts
    raw: null,          // raw CSV rows awaiting column mapping
    sample: [],
    sampleMethod: null,
    batch: 0,
    agreement: store.get("agreement", null),
  };
  const curCase = () => CASES.find(c => c.id === state.caseId) || null;
  const curPair = () => { const c = curCase(); return c && state.side ? c.pairs.find(p => p.side === state.side) : null; };
  const otherPair = () => { const c = curCase(); return c && state.side ? c.pairs.find(p => p.side !== state.side) : null; };

  /* ---------- generic autosave for [data-save] fields ---------- */
  function wireSaves() {
    $$("[data-save]").forEach(el => {
      const k = "f:" + el.dataset.save;
      const v = store.get(k, null);
      if (v !== null) el.value = v;
      el.addEventListener("input", () => store.set(k, el.value));
      el.addEventListener("change", () => store.set(k, el.value));
    });
  }

  /* =========================================================
     1 · CASE STUDY
     ========================================================= */
  const SHORT = { syria: "Syria", caucasus: "Armenia–Azerbaijan", colombia: "Colombia", sudan: "Sudan", bougainville: "Bougainville", centralasia: "Kyrgyzstan–Tajikistan", afghanistan: "Afghanistan" };

  function renderCaseGrid() {
    $("#caseGrid").innerHTML = CASES.map(c => `
      <button type="button" class="casebtn" data-case="${c.id}" aria-pressed="${c.id === state.caseId}">
        <span class="region">${esc(c.region)}</span>
        <span class="t">${esc(c.title)}</span>
        ${c.status === "draft" ? '<span class="tbc" style="margin-top:6px;display:inline-block">draft</span>' : ""}
      </button>`).join("");
    $$("#caseGrid .casebtn").forEach(b => b.addEventListener("click", () => selectCase(b.dataset.case, true)));
  }

  function selectCase(id, scroll) {
    if (state.caseId !== id) { state.side = null; store.set("side", null); }
    state.caseId = id; store.set("case", id);
    $$("#caseGrid .casebtn").forEach(b => b.setAttribute("aria-pressed", b.dataset.case === id));
    $$("#map .pin").forEach(p => p.classList.toggle("active", p.dataset.case === id));
    $$("#map .land").forEach(p => p.classList.toggle("hl", (curCase()?.countries || []).includes(p.dataset.id)));
    renderCaseDetail();
    renderPlatformCase();
    renderStarters();
    updatePrompts();
    prefillReport();
    if (scroll) $("#caseDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderCaseDetail() {
    const c = curCase(); const el = $("#caseDetail");
    if (!c) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = `
      <h3>${esc(c.title)} ${c.status === "draft" ? TBC : ""}</h3>
      <p>${esc(c.summary)}</p>
      <p><span class="label">Question</span> ${esc(c.focus)}</p>
      <p><span class="label">Actors</span> ${c.actors.map(esc).join(" · ")}</p>
      <div class="pairs">
        ${c.pairs.map(p => `
          <div class="pair">
            <div class="tag">Pair ${p.side}</div>
            <div class="who">${esc(p.who)}</div>
          </div>`).join("")}
      </div>
      ${c.pairNote ? `<p class="small" style="margin-top:10px">${esc(c.pairNote)} ${c.pairNoteTbc ? TBC : ""}</p>` : ""}
      <div class="pickbar">
        <span>Our pair follows:</span>
        ${c.pairs.map(p => `<button type="button" class="btn ${state.side === p.side ? "" : "ghost"} sm" data-side="${p.side}">Pair ${p.side} · ${esc(p.who)}</button>`).join("")}
      </div>`;
    el.querySelectorAll("[data-side]").forEach(b => b.addEventListener("click", () => {
      state.side = b.dataset.side; store.set("side", state.side);
      renderCaseDetail(); renderStarters(); updatePrompts(); prefillReport();
      toast(`You follow Pair ${state.side}. Starter queries are in step 3.`);
    }));
  }

  async function drawMap() {
    const box = $("#map");
    try {
      const world = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json").then(r => { if (!r.ok) throw 0; return r.json(); });
      const land = topojson.feature(world, world.objects.countries);
      land.features = land.features.filter(f => f.id !== "010"); // drop Antarctica
      const W = 960, H = 470;
      const proj = d3.geoNaturalEarth1().fitExtent([[6, 6], [W - 6, H - 6]], land);
      const path = d3.geoPath(proj);
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", "World map with the seven case studies");
      const g = document.createElementNS(ns, "g");
      land.features.forEach(f => {
        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", path(f)); p.setAttribute("class", "land"); p.dataset.id = f.id;
        g.appendChild(p);
      });
      svg.appendChild(g);
      CASES.forEach(c => {
        const [x, y] = proj(c.lonlat);
        const pin = document.createElementNS(ns, "g");
        pin.setAttribute("class", "pin"); pin.dataset.case = c.id;
        pin.setAttribute("tabindex", "0"); pin.setAttribute("role", "button");
        pin.setAttribute("aria-label", c.title);
        const right = !["bougainville", "caucasus", "syria"].includes(c.id);
        const dy = { centralasia: -8, afghanistan: 16, syria: 14, caucasus: -6 }[c.id] ?? 4;
        pin.innerHTML = `<circle class="halo" cx="${x}" cy="${y}" r="13"></circle><circle class="dot" cx="${x}" cy="${y}" r="6.5"></circle>
          <text x="${right ? x + 11 : x - 11}" y="${y + dy}" text-anchor="${right ? "start" : "end"}">${esc(SHORT[c.id])}</text>`;
        const t = document.createElementNS(ns, "title"); t.textContent = c.title; pin.appendChild(t);
        pin.addEventListener("click", () => selectCase(c.id, true));
        pin.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCase(c.id, true); } });
        svg.appendChild(pin);
      });
      box.innerHTML = ""; box.appendChild(svg);
      if (state.caseId) selectCase(state.caseId, false);
    } catch (e) {
      box.innerHTML = '<div class="map-fallback">The map could not load (no internet?). Pick a case study from the list below.</div>';
    }
  }

  /* =========================================================
     2 · PLATFORM
     ========================================================= */
  const DR = { sy: "syria", am: "armenia", az: "azerbaijan", co: "colombia", sd: "sudan", pg: "papua-new-guinea", kg: "kyrgyzstan", tj: "tajikistan", af: "afghanistan" };
  const CN = { sy: "Syria", am: "Armenia", az: "Azerbaijan", co: "Colombia", sd: "Sudan", pg: "Papua New Guinea", kg: "Kyrgyzstan", tj: "Tajikistan", af: "Afghanistan" };

  function renderPlatformCase() {
    const c = curCase(); const el = $("#platformCase");
    if (!c) return;
    const ccs = [c.trends, c.trends2].filter(Boolean);
    el.innerHTML = `
      <h3>Candidates for ${esc(SHORT[c.id])}</h3>
      <div class="platforms">${c.platforms.map(p => `
        <div class="plat"><div class="n">${esc(p.name)} ${p.tbc ? TBC : ""}</div><div>${esc(p.why)}</div></div>`).join("")}
      </div>`;
    $("#trendLinks").innerHTML = ccs.map(cc => `
      <li>${esc(CN[cc])}: <a href="https://www.semrush.com/trending-websites/${cc}/all" target="_blank" rel="noopener">Semrush top websites</a> ·
        <a href="https://datareportal.com/reports/digital-2025-${DR[cc]}" target="_blank" rel="noopener">DataReportal Digital 2025</a></li>`).join("") +
      `<li><a href="https://gs.statcounter.com/social-media-stats" target="_blank" rel="noopener">StatCounter: social media market share</a> (choose the country in the menu)</li>`;
  }

  function renderTools() {
    $("#toolList").innerHTML = PLATFORM_TOOLS.map(p => `
      <div class="plat"><div class="n">${esc(p.name)}</div>
      <div class="tool ${p.ok ? "ok" : "warn"}">${p.ok ? "✓" : "–"} ${esc(p.tool)} ${p.tbc ? TBC : ""}</div></div>`).join("");
  }

  /* =========================================================
     3 · QUERIES
     ========================================================= */
  const xURL = (q, mode = "live") => "https://x.com/search?q=" + encodeURIComponent(q) + "&src=typed_query&f=" + mode;
  const isRTL = s => /[֐-ࣿ]/.test(s);

  function renderStarters() {
    const el = $("#starterQueries"); const c = curCase(); const p = curPair();
    if (!c) return;
    if (!p) { el.innerHTML = '<p class="note">Choose which side your pair follows in step 1.</p>'; return; }
    el.innerHTML = `
      <p>Pair ${p.side} · <strong>${esc(p.who)}</strong> ${p.tbc ? TBC + ' <span class="small">drafted for this site: check with a speaker of the language</span>' : ""}</p>
      <div class="tablewrap"><table>
        <thead><tr><th>Query</th><th>Meaning</th><th></th></tr></thead>
        <tbody>${p.queries.map((q, i) => `
          <tr><td><span class="q" dir="auto">${esc(q)}</span> ${(p.tbcIdx || []).includes(i) ? TBC : ""}</td>
              <td>${esc((p.gloss || [])[i] || "")}</td>
              <td style="white-space:nowrap"><a class="btn ghost sm" href="${xURL(q)}" target="_blank" rel="noopener">Test on X</a>
                  <button type="button" class="btn ghost sm" data-addq="${esc(q)}">Add to log</button></td></tr>`).join("")}
          <tr><td><span class="q" dir="auto">${esc(p.queries.filter(q => !q.startsWith("from:")).slice(-2).map(q => q.includes(" ") ? `"${q}"` : q).join(" "))}</span></td>
              <td>Two terms together: narrower, usually more relevant</td>
              <td style="white-space:nowrap"><a class="btn ghost sm" href="${xURL(p.queries.filter(q => !q.startsWith("from:")).slice(-2).map(q => q.includes(" ") ? `"${q}"` : q).join(" "))}" target="_blank" rel="noopener">Test on X</a></td></tr>
        </tbody></table></div>
      <p class="small">These are starting points. Look at what comes back, then add the words, hashtags and accounts your side actually uses.</p>`;
    el.querySelectorAll("[data-addq]").forEach(b => b.addEventListener("click", () => addQuery({ q: b.dataset.addq })));
  }

  function buildX() {
    const v = id => $("#" + id).value.trim();
    const words = s => s.split(/[\s,]+/).filter(Boolean);
    const parts = [];
    if (v("xb_all")) parts.push(v("xb_all"));
    if (v("xb_phrase")) parts.push(`"${v("xb_phrase")}"`);
    if (v("xb_any")) { const w = words(v("xb_any")); parts.push(w.length > 1 ? "(" + w.join(" OR ") + ")" : w[0]); }
    words(v("xb_none")).forEach(w => parts.push("-" + w));
    if (v("xb_tags")) { const w = words(v("xb_tags")).map(t => t.startsWith("#") ? t : "#" + t); parts.push(w.length > 1 ? "(" + w.join(" OR ") + ")" : w[0]); }
    if (v("xb_from")) { const w = words(v("xb_from")).map(h => "from:" + h.replace(/^@/, "")); parts.push(w.length > 1 ? "(" + w.join(" OR ") + ")" : w[0]); }
    if (v("xb_mention")) { const w = words(v("xb_mention")).map(h => "@" + h.replace(/^@/, "")); parts.push(w.length > 1 ? "(" + w.join(" OR ") + ")" : w[0]); }
    if (v("xb_lang")) parts.push("lang:" + v("xb_lang"));
    if (v("xb_since")) parts.push("since:" + v("xb_since"));
    if (v("xb_until")) parts.push("until:" + v("xb_until"));
    if (v("xb_minfaves")) parts.push("min_faves:" + v("xb_minfaves"));
    if (v("xb_noreplies")) parts.push(v("xb_noreplies"));
    const q = parts.join(" ");
    $("#xbOut").textContent = q || "(your query appears here)";
    $("#xbOut").dir = "auto";
    $("#xbOpen").href = q ? xURL(q, "live") : "#";
    $("#xbOpenTop").href = q ? xURL(q, "top") : "#";
    return q;
  }

  let qlog = store.get("qlog", []);
  const saveQ = () => store.set("qlog", qlog);
  function addQuery(row) {
    qlog.push({ q: "", lang: $("#xb_lang")?.value || "", expect: "", got: "", rel: "", decision: "", ...row });
    saveQ(); renderQTable(); toast("Added to your query log");
  }
  function renderQTable() {
    const tb = $("#qTable tbody");
    if (!qlog.length) { tb.innerHTML = '<tr><td colspan="7" class="small">No queries yet. Add one from the starter queries or the builder.</td></tr>'; return; }
    const sel = (i, k, opts) => `<select data-i="${i}" data-k="${k}">${opts.map(o => `<option ${qlog[i][k] === o ? "selected" : ""}>${o}</option>`).join("")}</select>`;
    tb.innerHTML = qlog.map((r, i) => `<tr>
      <td><input type="text" dir="auto" data-i="${i}" data-k="q" value="${esc(r.q)}" style="min-width:180px"></td>
      <td><input type="text" data-i="${i}" data-k="lang" value="${esc(r.lang)}" style="width:70px"></td>
      <td><textarea data-i="${i}" data-k="expect" style="min-width:170px">${esc(r.expect)}</textarea></td>
      <td><textarea data-i="${i}" data-k="got" style="min-width:170px">${esc(r.got)}</textarea></td>
      <td>${sel(i, "rel", ["", "Mostly relevant", "Mixed", "Mostly noise", "Too few results"])}</td>
      <td>${sel(i, "decision", ["", "Keep", "Refine", "Drop"])}</td>
      <td><button type="button" class="btn ghost sm" data-del="${i}" aria-label="Delete row">✕</button></td></tr>`).join("");
    tb.querySelectorAll("[data-k]").forEach(el => el.addEventListener("input", () => { qlog[el.dataset.i][el.dataset.k] = el.value; saveQ(); }));
    tb.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => { qlog.splice(+b.dataset.del, 1); saveQ(); renderQTable(); }));
  }

  /* =========================================================
     4 · COLLECT checklist
     ========================================================= */
  const CHECK = ["Firefox installed", "Zeeschuimer installed and pinned", "Logged in to the platform", "Capture switched on for that platform only", "Old items cleared", "Collected each kept query", "Exported the .ndjson file"];
  function renderChecklist() {
    const done = store.get("check", {});
    $("#collectChecklist").innerHTML = CHECK.map((t, i) => `<li><label style="font-family:var(--ui);font-size:15px;display:flex;gap:8px;align-items:center;padding:3px 0">
      <input type="checkbox" data-c="${i}" ${done[i] ? "checked" : ""}> ${esc(t)}</label></li>`).join("");
    $$("#collectChecklist input").forEach(cb => cb.addEventListener("change", () => { done[cb.dataset.c] = cb.checked; store.set("check", done); }));
  }

  /* =========================================================
     5 · LOAD + EXPLORE
     ========================================================= */
  const num = v => { if (v === null || v === undefined || v === "") return 0; const n = +String(v).replace(/[, ]/g, ""); return isFinite(n) ? n : 0; };
  const get = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const first = (o, paths) => { for (const p of paths) { const v = get(o, p); if (v !== undefined && v !== null && v !== "") return v; } return undefined; };
  const toISO = v => {
    if (v === undefined || v === null || v === "") return "";
    if (typeof v === "number" || /^\d{9,13}$/.test(String(v))) { const n = +v; return new Date(n < 1e12 ? n * 1000 : n).toISOString(); }
    const d = new Date(v); return isNaN(d) ? String(v) : d.toISOString();
  };

  /* Zeeschuimer NDJSON: one captured item per line, platform data under .data.
     Field paths below cover X's GraphQL tweet objects (old and 2025 layouts),
     TikTok and Instagram. Unknown layouts fall back to common names. */
  function fromZeeschuimer(item) {
    const d = item.data || item;
    const plat = item.source_platform || "";
    let t = d.tweet || d; // X "TweetWithVisibilityResults" wrapper
    if (t.legacy || t.core || /twitter|x\.com/.test(plat)) {
      const L = t.legacy || {};
      const user = get(t, "core.user_results.result") || {};
      const text = first(t, ["note_tweet.note_tweet_results.result.text"]) || L.full_text || "";
      const author = first(user, ["core.screen_name", "legacy.screen_name"]) || "";
      const id = t.rest_id || L.id_str || item.item_id || item.id;
      return { id: String(id || ""), author, text, date: toISO(L.created_at), likes: num(L.favorite_count), reposts: num(L.retweet_count), replies: num(L.reply_count), quotes: num(L.quote_count), views: num(get(t, "views.count")), url: author && id ? `https://x.com/${author}/status/${id}` : "", lang: L.lang || "" };
    }
    if (/tiktok/.test(plat) || d.stats && d.desc !== undefined) {
      const author = get(d, "author.uniqueId") || d.author || "";
      return { id: String(d.id || item.item_id || ""), author, text: d.desc || "", date: toISO(d.createTime), likes: num(get(d, "stats.diggCount")), reposts: num(get(d, "stats.shareCount")), replies: num(get(d, "stats.commentCount")), quotes: 0, views: num(get(d, "stats.playCount")), url: author ? `https://www.tiktok.com/@${author}/video/${d.id}` : "", lang: "" };
    }
    if (/instagram/.test(plat) || d.caption !== undefined && d.user) {
      const author = get(d, "user.username") || "";
      return { id: String(d.id || d.pk || item.item_id || ""), author, text: get(d, "caption.text") || "", date: toISO(d.taken_at), likes: num(d.like_count), reposts: 0, replies: num(d.comment_count), quotes: 0, views: num(d.play_count || d.view_count), url: d.code ? `https://www.instagram.com/p/${d.code}/` : "", lang: "" };
    }
    return {
      id: String(first(d, ["id", "id_str", "item_id"]) || ""), author: String(first(d, ["author", "username", "user.username", "user.screen_name"]) || ""),
      text: String(first(d, ["text", "body", "full_text", "content", "caption", "desc"]) || ""), date: toISO(first(d, ["timestamp", "created_at", "date"])),
      likes: num(first(d, ["likes", "like_count", "favorite_count"])), reposts: num(first(d, ["retweet_count", "shares", "reposts"])), replies: num(first(d, ["reply_count", "replies", "comments"])), quotes: num(d.quote_count), views: num(first(d, ["views", "view_count", "impression_count"])), url: String(d.url || ""), lang: ""
    };
  }

  const FIELDS = [
    ["id", "Post id", ["id", "tweet_id", "item_id", "post_id", "rest_id", "id_str"]],
    ["author", "Author / account", ["author", "username", "screen_name", "user", "author_username", "user_screen_name", "author_name", "account"]],
    ["text", "Text", ["body", "text", "full_text", "content", "tweet", "caption", "desc", "message", "post"]],
    ["date", "Date", ["timestamp", "created_at", "date", "time", "datetime", "published"]],
    ["likes", "Likes", ["like_count", "likes", "favorite_count", "favorites", "reactions", "digg_count"]],
    ["reposts", "Reposts / shares", ["retweet_count", "retweets", "reposts", "shares", "share_count", "repost_count"]],
    ["replies", "Replies / comments", ["reply_count", "replies", "comments", "comment_count"]],
    ["quotes", "Quotes", ["quote_count", "quotes"]],
    ["views", "Views", ["impression_count", "views", "view_count", "play_count", "impressions"]],
    ["url", "Link", ["url", "link", "permalink", "post_url"]],
  ];

  function guessCol(cols, cands) {
    const low = cols.map(c => c.toLowerCase().trim());
    for (const c of cands) { const i = low.indexOf(c); if (i >= 0) return cols[i]; }
    for (const c of cands) { const i = low.findIndex(l => l.includes(c)); if (i >= 0) return cols[i]; }
    return "";
  }

  function showMapping(rows) {
    state.raw = rows;
    const cols = Object.keys(rows[0] || {});
    $("#mapFields").innerHTML = FIELDS.map(([k, label, cands]) => {
      const g = guessCol(cols, cands);
      return `<div><label class="f" for="map_${k}">${label}</label><select id="map_${k}"><option value="">(none)</option>${cols.map(c => `<option ${c === g ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>`;
    }).join("");
    $("#mapping").hidden = false;
    $("#mapping").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function applyMapping() {
    const m = Object.fromEntries(FIELDS.map(([k]) => [k, $("#map_" + k).value]));
    if (!m.text || !m.author) { toast("Choose at least the text and author columns"); return; }
    const posts = state.raw.map((r, i) => ({
      id: String(m.id ? r[m.id] : i + 1), author: String(r[m.author] || "").replace(/^@/, ""), text: String(r[m.text] || ""), date: toISO(m.date ? r[m.date] : ""),
      likes: num(r[m.likes]), reposts: num(r[m.reposts]), replies: num(r[m.replies]), quotes: num(r[m.quotes]), views: num(r[m.views]), url: m.url ? String(r[m.url] || "") : "", lang: ""
    }));
    $("#mapping").hidden = true;
    setPosts(posts);
  }

  async function readFiles(files) {
    let ndjson = [], csvRows = [];
    for (const f of files) {
      const text = await f.text();
      const trimmed = text.trim();
      if (/\.(ndjson|jsonl|json)$/i.test(f.name) || trimmed.startsWith("{") || trimmed.startsWith("[")) {
        if (trimmed.startsWith("[")) { try { ndjson.push(...JSON.parse(trimmed)); } catch { toast("Could not read " + f.name); } }
        else trimmed.split(/\r?\n/).forEach(l => { if (l.trim()) { try { ndjson.push(JSON.parse(l)); } catch {} } });
      } else {
        const res = Papa.parse(text, { header: true, skipEmptyLines: true });
        csvRows.push(...res.data);
      }
    }
    if (ndjson.length) {
      const posts = ndjson.map(fromZeeschuimer).filter(p => p.text || p.author);
      const seen = new Set(); const uniq = posts.filter(p => { const k = p.id || p.text; if (seen.has(k)) return false; seen.add(k); return true; });
      if (posts.length > uniq.length) toast(`Removed ${posts.length - uniq.length} duplicate posts`);
      setPosts(uniq);
    } else if (csvRows.length) showMapping(csvRows);
    else toast("No posts found in that file");
  }

  function setPosts(posts) {
    posts.forEach(p => p.eng = p.likes + p.reposts + p.replies + p.quotes);
    state.posts = posts; state.batch = 0; state.sample = []; store.del("sampleMethod");
    $("#overview").hidden = false;
    renderOverview();
    ["#drawSample", "#copyExpandPosts", "#copyBatch", "#copyActors"].forEach(s => $(s).disabled = false);
    $("#sampleStatus").textContent = `${posts.length.toLocaleString()} posts loaded.`;
    $("#batchStatus").textContent = `${Math.ceil(posts.length / batchSize())} batches`;
    $("#overview").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function actorsAgg() {
    const m = new Map();
    state.posts.forEach(p => {
      const a = m.get(p.author) || { author: p.author, n: 0, eng: 0, posts: [] };
      a.n++; a.eng += p.eng; a.posts.push(p); m.set(p.author, a);
    });
    return [...m.values()];
  }

  function renderOverview() {
    const P = state.posts;
    const actors = actorsAgg();
    const dates = P.map(p => p.date).filter(d => /^\d{4}-/.test(d)).sort();
    const totalEng = P.reduce((s, p) => s + p.eng, 0);
    const top10 = [...actors].sort((a, b) => b.eng - a.eng).slice(0, 10).reduce((s, a) => s + a.eng, 0);
    $("#stats").innerHTML = [
      [P.length.toLocaleString(), "posts"], [actors.length.toLocaleString(), "accounts"],
      [dates.length ? dates[0].slice(0, 10) + " → " + dates[dates.length - 1].slice(0, 10) : "–", "date range"],
      [totalEng.toLocaleString(), "total engagement"],
      [totalEng ? Math.round(100 * top10 / totalEng) + "%" : "–", "engagement from top 10 accounts"]
    ].map(([v, k]) => `<div class="stat"><div class="v" style="${k === "date range" ? "font-size:16px;padding-top:6px" : ""}">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join("");
    $("#engNote").textContent = "Engagement = likes + reposts + replies + quotes (views not included).";
    renderTimeline(dates);
    renderActors();
  }

  function renderTimeline(dates) {
    const el = $("#timeline");
    if (!dates.length) { el.innerHTML = '<p class="small">No dates in this file.</p>'; return; }
    const counts = new Map(); dates.forEach(d => { const k = d.slice(0, 10); counts.set(k, (counts.get(k) || 0) + 1); });
    const start = new Date(dates[0].slice(0, 10)), end = new Date(dates[dates.length - 1].slice(0, 10));
    const days = []; for (let d = new Date(start); d <= end && days.length < 400; d.setUTCDate(d.getUTCDate() + 1)) days.push(d.toISOString().slice(0, 10));
    const max = Math.max(...days.map(d => counts.get(d) || 0));
    const W = 900, H = 120, bw = W / days.length;
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H + 18}" style="width:100%;height:auto;display:block" role="img" aria-label="Posts per day, peak ${max}">
      ${days.map((d, i) => { const h = max ? (counts.get(d) || 0) / max * H : 0; return `<rect x="${i * bw + .5}" y="${H - h}" width="${Math.max(bw - 1, .8)}" height="${h}" fill="#4D97A4"><title>${d}: ${counts.get(d) || 0} posts</title></rect>`; }).join("")}
      <line x1="0" x2="${W}" y1="${H}" y2="${H}" stroke="#9FB7BE"/>
      <text x="0" y="${H + 14}" font-family="Roboto, sans-serif" font-size="11" fill="#5B6970">${days[0]}</text>
      <text x="${W}" y="${H + 14}" text-anchor="end" font-family="Roboto, sans-serif" font-size="11" fill="#5B6970">${days[days.length - 1]}</text>
      <text x="4" y="12" font-family="Roboto, sans-serif" font-size="11" fill="#5B6970">peak ${max}/day</text></svg>`;
  }

  let selActor = null;
  function renderActors() {
    const by = $("#actorSort").value;
    const A = actorsAgg().sort((a, b) => b[by] - a[by]).slice(0, 100);
    const max = Math.max(1, ...A.map(a => a[by]));
    $("#actorTable").innerHTML = `<thead><tr><th>#</th><th>Account</th><th class="num">Posts</th><th class="num">Engagement</th><th class="num">Avg / post</th><th style="width:30%"></th></tr></thead><tbody>` +
      A.map((a, i) => `<tr class="clickable ${a.author === selActor ? "sel" : ""}" data-a="${esc(a.author)}"><td>${i + 1}</td><td>@${esc(a.author)}</td><td class="num">${a.n}</td><td class="num">${a.eng.toLocaleString()}</td><td class="num">${Math.round(a.eng / a.n).toLocaleString()}</td><td><div class="bar" style="width:${100 * a[by] / max}%"></div></td></tr>`).join("") + "</tbody>";
    $$("#actorTable tr[data-a]").forEach(tr => tr.addEventListener("click", () => { selActor = tr.dataset.a; renderActors(); renderActorPosts(); }));
    if (!selActor && A[0]) { selActor = A[0].author; renderActors(); renderActorPosts(); }
  }
  function postRows(list, extra) {
    return `<thead><tr>${extra ? "<th>Why sampled</th>" : ""}<th>Date</th><th>Account</th><th class="text">Text</th><th class="num">Likes</th><th class="num">Reposts</th><th class="num">Replies</th><th class="num">Eng.</th><th></th></tr></thead><tbody>` +
      list.map(p => `<tr>${extra ? `<td class="small">${esc(p._why || "")}</td>` : ""}<td style="white-space:nowrap">${esc((p.date || "").slice(0, 10))}</td><td>@${esc(p.author)}</td><td class="text" dir="auto">${esc(p.text)}</td><td class="num">${p.likes}</td><td class="num">${p.reposts}</td><td class="num">${p.replies}</td><td class="num">${p.eng}</td><td>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">open</a>` : ""}</td></tr>`).join("") + "</tbody>";
  }
  function renderActorPosts() {
    $("#actorName").textContent = selActor ? "@" + selActor : "…";
    const list = state.posts.filter(p => p.author === selActor).sort((a, b) => b.eng - a.eng);
    $("#actorPosts").innerHTML = postRows(list);
  }

  /* =========================================================
     6 · SAMPLE
     ========================================================= */
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(arr, seed) { const a = [...arr], r = rng(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  const EXPLAIN = {
    extremes: "Shows you what travels furthest and what gets ignored. Good for finding dominant narratives, but over-represents loud accounts.",
    actors: "One post from each of the most engaged accounts. Good for mapping who speaks, but each account counts once whatever its volume.",
    random: "Every post has the same chance of being picked. Best for estimating how common a narrative is, but with small samples you will miss rare ones. Same seed = same sample.",
    stratified: "Takes up to n ÷ 10 random posts from each of the 10 most active accounts, so no single account dominates."
  };
  function drawSample() {
    const method = $("#sampleMethod").value, n = Math.max(1, +$("#sampleN").value || 20), seed = +$("#sampleSeed").value || 1;
    const P = state.posts; let out = [];
    const tag = (p, why) => ({ ...p, _why: why });
    if (method === "extremes") {
      const half = Math.ceil(n / 2);
      const desc = [...P].sort((a, b) => b.eng - a.eng);
      const top = desc.slice(0, half).map(p => tag(p, "most engaged"));
      const ids = new Set(top.map(p => p.id));
      const bottom = [...P].sort((a, b) => a.eng - b.eng).filter(p => !ids.has(p.id)).slice(0, n - half).map(p => tag(p, "least engaged"));
      out = [...top, ...bottom];
    } else if (method === "actors") {
      out = actorsAgg().sort((a, b) => b.eng - a.eng).slice(0, n).map(a => tag([...a.posts].sort((x, y) => y.eng - x.eng)[0], "top post of top account"));
    } else if (method === "random") {
      out = shuffle(P, seed).slice(0, n).map(p => tag(p, "random"));
    } else {
      const k = Math.max(1, Math.ceil(n / 10));
      actorsAgg().sort((a, b) => b.n - a.n).slice(0, 10).forEach(a => out.push(...shuffle(a.posts, seed).slice(0, k).map(p => tag(p, "stratified: @" + a.author))));
    }
    state.sample = out; state.sampleMethod = $("#sampleMethod").selectedOptions[0].text + ` (n=${out.length}${["random", "stratified"].includes(method) ? ", seed " + seed : ""})`;
    store.set("sampleMethod", state.sampleMethod);
    $("#sampleTable").innerHTML = postRows(out, true);
    $("#dlSample").disabled = !out.length;
    $("#sampleStatus").textContent = `${out.length} posts sampled from ${P.length.toLocaleString()}.`;
  }
  function downloadSample() {
    const rows = state.sample.map(p => ({ id: p.id, url: p.url, author: p.author, date: p.date, engagement: p.eng, sample_reason: p._why, text: p.text, narrative: "", stance: "", evidence: "", actor_type: "", notes: "" }));
    download("coding-sheet.csv", toCSV(rows), "text/csv");
  }

  /* =========================================================
     7 · PROMPTS
     ========================================================= */
  const postLine = p => `${p.id} | @${p.author} | ${p.text.replace(/\s+/g, " ").trim()}`;
  const batchSize = () => Math.max(5, +$("#batchSize").value || 50);

  function updatePrompts() {
    const c = curCase(), p = curPair(), o = otherPair();
    const caseT = c ? c.title : "[your case study]";
    const who = p ? p.who : "[the side you follow]";
    const other = o ? o.who : "[the other side]";
    const code = ($("#codebook").value.trim() || "[paste your codebook: one label: definition per line]");
    $("#pExpand").textContent =
`You are helping a UN analyst study online discourse about: ${caseT}.
The analyst follows: ${who}.

Below is a draft codebook of narratives, written after reading a small sample of posts by hand, and then a further set of posts.

1. Suggest up to 8 narratives, stances or arguments in these posts that the codebook does not cover. For each give: a short snake_case label, a one-sentence definition, and two example post ids with a short quote from each.
2. Point out codebook labels that overlap or are unclear, and suggest how to fix them.

Use only the text given. Do not invent posts, quotes or accounts. Answer in English; translate quotes into English in brackets.

CODEBOOK
${code}

POSTS (id | account | text)
[paste posts here]`;

    $("#pClassify").textContent =
`Classify each post below about "${caseT}" using ONLY this codebook.

CODEBOOK
${code}

For every post, return one CSV row with these columns:
id,narrative,stance,evidence,confidence

- narrative: exactly one codebook label; use "other" if none fits
- stance towards ${other}: hostile, neutral, conciliatory or unclear
- evidence: a short verbatim quote (at most 15 words) from the post that supports the label, with an English translation in brackets if it is not in English
- confidence: high, medium or low

Return a row for every post, in the same order. Do not add commentary. Output only the CSV, with a header row.

POSTS (id | account | text)
[paste a batch of posts here]`;

    $("#pActors").textContent =
`Below are the most active and most engaged accounts in a dataset about "${caseT}", each with some of their posts.

For each account return one CSV row:
account,actor_type,main_narratives,notes

- actor_type: one of government or official; politician or party; media outlet; journalist; activist or civil society; armed group or affiliate; diaspora; anonymous or unclear; other
- main_narratives: the codebook labels this account uses most, separated by ;
- notes: one short sentence on why you chose this actor type

Judge only from the handle and the posts given. If you cannot tell, write "unclear". Do not guess a real person's identity.

CODEBOOK
${code}

ACCOUNTS AND POSTS
[paste accounts here]`;

    $("#pViz").textContent =
`I have a CSV of classified social media posts about "${caseT}" with the columns:
id, account, date, engagement, narrative, stance, actor_type

Suggest three charts that answer:
1. Which narratives dominate, by number of posts and by engagement?
2. Which actor types drive each narrative?
3. How do narratives change over time?

For each chart give the chart type and step-by-step instructions for making it in Excel or Google Sheets with a pivot table. If I ask, also give Python code using pandas and matplotlib. Every chart must state the number of posts it is based on, and label both axes.`;
  }

  function copyBatch() {
    const size = batchSize(); const total = Math.ceil(state.posts.length / size);
    if (state.batch >= total) state.batch = 0;
    const slice = state.posts.slice(state.batch * size, (state.batch + 1) * size);
    copy(slice.map(postLine).join("\n"));
    state.batch++;
    $("#batchStatus").textContent = `Batch ${state.batch} of ${total} copied` + (state.batch >= total ? " (last one; next click starts again)" : "");
  }
  function copyActors() {
    const A = actorsAgg().sort((a, b) => b.eng - a.eng).slice(0, 30);
    copy(A.map(a => `@${a.author} (${a.n} posts, engagement ${a.eng})\n` + [...a.posts].sort((x, y) => y.eng - x.eng).slice(0, 3).map(p => "  - " + p.text.replace(/\s+/g, " ").trim()).join("\n")).join("\n\n"));
  }

  /* =========================================================
     8 · AGREEMENT
     ========================================================= */
  let agreeRows = [];
  function loadAgree(file) {
    file.text().then(text => {
      const res = Papa.parse(text, { header: true, skipEmptyLines: true });
      agreeRows = res.data; const cols = res.meta.fields || [];
      const opts = sel => cols.map(c => `<option ${c === sel ? "selected" : ""}>${esc(c)}</option>`).join("");
      const gA = guessCol(cols, ["manual", "human", "my_label", "narrative_manual", "narrative"]);
      const gB = guessCol(cols, ["llm", "model", "gpt", "narrative_llm", "ai"]);
      $("#agreeA").innerHTML = opts(gA); $("#agreeB").innerHTML = opts(gB && gB !== gA ? gB : cols[1]);
      ["#agreeA", "#agreeB", "#agreeRun"].forEach(s => $(s).disabled = false);
      toast(`${agreeRows.length} rows loaded`);
    });
  }
  function runAgree() {
    const a = $("#agreeA").value, b = $("#agreeB").value;
    const norm = v => String(v ?? "").trim().toLowerCase();
    const pairs = agreeRows.map(r => [norm(r[a]), norm(r[b]), r]).filter(([x, y]) => x && y);
    const n = pairs.length;
    if (!n) { $("#agreeOut").innerHTML = '<p class="small">No rows where both columns have a label.</p>'; return; }
    const labels = [...new Set(pairs.flatMap(([x, y]) => [x, y]))].sort();
    const agree = pairs.filter(([x, y]) => x === y).length;
    const po = agree / n;
    const pe = labels.reduce((s, l) => s + (pairs.filter(([x]) => x === l).length / n) * (pairs.filter(([, y]) => y === l).length / n), 0);
    const kappa = pe === 1 ? 1 : (po - pe) / (1 - pe);
    const kTxt = kappa < 0.2 ? "slight" : kappa < 0.4 ? "fair" : kappa < 0.6 ? "moderate" : kappa < 0.8 ? "substantial" : "almost perfect";
    state.agreement = { n, pct: Math.round(po * 100), kappa: +kappa.toFixed(2), kTxt };
    store.set("agreement", state.agreement);
    const idCol = Object.keys(agreeRows[0] || {}).find(c => c.toLowerCase() === "id");
    const dis = pairs.filter(([x, y]) => x !== y).slice(0, 15);
    $("#agreeOut").innerHTML = `
      <div class="stats">
        <div class="stat"><div class="v">${n}</div><div class="k">posts compared</div></div>
        <div class="stat"><div class="v">${Math.round(po * 100)}%</div><div class="k">same label</div></div>
        <div class="stat"><div class="v">${kappa.toFixed(2)}</div><div class="k">Cohen's kappa (${kTxt})</div></div>
      </div>
      <p class="small">Kappa corrects for agreement you would get by chance. As a rough guide, below 0.4 means the LLM's labels should not be relied on without more human checking; above 0.6 is usually considered good. With fewer than about 50 posts, treat these numbers as indicative only.</p>
      <h4>Where you agree and disagree (rows: you, columns: LLM)</h4>
      <div class="tablewrap"><table><thead><tr><th></th>${labels.map(l => `<th class="num">${esc(l)}</th>`).join("")}</tr></thead><tbody>
        ${labels.map(r => `<tr><th>${esc(r)}</th>${labels.map(c => { const v = pairs.filter(([x, y]) => x === r && y === c).length; return `<td class="num" style="${r === c && v ? "background:#E3F3F6;font-weight:600" : v ? "background:#FBEDE8" : ""}">${v || ""}</td>`; }).join("")}</tr>`).join("")}
      </tbody></table></div>
      ${dis.length ? `<h4>Disagreements to read again</h4><div class="tablewrap"><table><thead><tr>${idCol ? "<th>id</th>" : ""}<th>You</th><th>LLM</th></tr></thead><tbody>${dis.map(([x, y, r]) => `<tr>${idCol ? `<td>${esc(r[idCol])}</td>` : ""}<td>${esc(x)}</td><td>${esc(y)}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
    prefillReport(true);
  }

  /* =========================================================
     9 · REPORT
     ========================================================= */
  function prefillReport(agreementOnly) {
    const c = curCase(), p = curPair();
    if (!agreementOnly) {
      const auto = (id, val) => {
        const el = $("#" + id), prev = store.get("auto:" + id, null);
        if (!el.value || el.value === prev) { el.value = val; store.set("f:" + id, val); store.set("auto:" + id, val); }
      };
      if (c) { auto("r_title", c.title + (p ? " · " + p.who : "")); auto("r_question", c.focus); }
    }
    const ag = state.agreement;
    if (ag && !$("#r_llm").value) { $("#r_llm").value = `On ${ag.n} posts coded by both of us and the LLM, labels matched ${ag.pct}% of the time (Cohen's kappa ${ag.kappa}, ${ag.kTxt}). `; store.set("f:r_llm", $("#r_llm").value); }
    if (!agreementOnly && $("#platWhy").value && !$("#r_platform").value) { $("#r_platform").value = $("#platWhy").value; store.set("f:r_platform", $("#platWhy").value); }
  }

  function buildReport() {
    const c = curCase(), p = curPair();
    const v = id => $("#" + id).value.trim();
    const P = state.posts;
    const dates = P.map(x => x.date).filter(d => /^\d{4}-/.test(d)).sort();
    const kept = qlog.filter(q => q.q && q.decision !== "Drop");
    const lines = [
      `# ${v("r_title") || "Social media assessment"}`,
      "",
      v("r_authors") ? `*${v("r_authors")}* · ` + new Date().toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
      "",
      "## Question",
      v("r_question") || "_(not filled in)_",
      "",
      "## Case and scope",
      c ? `- **Case:** ${c.title}` : "- **Case:** _(not chosen)_",
      p ? `- **Side followed:** Pair ${p.side}, ${p.who}` : "",
      `- **Platform:** ${$("#platChoice").value}${v("platWhy") ? ". " + v("platWhy") : ""}`,
      "",
      "## Data",
      kept.length ? "| Query | Language | Relevance | Decision |\n|---|---|---|---|\n" + kept.map(q => `| \`${q.q}\` | ${q.lang || ""} | ${q.rel || ""} | ${q.decision || ""} |`).join("\n") : "_(no queries logged)_",
      "",
      P.length ? `- **Dataset:** ${P.length.toLocaleString()} posts from ${actorsAgg().length.toLocaleString()} accounts${dates.length ? `, ${dates[0].slice(0, 10)} to ${dates[dates.length - 1].slice(0, 10)}` : ""}.` : "",
      v("collectNotes") ? `- **Collection notes:** ${v("collectNotes").replace(/\n+/g, " ")}` : "",
      `- **Sampling:** ${store.get("sampleMethod", null) || "_(not recorded)_"}`,
      "",
      "## Codebook",
      v("codebook") ? v("codebook").split("\n").filter(Boolean).map(l => "- " + l).join("\n") : "_(not filled in)_",
      "",
      "## Key findings",
      v("r_findings") || "_(not filled in)_",
      "",
      "## Verification",
      state.agreement ? `- Human–LLM agreement: ${state.agreement.pct}% on ${state.agreement.n} posts, Cohen's kappa ${state.agreement.kappa} (${state.agreement.kTxt}).` : "- Human–LLM agreement: _(not measured)_",
      v("verifyNotes") ? `- Group feedback: ${v("verifyNotes").replace(/\n+/g, " ")}` : "",
      "",
      "## Statement of uncertainty",
      `**Overall confidence: ${v("r_conf") || "_(not chosen)_"}.** ${v("r_confwhy")}`,
      "",
      `- **Representativeness:** ${v("r_repr") || "_(not filled in)_"}`,
      `- **Platform effects:** ${v("r_platform") || "_(not filled in)_"}`,
      `- **Query limits:** ${v("r_queries") || "_(not filled in)_"}`,
      `- **Classification error:** ${v("r_llm") || "_(not filled in)_"}`,
      "",
      "These findings describe the posts collected with the queries above, on one platform, in one period. They are not a measure of public opinion in the country as a whole.",
      "",
      "## What would increase confidence",
      v("r_next") || "_(not filled in)_",
      ""
    ];
    const md = lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
    const out = $("#reportOut"); out.hidden = false; out.textContent = md;
    $("#copyReport").disabled = $("#dlReport").disabled = false;
    return md;
  }

  /* =========================================================
     WIRING
     ========================================================= */
  function init() {
    wireSaves();
    renderCaseGrid(); renderCaseDetail(); renderTools(); renderChecklist(); renderQTable();
    if (state.caseId) { renderPlatformCase(); renderStarters(); }
    drawMap();
    updatePrompts();
    EA.wireCopyButtons(); EA.stepSpy();

    $$("#xBuilder input, #xBuilder select").forEach(el => el.addEventListener("input", buildX));
    buildX();
    $("#xbAdd").addEventListener("click", () => { const q = buildX(); if (!q) return toast("Build a query first"); addQuery({ q, lang: $("#xb_lang").value }); });
    $("#qAdd").addEventListener("click", () => addQuery({}));
    $("#qExport").addEventListener("click", () => download("query-log.csv", toCSV(qlog, ["q", "lang", "expect", "got", "rel", "decision"]), "text/csv"));

    const drop = $("#drop");
    ["dragenter", "dragover"].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add("drag"); }));
    ["dragleave", "drop"].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove("drag"); }));
    drop.addEventListener("drop", ev => readFiles([...ev.dataTransfer.files]));
    $("#fileIn").addEventListener("change", ev => { readFiles([...ev.target.files]); ev.target.value = ""; });
    $("#loadDemo").addEventListener("click", () => { setPosts(makeDemoData()); toast("Demo data loaded (fictional)"); });
    $("#applyMap").addEventListener("click", applyMapping);
    $("#actorSort").addEventListener("change", renderActors);
    $("#dlClean").addEventListener("click", () => download("dataset.csv", toCSV(state.posts, ["id", "author", "date", "text", "likes", "reposts", "replies", "quotes", "views", "eng", "url"]), "text/csv"));

    const explain = () => $("#sampleExplain").textContent = EXPLAIN[$("#sampleMethod").value];
    $("#sampleMethod").addEventListener("change", explain); explain();
    $("#drawSample").addEventListener("click", drawSample);
    $("#dlSample").addEventListener("click", downloadSample);
    $("#codebook").addEventListener("input", updatePrompts);
    $("#copyExpandPosts").addEventListener("click", () => copy(shuffle(state.posts, +$("#sampleSeed").value || 1).slice(0, 100).map(postLine).join("\n")));
    $("#copyBatch").addEventListener("click", copyBatch);
    $("#batchSize").addEventListener("input", () => { state.batch = 0; if (state.posts.length) $("#batchStatus").textContent = `${Math.ceil(state.posts.length / batchSize())} batches`; });
    $("#copyActors").addEventListener("click", copyActors);

    $("#agreeFile").addEventListener("change", ev => { if (ev.target.files[0]) loadAgree(ev.target.files[0]); ev.target.value = ""; });
    $("#agreeRun").addEventListener("click", runAgree);

    $("#buildReport").addEventListener("click", buildReport);
    $("#copyReport").addEventListener("click", () => copy(buildReport()));
    $("#dlReport").addEventListener("click", () => download("assessment.md", buildReport(), "text/markdown"));
    prefillReport();

    $("#resetAll").addEventListener("click", () => {
      if (!confirm("Clear your case choice, queries, notes and report on this page?")) return;
      Object.keys(localStorage).filter(k => k.startsWith("ea2026:")).forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }
  init();
})();
