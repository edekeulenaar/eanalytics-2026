/* Shared helpers. Everything a participant enters stays in their own browser
   (localStorage); nothing is sent to a server. */
const EA = (() => {
  const NS = "ea2026:";
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(NS + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(NS + key, JSON.stringify(value)); } catch {} },
    del(key) { try { localStorage.removeItem(NS + key); } catch {} },
  };

  let toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copied to clipboard"); }
    catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Copied to clipboard"); } catch { toast("Copy failed: select the text manually"); }
      ta.remove();
    }
  }

  function download(filename, text, type = "text/plain") {
    const blob = new Blob([text], { type: type + ";charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function csvEscape(v) {
    if (v === null || v === undefined) return "";
    const s = String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows, cols) {
    cols = cols || (rows[0] ? Object.keys(rows[0]) : []);
    return "﻿" + [cols.map(csvEscape).join(","), ...rows.map(r => cols.map(c => csvEscape(r[c])).join(","))].join("\n");
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* highlight the step-nav link of the section in view */
  function stepSpy(navSel = ".stepnav a") {
    const links = [...document.querySelectorAll(navSel)];
    const targets = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window) || !targets.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
          const act = links.find(l => l.classList.contains("active"));
          if (act) act.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    targets.forEach(t => io.observe(t));
  }

  function wireCopyButtons(root = document) {
    root.querySelectorAll("[data-copy]").forEach(btn => {
      if (btn._wired) return; btn._wired = true;
      btn.addEventListener("click", () => {
        const src = document.getElementById(btn.dataset.copy);
        copy(src ? (src.value ?? src.innerText) : "");
      });
    });
  }

  return { store, toast, copy, download, toCSV, esc, stepSpy, wireCopyButtons };
})();
