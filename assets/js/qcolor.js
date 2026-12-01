/* Colour a search query the same way as page 3 (Query), and build its key.
   Used by the Report page and by the reports it exports. */
"use strict";
const QCOLOR = (() => {
  const COLORS = ["#D7ECEF", "#E2F0DC", "#FBE0D7", "#E5DDF0", "#F7EBC9", "#F3D9E6", "#DCE4F3", "#E9E4DA"];
  const FILTER = /^-?(filter:\w+|lang:\S+|min_faves:\S+|min_retweets:\S+|min_likes:\S+|min_replies:\S+|min_reposts:\S+|is:\w+|has:\w+|url:\S+|conversation_id:\S+|list:\S+|context:\S+|entity:\S+)$/;
  const TIME = /^(since:|until:)\S+$/, USER = /^-?(from:|to:|@)\S+$/;
  const LOC = /^-?(place|place_country|point_radius|bounding_box|near|within):/, BIO = /^-?(bio|bio_name|bio_location):/;
  const tokens = q => q.match(/-?[\w]+:"[^"]*"|-?[\w]+:\[[^\]]*\]|-?"[^"]*"?|\(|\)|[^\s()]+/g) || [];
  const bare = t => t.replace(/^-/, "").replace(/^"|"$/g, "").replace(/^(from:|to:|@)/, "").toLowerCase();
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `.tk{padding:2px 6px;border-radius:5px;margin:0 1px;white-space:nowrap;font-family:"Quattro",ui-monospace,monospace;font-size:.9em}
.tk.op{color:#566166;padding:0 2px}.tk.op.and{color:#1B2326;font-weight:700}
.tk.user{border:1.5px solid #364145;background:#fff}.tk.user .pre{color:#F5613B;font-weight:700}
.tk.filter{background:#314349;color:#fff}.tk.time{background:#FFF0C2;color:#6B4E00;border:1px solid #E8CF84}
.tk.excl{text-decoration:line-through;color:#B3261E;background:#FBEAEA}.tk.new{background:#F3F3F1;border:1px dashed #A7AEB0}
.tk.loc{border:1.5px solid #0C3E7E;background:#fff}.tk.loc .pre,.tk.bio .pre{color:#0C3E7E;font-weight:700}.tk.bio{border:1.5px dashed #0C3E7E;background:#fff}
.qcol{line-height:2.1;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.qkey{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:.85em;color:#364145}.qkey span{display:inline-flex;gap:6px;align-items:center}
.qkey i{display:inline-block;width:12px;height:12px;border-radius:3px;-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
  function colorize(q, groups = []) {
    const voc = new Map(); groups.forEach((g, i) => g.terms.forEach(t => { const k = bare(t); if (!voc.has(k)) voc.set(k, i); }));
    const used = new Set(), kinds = new Set();
    const html = tokens(q).map(t => {
      if (t === "(" || t === ")") return `<span class="tk op">${esc(t)}</span>`;
      if (t === "OR") return `<span class="tk op">OR</span>`;
      if (t === "AND") return `<span class="tk op and">AND</span>`;
      if (FILTER.test(t)) { kinds.add("filter"); return `<span class="tk filter">${esc(t)}</span>`; }
      if (TIME.test(t)) { kinds.add("time"); return `<span class="tk time">${esc(t)}</span>`; }
      if (LOC.test(t) || BIO.test(t)) { const gi = voc.get(bare(t)); if (gi !== undefined) used.add(gi); return `<span class="tk ${LOC.test(t) ? "loc" : "bio"}"${gi !== undefined ? ` style="background:${COLORS[gi % COLORS.length]}"` : ""}><span class="pre">${esc(t.slice(0, t.indexOf(":") + 1))}</span>${esc(t.slice(t.indexOf(":") + 1))}</span>`; }
      if (USER.test(t)) { const m = t.match(/^(-?)(from:|to:|@)(.*)$/); kinds.add("user"); if (m[1]) kinds.add("excl"); return `<span class="tk user${m[1] ? " excl" : ""}"><span class="pre">${esc(m[1] + m[2])}</span>${esc(m[3])}</span>`; }
      if (t.startsWith("-")) { kinds.add("excl"); return `<span class="tk excl">${esc(t)}</span>`; }
      const gi = voc.get(bare(t));
      if (gi === undefined) { kinds.add("new"); return `<span class="tk new">${esc(t)}</span>`; }
      used.add(gi); return `<span class="tk" style="background:${COLORS[gi % COLORS.length]}">${esc(t)}</span>`;
    }).join(" ");
    const key = [...used].sort((a, b) => a - b).map(i => `<span><i style="background:${COLORS[i % COLORS.length]}"></i>${esc(groups[i].label)}</span>`).join("") +
      [["user", `<span><span class="tk user"><span class="pre">from:</span>…</span>account</span>`], ["excl", `<span><span class="tk excl">word</span>left out</span>`], ["filter", `<span><span class="tk filter">filter</span>rule</span>`], ["time", `<span><span class="tk time">since:</span>dates</span>`], ["new", `<span><span class="tk new">word</span>added by you</span>`]].filter(([k]) => kinds.has(k)).map(([, h]) => h).join("");
    return `<div class="qcol">${html}</div><div class="qkey">${key}</div>`;
  }
  return { colorize, CSS };
})();
