/* Side-by-side comparison of answers, shared by the Good Office and benchmarking exercises.
   The page splits each answer into clauses. The benchmark server (/align) asks a language model which clauses
   of the other answers carry the same meaning. Green: the other answer says the same thing. Red: it does not say it.
   Purple: the answers contradict each other.
   CMP.draw(box, items, result, onRedo) draws it; items are [{title, lang, text}].
   CMP.request(api, items) asks the server; api(path, method, body) is the exercise's own server call. */
const CMP = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const css = `
.cmpbox { margin-top: 6px; padding-top: 6px; }
.qhelp { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid var(--rule-2); color: var(--ink-3, #566166); font: 600 13px/1 var(--display); cursor: help; background: var(--surface); }
.qhelp .tipbox { display: none; position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); width: min(340px, 80vw); padding: 10px 12px; border-radius: 8px; background: #1B2326; color: #fff; font: 400 14px/1.45 var(--body, inherit); text-align: left; z-index: 20; box-shadow: 0 4px 14px rgba(0,0,0,.18); }
.qhelp:hover .tipbox, .qhelp:focus .tipbox { display: block; }
.cmp { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-top: 8px; }
.cmp .col { position: relative; border: 1px solid var(--rule); border-radius: 10px; padding: 10px 12px; font-size: 15px; line-height: 1.6; white-space: pre-wrap; max-height: 460px; overflow: auto; background: var(--surface); }
.cmp .col h4 { margin: 0 0 6px; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; white-space: normal; }
.seg-g, .seg-p, .seg-x { border-radius: 3px; padding: 1px 0; -webkit-box-decoration-break: clone; box-decoration-break: clone; cursor: default; }
.seg-g, .key2 button.seg-g { background: rgba(47,125,79,.22); color: #1A5234; }
.seg-p, .key2 button.seg-p { background: rgba(179,38,30,.14); color: #8F1D17; }
.seg-x, .key2 button.seg-x { background: rgba(124,77,180,.18); color: #4E2A84; }
.seg-g.hl, .seg-p.hl, .seg-x.hl { outline: 2px solid #1B2326; }
.key2 { font-size: 14px; display: flex; gap: 10px 14px; flex-wrap: wrap; align-items: center; }
.key2 button { background: none; border: 0; padding: 0; color: var(--deep); text-decoration: underline; cursor: pointer; font: inherit; }
.key2 button[data-f] { border: 0; font: inherit; cursor: pointer; text-decoration: none; padding: 2px 8px; border-radius: 3px; }
.key2 button[data-f][aria-pressed="true"] { outline: 2px solid #1B2326; }
.key2 button[data-f].off { opacity: .4; }
.cmppick { display: flex; flex-wrap: wrap; align-items: center; gap: 8px;  margin-top: 24px; }
.cmppick .cmpt { font-weight: 600; color: var(--ink); margin-right: 2px; }
.cmppick .qhelp { margin-right: 6px; }
.cmppick select { width: auto; max-width: 185px; font-family: var(--body) !important; font-size: 15px; padding: 4px 8px; border-radius: 8px; }
.cmppick .lnkbtn { background: none; border: 0; padding: 0 2px; color: var(--deep); text-decoration: underline; cursor: pointer; font: 500 15px var(--body); }
.cmp.filtered [data-seg]:not(.on) { background: none; color: var(--ink-3, #6B7478); opacity: .35; text-decoration: none; }`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const HELP = "The page splits each answer into clauses. A language model (Claude Opus 5.5) on the workshop server reads the answers and says, for each clause, whether the other answer says the same thing (the same substance or meaning, whatever the wording, language or place in the answer), does not say it, or contradicts it. Green: says the same thing. Red: the other answer does not say this. Purple: the answers contradict each other, for example a different date, number or name. With more than two answers, a clause is green only if every other answer says the same thing. Click a colour in the legend to show only those clauses; click more colours to add them, or Show all to go back. Hover over a clause to scroll the other answers to its match. The model can miss or misjudge matches, so read the answers too.";
  const help = () => `<span class="qhelp" tabindex="0" aria-label="How the comparison works">?<span class="tipbox">${HELP}</span></span>`;

  /* split an answer into clauses: sentences, cut again at commas, semicolons and colons outside brackets when both parts are long enough */
  const clean = t => String(t).normalize("NFC").replace(/^#{1,6}\s*/gm, "").replace(/\*\*|__/g, "");
  function segment(text) {
    const t = clean(text), cjk = /[぀-ヿ一-鿿]/.test(t), MIN = cjk ? 10 : 30, cuts = [0];
    let depth = 0, last = 0;
    for (let i = 0; i < t.length; i++) {
      const ch = t[i], nx = t[i + 1] || "";
      if ("([{（".includes(ch)) depth++; else if (")]}）".includes(ch)) depth = Math.max(0, depth - 1);
      let cut = 0;
      if (ch === "\n") cut = i + 1;
      else if ("。！？؟".includes(ch)) cut = i + 1;
      else if (".!?".includes(ch) && (nx === " " || nx === "\n" || nx === "")) cut = i + 1;
      else if (depth === 0 && ",;:،，；：".includes(ch) && (nx === " " || cjk)) { const rest = t.slice(i + 1).search(/[,;:،，；：.!?。！？؟\n]/); if (i + 1 - last >= MIN && (rest < 0 ? t.length - i : rest) >= MIN) cut = i + 1; }
      if (cut) { cuts.push(cut); last = cut; }
    }
    cuts.push(t.length);
    const segs = [];
    for (let k = 0; k < cuts.length - 1; k++) { const s0 = cuts[k], s1 = cuts[k + 1], body = t.slice(s0, s1); if (/[\p{L}\p{N}]/u.test(body)) segs.push({ s: s0, e: s1, text: body.trim() }); }  /* separators such as --- and empty lines stay uncoded */
    /* paragraphs are blocks between blank lines (or between lines, if the answer has no blank lines) */
    const br = /\n\s*\n/.test(t) ? /\n\s*\n/g : /\n/g, starts = [0]; let mm; while ((mm = br.exec(t))) starts.push(mm.index + mm[0].length);
    let pi = -1, prev = -1, ci = 0;
    segs.forEach(sg => { let p = 0; while (p + 1 < starts.length && starts[p + 1] <= sg.s) p++; if (p !== prev) { pi++; prev = p; ci = 0; } sg.p = pi; sg.c = ci++; });
    return { t, segs };
  }

  const sig = items => items.map(x => x.title + ":" + x.text.length + ":" + x.text.slice(0, 40) + ":" + x.text.slice(-40)).join("|");
  async function request(api, items) {
    return api("/align", "POST", { answers: items.map(x => ({ lang: x.label || x.title, segs: segment(x.text).segs.map(s => s.text) })) });
  }

  /* colour of a clause: green when every other answer says the same thing, purple when an answer does not say it, red when they contradict each other */
  const TXT = { "seg-g": "The other answer says the same thing", "seg-p": "The other answer does not say this", "seg-x": "The answers contradict each other here" };
  function draw(box, items, r, onRedo) {
    const L = "ABCDEF", S = items.map(x => segment(x.text)), M = (r && r.m) || {}, X = new Set((r && r.x) || []);
    const seg = id => (S[L.indexOf(id[0])] || { segs: [] }).segs[+id.slice(1) - 1];
    /* matches go both ways: if A2 matches B3, B3 matches A2 */
    const link = {}; const add = (a, b) => { (link[a] = link[a] || new Set()).add(b); };
    Object.entries(M).forEach(([a, bs]) => (bs || []).forEach(b => { if (a[0] !== b[0] && seg(a) && seg(b)) { add(a, b); add(b, a); } }));
    const cols = items.map((it, i) => {
      const { t, segs } = S[i]; let out = "", pos = 0;
      segs.forEach((sg, k) => {
        const id = L[i] + (k + 1);
        const others = new Set([...(link[id] || [])].map(x => x[0]));
        const cls = X.has(id) ? "seg-x" : others.size >= items.length - 1 ? "seg-g" : "seg-p";
        const lead = t.slice(sg.s, sg.e).match(/^\s*/)[0], tail = t.slice(sg.s, sg.e).match(/\s*$/)[0], core = t.slice(sg.s + lead.length, sg.e - tail.length);
        out += esc(t.slice(pos, sg.s)) + esc(lead) + `<span class="${cls}" data-seg="${id}" title="${TXT[cls]}">${esc(core)}</span>` + esc(tail);
        pos = sg.e;
      });
      return `<div class="col" dir="auto"${it.lang ? ` lang="${esc(it.lang)}"` : ""}><h4>${esc(it.title)}</h4>${out + esc(t.slice(pos))}</div>`;
    }).join("");
    box.innerHTML = `<p class="key2" style="margin-top:8px"><span class="small muted">Show only:</span>${[["seg-g", "says the same thing"], ["seg-p", "does not say this"], ["seg-x", "contradicts"]].map(([c, l]) => `<button type="button" class="${c}" data-f="${c}" aria-pressed="false" title="Click to show only this colour. Click more colours to add them.">${l}</button>`).join("")}<button type="button" data-all hidden>Show all</button>${onRedo ? '<button type="button" data-redo>Compare again</button>' : ""}</p>
      ${r && r.summary ? `<p class="small"><b>What changes:</b> ${esc(r.summary)}</p>` : ""}<div class="cmp">${cols}</div>`;
    if (onRedo) box.querySelector("[data-redo]").onclick = onRedo;
    /* legend as filters: clicking colours shows only clauses of those colours; the others are dimmed so the context stays readable */
    const on = new Set(), cmp = box.querySelector(".cmp");
    const applyF = () => {
      cmp.classList.toggle("filtered", on.size > 0);
      box.querySelectorAll("[data-seg]").forEach(x => x.classList.toggle("on", [...on].some(c => x.classList.contains(c))));
      box.querySelectorAll("[data-f]").forEach(b => { b.classList.toggle("off", on.size > 0 && !on.has(b.dataset.f)); b.setAttribute("aria-pressed", on.has(b.dataset.f)); });
      box.querySelector("[data-all]").hidden = !on.size;
    };
    box.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { on.has(b.dataset.f) ? on.delete(b.dataset.f) : on.add(b.dataset.f); applyF(); });
    box.querySelector("[data-all]").onclick = () => { on.clear(); applyF(); };
    /* hover: highlight the matching clauses and scroll each other answer to its first match */
    box.querySelectorAll("[data-seg]").forEach(sp => {
      sp.onmouseenter = () => { sp.classList.add("hl"); const moved = new Set(); (link[sp.dataset.seg] || []).forEach(o => { const e = box.querySelector(`[data-seg="${o}"]`); if (!e) return; e.classList.add("hl");
        const col = e.closest(".col"); if (col && !moved.has(col)) { moved.add(col); col.scrollTo({ top: Math.max(0, e.offsetTop - 40), behavior: "smooth" }); } }); };
      sp.onmouseleave = () => box.querySelectorAll(".hl").forEach(x => x.classList.remove("hl"));
    });
  }
  return { segment, draw, request, help, sig, HELP };
})();
