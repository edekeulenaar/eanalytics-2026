/* Demo for the facilitator: a ready-made run of the lab on the Venezuela case.
   The posts are invented for the demo (accounts named demo_…), not collected from X.
   Opening the demo keeps a copy of this browser's own lab work and brings it back on "Leave the demo". */
"use strict";
const LAB_DEMO = (() => {
  const POS = [
    ["The transition process is a farce by imperialist forces", [
      "La transición es una farsa diseñada en Washington. Venezuela no es colonia de nadie.",
      "Nos venden un gobierno interino como democracia, pero lo deciden desde afuera. Farsa total.",
      "¿Transición? Es una ocupación con otro nombre. El imperio decide y Delcy obedece.",
      "Ninguna elección bajo tutela extranjera será libre. Esta transición es un show."]],
    ["We need amnesty for political prisoners for the transition to take place", [
      "Sin amnistía para los presos políticos no hay transición posible. Libertad para todos ya.",
      "Mientras haya presos políticos en el Helicoide, hablar de reconciliación nacional es mentira.",
      "Primero la amnistía, después las elecciones. Las familias siguen esperando.",
      "La transición empieza el día que liberen al último preso político."]],
    ["Free elections are the way out of the crisis", [
      "Lo único que necesitamos son elecciones libres con observación internacional. Ya.",
      "Machado tiene razón: elecciones con fecha y garantías, sin excusas.",
      "Votar es la salida. Que el gobierno de transición publique el cronograma electoral.",
      "Desde Miami seguimos pidiendo lo mismo: elecciones limpias y que vote la diáspora."]],
    ["The interim government cannot be trusted", [
      "Delcy Rodríguez en el gobierno interino es más de lo mismo. Cambiaron la foto, no el sistema.",
      "Un gobierno de transición con la misma gente de Maduro no merece confianza.",
      "No le creo nada a este gobierno interino. Promesas y más promesas.",
      "Los mismos ministros, los mismos colectivos. ¿Qué cambió realmente?"]],
  ];
  const ACTORS = ["Venezuelan local", "Venezuelan diaspora"];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const users = Array.from({ length: 34 }, (_, i) => ({ h: `demo_${i < 18 ? "ccs" : "dias"}_${String(i + 1).padStart(2, "0")}`, actor: i < 18 ? ACTORS[0] : ACTORS[1], lean: i % POS.length, fol: Math.round(200 + Math.pow(rnd(), 3) * 60000) }));
  function posts() {
    seed = 11;
    return Array.from({ length: 160 }, (_, k) => {
      const u = users[Math.floor(Math.pow(rnd(), 1.4) * users.length)];
      const pi = rnd() < .7 ? u.lean : Math.floor(rnd() * POS.length);
      const other = users[Math.floor(rnd() * users.length)];
      const reply = rnd() < .35 && other.h !== u.h ? other.h : "";
      const d = new Date(Date.UTC(2026, 0, 3) + Math.floor(rnd() * 320) * 864e5).toISOString();
      const likes = Math.round(Math.pow(rnd(), 2.5) * 900), id = String(1990000000000000000n + BigInt(k * 7919));
      return { id, author: u.h, author_name: u.h.replace("demo_", "Demo "), followers: u.fol, text: (reply ? "@" + reply + " " : "") + pick(POS[pi][1]), date: d, language: "es",
        likes, reposts: Math.round(likes * .3), replies: Math.round(likes * .1), quotes: Math.round(likes * .05), views: likes * 40 + Math.round(rnd() * 3000),
        reply_to: reply, url: "", _raw: {}, _actor: u.actor, _position: POS[pi][0] };
    }).map(p => ({ ...p, eng: p.likes + p.reposts + p.replies + p.quotes + p.views }));
  }
  /* the "classified" file the chatbot would return: every post with Actor and Position */
  const classified = () => posts().map(p => ({ author: p.author, body: p.text, date: p.date.slice(0, 10), likes: p.likes, reposts: p.reposts, replies: p.replies, quotes: p.quotes, views: p.views, followers: p.followers, "reply to": p.reply_to, Actor: p._actor, Position: p._position }));

  const NS = new URLSearchParams(location.search).has("facilitator") ? "ea26f-sm:" : "ea26-sm:", BK = NS + "demoBackup";
  /* the Demo button opens Emillie's run of the Israel case (real posts from X; smaller accounts anonymised) */
  async function open() {
    const r = await fetch((location.pathname.includes("/social-media/") ? "" : "social-media/") + "demo/israel.json");
    if (!r.ok) throw new Error("The demo file could not be loaded.");
    await LAB.importWork(new File([await r.text()], "israel.json"), "Emillie's run of the Israel case, with real posts from X. Accounts with fewer than 50,000 followers are anonymised.");
  }
  /* the invented Venezuela run is kept for testing */
  async function openVenezuela() {
    if (!LAB.store.get("demo", false)) {
      const keep = {}; Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => keep[k] = localStorage.getItem(k));
      try { localStorage.setItem(BK, JSON.stringify(keep)); } catch {}
      try { const ds = await LAB.dataset(); if (ds) await LAB.idbSet("datasetBackup", ds); } catch {}
    }
    Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
    const c = CASES.find(x => x.id === "venezuela");
    LAB.store.set("demo", true); LAB.store.set("demoKind", "venezuela"); LAB.store.set("case", "venezuela");
    try { await LAB.idbSet("classified", null); } catch {}
    LAB.store.set("confirmed", [{ caseId: "venezuela", actor: "All actors", query: c.master }]);
    const P = posts();
    const S = [...P].sort((a, b) => b.eng - a.eng).slice(0, 10);
    S.forEach(p => { p._sampled = true; p._codes = { Actor: p._actor, Position: p._position, irrelevant: false }; });
    await LAB.saveDataset(P, "eAnalytics - Venezuela - X - all posts (demo).csv");
    LAB.store.set("sampleMethod", "Most engaged posts");
    ["case.html", "query.html", "collect.html", "label.html"].forEach(h => LAB.store.set("done:" + h, true));
    location.href = UI.url((location.pathname.includes("/social-media/") ? "" : "social-media/") + "case.html");
  }
  const leave = () => LAB.leaveDemo();
  return { posts, classified, open, openVenezuela, leave };
})();
