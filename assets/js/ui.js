/* Shared interface: icons, the collapsible sidebar with progress ticks,
   and icons on every section header. Used by both exercises. */
"use strict";
const UI = (() => {
  /* Line icons (24×24, stroke), drawn for this site in the style of Lucide (ISC licence). */
  const P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    download: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    upload: '<path d="M12 20V9"/><path d="M7 14l5-5 5 5"/><path d="M5 4h14"/>',
    table: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M9 5v14"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="8" cy="8" r="1.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z"/><path d="M4 19a2 2 0 012-2h13"/>',
    scale: '<path d="M12 3v18M5 21h14"/><path d="M5 7h14"/><path d="M5 7l-3 6a3 3 0 006 0L5 7zM19 7l-3 6a3 3 0 006 0l-3-6z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4V8z"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    file: '<path d="M6 3h8l5 5v13H6V3z"/><path d="M14 3v5h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    bookmark: '<path d="M7 3.5h10a1 1 0 0 1 1 1V21l-6-4.5L6 21V4.5a1 1 0 0 1 1-1z"/>',
    puzzle: '<path d="M10 3h4v3a2 2 0 104 0V3h3v7h-3a2 2 0 100 4h3v7h-7v-3a2 2 0 10-4 0v3H3v-7h3a2 2 0 100-4H3V3h7z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
  };
  const icon = (name, size = 20) => `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.sparkle}</svg>`;

  /* pick an icon for a section from its heading */
  const RULES = [[/log in|account/i, "user"], [/firefox|install|zeeschuimer|foxscroller/i, "puzzle"], [/download|export/i, "download"], [/upload|open your|re-upload|prepare/i, "file"],
    [/query|search/i, "search"], [/scroll|collect/i, "download"], [/switch/i, "eye"], [/sampl/i, "filter"], [/code|label|classif/i, "tag"], [/chatbot|ask|enrich|prompt/i, "chat"],
    [/alluvial|circle|bump|chart|graph|visual/i, "chart"], [/report|finalise/i, "file"], [/present/i, "star"], [/feedback|discuss/i, "chat"], [/metric|pass|fail|name/i, "target"],
    [/run/i, "play"], [/score|grade|results/i, "star"], [/publish/i, "upload"], [/platform|country|tool/i, "layers"], [/top posts|main actors|what do they say|positions/i, "table"],
    [/confirm|check/i, "check"], [/time|date/i, "clock"], [/model/i, "sparkle"]];
  function sectionIcons() {
    document.querySelectorAll(".step > header").forEach(h => {
      if (h.querySelector(".ic")) return;
      const t = (h.querySelector("h2") || {}).textContent || "";
      const r = RULES.find(([re]) => re.test(t));
      const span = document.createElement("span"); span.className = "sic"; span.innerHTML = icon(r ? r[1] : "sparkle", 22);
      const n = h.querySelector(".n"); (n ? n.after(span) : h.prepend(span));
    });
  }

  /* ---------- sidebar ---------- */
  const SKEY = "ea26-ui:side";
  /* emoji flags from two-letter country codes; a pin for cases without a country */
  const flag = cc => String(cc || "").toUpperCase().replace(/[A-Z]/g, ch => String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65));
  const flags = codes => (codes && codes.length) ? codes.map(flag).join(" ") : "📍";
  let clearFn = null;
  const caseHTML = (label, codes) => `<span class="sn-fl" aria-hidden="true">${flags(codes)}</span><span class="sn-cl">${label}</span>${clearFn ? '<button type="button" class="sn-clear" title="Clear everything you chose and start again">Clear</button>' : ""}`;
  function wireClear(el) { const b = el.querySelector(".sn-clear"); if (b) b.onclick = () => { if (confirm("Clear everything you chose on this exercise (your case, query, codes, data and answers) and start again? This cannot be undone.")) clearFn(); }; }
  function sidebar({ title, sub, pages, here, base = "", caseLabel = "", caseFlags = [], onClear = null, isDone = () => false, other }) {
    clearFn = onClear;
    const collapsed = (() => { try { return localStorage.getItem(SKEY) === "closed"; } catch { return false; } })();
    const nav = document.createElement("aside");
    nav.className = "side-nav"; nav.setAttribute("aria-label", "Steps");
    nav.innerHTML = `<div class="sn-head"><a class="sn-brand" href="${base}../">eAnalytics 2026</a><span class="sn-sub">${title}</span>
        <button type="button" class="sn-x" aria-label="Hide the menu">${icon("close", 18)}</button></div>
      ${caseLabel ? `<div class="sn-case">${caseHTML(caseLabel, caseFlags)}</div>` : ""}
      <ol class="sn-list">${pages.map(([h, t, ic, off]) => `<li><a href="${base}${h}" class="${h === here ? "on" : ""}${off ? " off" : ""}"${h === here ? ' aria-current="page"' : ""}>
        ${icon(ic, 18)}<span class="sn-t">${t}</span>${off ? `<span class="sn-later" title="For later or individual use: useful, but not needed in this workshop" aria-label="For later or individual use: useful, but not needed in this workshop">${icon("bookmark", 15)}</span>` : ""}${isDone(h) ? `<span class="tick" title="Done">${icon("check", 16)}</span>` : ""}</a></li>`).join("")}</ol>
      ${pages.some(p => p[3]) ? `<p class="sn-legend"><span class="sn-later" aria-hidden="true">${icon("bookmark", 14)}</span>For later or individual use, not needed in this workshop</p>` : ""}
      ${other ? `<a class="sn-other" href="${other[0]}">${icon(other[2], 16)}<span>${other[1]}</span></a>` : ""}`;
    const open = document.createElement("button");
    open.type = "button"; open.className = "sn-open"; open.setAttribute("aria-label", "Show the menu"); open.innerHTML = icon("menu", 20);
    document.body.prepend(open); document.body.prepend(nav);
    const ce = nav.querySelector(".sn-case"); if (ce) wireClear(ce);
    document.body.classList.add("has-side");
    const set = closed => { document.body.classList.toggle("side-closed", closed); try { localStorage.setItem(SKEY, closed ? "closed" : "open"); } catch {} };
    set(collapsed || window.innerWidth < 900);
    nav.querySelector(".sn-x").onclick = () => set(true);
    open.onclick = () => set(false);
  }
  /* mark a page as done and update the tick without reloading */
  function tick(page) {
    const a = document.querySelector(`.sn-list a[href$="${page}"]`);
    if (a && !a.querySelector(".tick")) { a.insertAdjacentHTML("beforeend", `<span class="tick" title="Done">${icon("check", 16)}</span>`); if (window.SFX) window.SFX.play("done"); }
  }

  function setCase(label, codes) {
    let el = document.querySelector(".sn-case");
    if (!el) { el = document.createElement("div"); el.className = "sn-case"; document.querySelector(".sn-head").after(el); }
    el.innerHTML = caseHTML(label, codes); wireClear(el);
  }
  /* facilitator mode: open any page once with ?facilitator to see the demo tools; ?participant hides them again */
  const facilitator = new URLSearchParams(location.search).has("facilitator");
  try { localStorage.removeItem("ea26-ui:facilitator"); } catch {}
  document.documentElement.classList.toggle("facilitator", facilitator);
  /* keep ?facilitator on every link and page change inside the site */
  const url = path => { if (!facilitator) return path; const u = new URL(path, location.href); u.searchParams.set("facilitator", ""); return u.href.replace("facilitator=", "facilitator"); };
  if (facilitator) {
    const fixLinks = () => document.querySelectorAll("a[href]").forEach(a => { const h = a.getAttribute("href"); if (!h || /^(#|blob:|data:|mailto:|javascript:)/.test(h) || a.hasAttribute("download")) return;
      const u = new URL(h, location.href); if (u.origin !== location.origin || u.searchParams.has("facilitator")) return; a.href = url(u.href); });
    document.addEventListener("DOMContentLoaded", fixLinks); let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; fixLinks(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (facilitator) document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download") || !/^https?:/.test(a.href)) return;
    const u = new URL(a.href, location.href); if (u.origin !== location.origin || u.searchParams.has("facilitator")) return;
    a.href = url(a.href);
  }, true);
  return { icon, sidebar, tick, sectionIcons, setCase, flags, facilitator, url };
})();
/* interface sounds live in sounds.js next to this file */
(() => { const me = document.currentScript; if (!me || !me.src) return; const s = document.createElement("script"); s.src = me.src.replace(/ui\.js(\?.*)?$/, "sounds.js?v=202611301944"); document.head.appendChild(s); })();
