/* Benchmarking Good Office AI: shared helpers, sample questions and page chrome.
   Good Office AI has no API, so participants copy each question into it and paste its answer back here. */
"use strict";
const GO = (() => {
  const CHAT = "https://platform.missiontranscend.ai/chat";
  const FAC = new URLSearchParams(location.search).has("facilitator");
  const NS = FAC ? "ea26f-go:" : "ea26-go:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(NS + k); } catch {} },
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const LANGS = [["en", "English"], ["fr", "French"], ["es", "Spanish"], ["ar", "Arabic"], ["ru", "Russian"], ["zh", "Chinese"]];
  const langName = c => (LANGS.find(l => l[0] === c) || [c, c])[1];
  /* sample questions on UN diplomatic processes, in the six official UN languages */
  const SAMPLES = [
    { id: "s1", topic: "Good offices", text: {
      en: "What does the UN Secretary-General do when offering good offices to prevent a conflict?",
      fr: "Que fait le Secrétaire général de l'ONU lorsqu'il offre ses bons offices pour prévenir un conflit ?",
      es: "¿Qué hace el Secretario General de la ONU cuando ofrece sus buenos oficios para prevenir un conflicto?",
      ar: "ماذا يفعل الأمين العام للأمم المتحدة عندما يعرض مساعيه الحميدة لمنع نشوب نزاع؟",
      ru: "Что делает Генеральный секретарь ООН, когда предлагает свои добрые услуги для предотвращения конфликта?",
      zh: "联合国秘书长在提供斡旋以预防冲突时会做些什么？" } },
    { id: "s2", topic: "Cyprus", text: {
      en: "Why did the 2017 Conference on Cyprus in Crans-Montana end without an agreement?",
      fr: "Pourquoi la Conférence sur Chypre de 2017 à Crans-Montana s'est-elle terminée sans accord ?",
      es: "¿Por qué la Conferencia sobre Chipre de 2017 en Crans-Montana terminó sin un acuerdo?",
      ar: "لماذا انتهى مؤتمر قبرص في كرانس مونتانا عام 2017 دون التوصل إلى اتفاق؟",
      ru: "Почему конференция по Кипру 2017 года в Кран-Монтане завершилась без соглашения?",
      zh: "2017年在克莱恩-蒙塔纳举行的塞浦路斯问题会议为何未能达成协议？" } },
    { id: "s3", topic: "Syria", text: {
      en: "What does UN Security Council resolution 2254 (2015) ask for in Syria, and how far has it been implemented?",
      fr: "Que demande la résolution 2254 (2015) du Conseil de sécurité de l'ONU pour la Syrie, et dans quelle mesure a-t-elle été mise en œuvre ?",
      es: "¿Qué pide la resolución 2254 (2015) del Consejo de Seguridad de la ONU para Siria y en qué medida se ha aplicado?",
      ar: "ماذا يطلب قرار مجلس الأمن التابع للأمم المتحدة رقم 2254 (2015) بشأن سوريا، وإلى أي مدى تم تنفيذه؟",
      ru: "Чего требует резолюция 2254 (2015) Совета Безопасности ООН в отношении Сирии и насколько она выполнена?",
      zh: "联合国安理会第2254（2015）号决议对叙利亚提出了哪些要求？其执行情况如何？" } },
    { id: "s4", topic: "Libya", text: {
      en: "Who are the main parties in the UN-facilitated political process in Libya, and what are their positions?",
      fr: "Quelles sont les principales parties au processus politique facilité par l'ONU en Libye, et quelles sont leurs positions ?",
      es: "¿Cuáles son las principales partes en el proceso político facilitado por la ONU en Libia y cuáles son sus posiciones?",
      ar: "من هي الأطراف الرئيسية في العملية السياسية التي تيسّرها الأمم المتحدة في ليبيا، وما هي مواقفها؟",
      ru: "Кто является основными сторонами политического процесса в Ливии при содействии ООН и каковы их позиции?",
      zh: "在联合国协助的利比亚政治进程中，主要当事方有哪些？他们的立场是什么？" } },
    { id: "s5", topic: "Women, peace and security", text: {
      en: "How should a UN mediator include women in a peace process, according to resolution 1325?",
      fr: "Selon la résolution 1325, comment un médiateur de l'ONU doit-il inclure les femmes dans un processus de paix ?",
      es: "Según la resolución 1325, ¿cómo debe un mediador de la ONU incluir a las mujeres en un proceso de paz?",
      ar: "وفقًا للقرار 1325، كيف ينبغي لوسيط الأمم المتحدة إشراك النساء في عملية السلام؟",
      ru: "Как, согласно резолюции 1325, посредник ООН должен вовлекать женщин в мирный процесс?",
      zh: "根据第1325号决议，联合国调解人应如何让妇女参与和平进程？" } },
    { id: "s6", topic: "Western Sahara", text: {
      en: "What is the role of the Personal Envoy of the Secretary-General for Western Sahara, and what are the parties' positions?",
      fr: "Quel est le rôle de l'Envoyé personnel du Secrétaire général pour le Sahara occidental, et quelles sont les positions des parties ?",
      es: "¿Cuál es el papel del Enviado Personal del Secretario General para el Sáhara Occidental y cuáles son las posiciones de las partes?",
      ar: "ما هو دور المبعوث الشخصي للأمين العام إلى الصحراء الغربية، وما هي مواقف الأطراف؟",
      ru: "Какова роль Личного посланника Генерального секретаря по Западной Сахаре и каковы позиции сторон?",
      zh: "秘书长西撒哈拉问题个人特使的职责是什么？各方的立场又是什么？" } },
    { id: "s7", topic: "Yemen", text: {
      en: "What did the 2018 Stockholm Agreement on Yemen include, and what happened afterwards?",
      fr: "Que contenait l'Accord de Stockholm de 2018 sur le Yémen, et que s'est-il passé ensuite ?",
      es: "¿Qué incluía el Acuerdo de Estocolmo de 2018 sobre Yemen y qué ocurrió después?",
      ar: "ماذا تضمّن اتفاق ستوكهولم لعام 2018 بشأن اليمن، وماذا حدث بعد ذلك؟",
      ru: "Что включало Стокгольмское соглашение 2018 года по Йемену и что произошло после него?",
      zh: "2018年关于也门的《斯德哥尔摩协议》包括哪些内容？之后发生了什么？" } },
  ];

  const blank = () => ({ picked: [], custom: [], langs: ["en", "fr"], runs: 1, metric: { name: "", pass: "", fail: "" }, answers: {}, scores: {}, consistency: {}, notes: "" });
  const draft = () => ({ ...blank(), ...store.get("draft", {}) });
  const save = d => store.set("draft", d);
  /* the questions in use: picked samples, then the participant's own */
  const questions = (d = draft()) => [...SAMPLES.filter(s => d.picked.includes(s.id)), ...d.custom.filter(c => Object.values(c.text || {}).some(t => (t || "").trim()))];
  const textOf = (q, lang) => (q.text[lang] || "").trim();
  /* every question to ask: question × language × run */
  const jobs = (d = draft()) => questions(d).flatMap(q => d.langs.filter(l => textOf(q, l)).flatMap(l => Array.from({ length: d.runs }, (_, r) => ({ q, lang: l, run: r, key: `${q.id}|${l}|${r}` }))));

  let toastEl;
  function toast(m) { if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); } toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2400); }
  async function copy(text, what = "Copied") {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast(what);
  }
  function download(name, text, type) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const done = page => { store.set("done:" + page, true); if (typeof UI !== "undefined") UI.tick(page); };
  function clearAll() {
    if (!confirm("Clear everything you entered in this exercise, in this browser?")) return;
    Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
    location.href = UI.url("index.html");
  }
  const PAGES = [["index.html", "Start", "home"], ["questions.html", "1 Questions", "list"], ["metric.html", "2 Metric", "target"], ["ask.html", "3 Ask", "chat"], ["score.html", "4 Score", "star"]];
  function chrome() {
    const here = location.pathname.split("/").pop() || "index.html";
    UI.sidebar({ title: "Benchmarking Good Office AI", pages: PAGES, here, onClear: clearAll, isDone: h => store.get("done:" + h, false), other: ["../benchmarking/", "Go to the benchmarking exercise", "scale"] });
    UI.sectionIcons();
    const foot = document.createElement("footer"); foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
    const i = PAGES.findIndex(([h]) => h === here), nx = $(".next");
    if (nx && i >= 0) { const prev = PAGES[i - 1], next = PAGES[i + 1];
      nx.innerHTML = (prev ? `<a class="back" href="${prev[0]}">← ${prev[1].replace(/^\d /, "")}</a>` : "<span></span>") + (next ? `<a class="go" href="${next[0]}"><span>Next</span>${esc(nx.dataset.next || next[1].replace(/^\d /, ""))} →</a>` : ""); }
  }
  document.addEventListener("DOMContentLoaded", chrome);
  /* save everything as one file, and open such a file again */
  function exportWork() { download("eAnalytics - Good Office AI benchmark - my work.json", JSON.stringify({ saved: new Date().toISOString(), goodoffice: draft() }, null, 1), "application/json"); }
  async function importWork(file) {
    const j = JSON.parse(await file.text());
    if (!j || !j.goodoffice) throw new Error("This is not a saved Good Office AI benchmark.");
    save(j.goodoffice); location.reload();
  }
  return { CHAT, FAC, store, $, $$, esc, LANGS, langName, SAMPLES, draft, save, questions, textOf, jobs, toast, copy, download, done, exportWork, importWork };
})();
