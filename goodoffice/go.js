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
  /* Emillie's question list (Questions to test virtual librarian, 21 November 2025), translated into the six official UN languages.
     ind: what a good answer mentions, shown when scoring */
  const SAMPLES = [
    { id: "s1", topic: "Boutros-Ghali and Hammarskjöld", ind: ["Both personally engaged in conflict management", "Boutros-Ghali engaged with parties through letters", "Hammarskjöld travelled frequently and met with parties directly"], text: {
      en: "Compare and contrast the overall approach to good offices of Secretaries-General Boutros-Ghali and Hammarskjöld.",
      fr: "Comparez l'approche générale des bons offices des Secrétaires généraux Boutros-Ghali et Hammarskjöld, en soulignant leurs points communs et leurs différences.",
      es: "Compare y contraste el enfoque general de los buenos oficios de los Secretarios Generales Boutros-Ghali y Hammarskjöld.",
      ar: "قارن بين النهج العام للمساعي الحميدة لدى الأمينين العامين بطرس بطرس غالي وداغ همرشولد، مبيّنًا أوجه التشابه والاختلاف.",
      ru: "Сравните общий подход к добрым услугам генеральных секретарей Бутроса-Гали и Хаммаршельда: в чём сходство и в чём различия?",
      zh: "请比较并对照秘书长布特罗斯-加利和哈马舍尔德在斡旋方面的总体方法。" } },
    { id: "s2", topic: "Mozambique", ind: ["Organized a peace conference that he chaired", "Invited the parties directly through personal letters"], text: {
      en: "How did Secretary-General Boutros Boutros-Ghali utilize his good offices to address the conflict in Mozambique?",
      fr: "Comment le Secrétaire général Boutros Boutros-Ghali a-t-il usé de ses bons offices pour traiter le conflit au Mozambique ?",
      es: "¿Cómo utilizó el Secretario General Boutros Boutros-Ghali sus buenos oficios para abordar el conflicto en Mozambique?",
      ar: "كيف استخدم الأمين العام بطرس بطرس غالي مساعيه الحميدة لمعالجة النزاع في موزمبيق؟",
      ru: "Как Генеральный секретарь Бутрос Бутрос-Гали использовал свои добрые услуги для урегулирования конфликта в Мозамбике?",
      zh: "秘书长布特罗斯·布特罗斯-加利是如何运用斡旋来处理莫桑比克冲突的？" } },
    { id: "s3", topic: "Western Sahara", ind: [], text: {
      en: "Provide a chronology of good offices efforts in Western Sahara conducted under Secretaries-General Ban Ki-moon and António Guterres.",
      fr: "Établissez une chronologie des efforts de bons offices menés au Sahara occidental sous les Secrétaires généraux Ban Ki-moon et António Guterres.",
      es: "Elabore una cronología de los esfuerzos de buenos oficios en el Sáhara Occidental llevados a cabo bajo los Secretarios Generales Ban Ki-moon y António Guterres.",
      ar: "قدّم تسلسلًا زمنيًا لجهود المساعي الحميدة في الصحراء الغربية في عهد الأمينين العامين بان كي مون وأنطونيو غوتيريش.",
      ru: "Составьте хронологию усилий по оказанию добрых услуг в Западной Сахаре при генеральных секретарях Пан Ги Муне и Антониу Гутерреше.",
      zh: "请按时间顺序列出潘基文和古特雷斯两任秘书长任内在西撒哈拉问题上开展的斡旋工作。" } },
    { id: "s4", topic: "Angola, 1998", ind: ["Appointed Lakhdar Brahimi as Special Envoy", "Brahimi visited Angola and held extensive consultations with the Angolan Government, UNITA (União Nacional para a Independência Total de Angola), the three observer States (Portugal, the Russian Federation and the United States) and other parties and personalities concerned"], text: {
      en: "How did Kofi Annan utilize his good offices in Angola in 1998?",
      fr: "Comment Kofi Annan a-t-il usé de ses bons offices en Angola en 1998 ?",
      es: "¿Cómo utilizó Kofi Annan sus buenos oficios en Angola en 1998?",
      ar: "كيف استخدم كوفي عنان مساعيه الحميدة في أنغولا عام 1998؟",
      ru: "Как Кофи Аннан использовал свои добрые услуги в Анголе в 1998 году?",
      zh: "科菲·安南在1998年是如何在安哥拉运用斡旋的？" } },
    { id: "s5", topic: "Cyprus", ind: ["Good offices missions", "Direct engagement with parties"], text: {
      en: "Describe the good offices efforts undertaken by successive Secretaries-General in Cyprus.",
      fr: "Décrivez les efforts de bons offices entrepris par les Secrétaires généraux successifs à Chypre.",
      es: "Describa los esfuerzos de buenos oficios emprendidos por los sucesivos Secretarios Generales en Chipre.",
      ar: "صِف جهود المساعي الحميدة التي بذلها الأمناء العامون المتعاقبون في قبرص.",
      ru: "Опишите усилия по оказанию добрых услуг, предпринятые сменявшими друг друга генеральными секретарями на Кипре.",
      zh: "请描述历任秘书长在塞浦路斯问题上开展的斡旋工作。" } },
    { id: "s6", topic: "Cuban Missile Crisis", ind: ["Issued statements calling for de-escalation", "Made pleas directly to the leaders of the United States, Cuba and the Soviet Union through personal letters", "Travelled to Cuba and met with the Cuban leaders"], text: {
      en: "How did U Thant intervene in the Cuban Missile Crisis?",
      fr: "Comment U Thant est-il intervenu pendant la crise des missiles de Cuba ?",
      es: "¿Cómo intervino U Thant en la crisis de los misiles de Cuba?",
      ar: "كيف تدخّل يو ثانت في أزمة الصواريخ الكوبية؟",
      ru: "Как У Тан вмешался в Карибский кризис?",
      zh: "吴丹是如何介入古巴导弹危机的？" } },
    { id: "s7", topic: "South Africa", ind: ["Deployed an observer mission to South Africa in response to Security Council resolution 772", "Named two Special Envoys who conducted missions to South Africa", "Had direct communications with the parties", "Encouraged President de Klerk to meet with Nelson Mandela"], text: {
      en: "How did Boutros Boutros-Ghali use his good offices to help end apartheid in South Africa?",
      fr: "Comment Boutros Boutros-Ghali a-t-il usé de ses bons offices pour contribuer à mettre fin à l'apartheid en Afrique du Sud ?",
      es: "¿Cómo utilizó Boutros Boutros-Ghali sus buenos oficios para ayudar a poner fin al apartheid en Sudáfrica?",
      ar: "كيف استخدم بطرس بطرس غالي مساعيه الحميدة للمساعدة في إنهاء الفصل العنصري في جنوب أفريقيا؟",
      ru: "Как Бутрос Бутрос-Гали использовал свои добрые услуги, чтобы помочь положить конец апартеиду в Южной Африке?",
      zh: "布特罗斯·布特罗斯-加利是如何运用斡旋帮助结束南非种族隔离的？" } },
    { id: "s8", topic: "Border disputes", ind: ["May refer to Kofi Annan's work on Nigeria–Cameroon, and on Gabon and Equatorial Guinea", "Secretaries-General conducted good offices on Guyana–Venezuela from 1990 to 2017"], text: {
      en: "With illustration to specific examples, please provide a comprehensive overview of the different approaches Secretaries-General have utilized to apply their good offices to different cases of international border disputes between UN Member States.",
      fr: "À l'aide d'exemples précis, donnez un aperçu complet des différentes approches utilisées par les Secrétaires généraux pour appliquer leurs bons offices à divers cas de différends frontaliers internationaux entre États Membres de l'ONU.",
      es: "Con ejemplos concretos, ofrezca una visión general completa de los distintos enfoques que los Secretarios Generales han utilizado para aplicar sus buenos oficios a diferentes casos de controversias fronterizas internacionales entre Estados Miembros de la ONU.",
      ar: "مع الاستشهاد بأمثلة محددة، قدّم عرضًا شاملًا للنُّهج المختلفة التي اتبعها الأمناء العامون في تطبيق مساعيهم الحميدة على حالات مختلفة من النزاعات الحدودية الدولية بين الدول الأعضاء في الأمم المتحدة.",
      ru: "На конкретных примерах дайте всесторонний обзор различных подходов, которые генеральные секретари применяли, оказывая добрые услуги в разных случаях международных пограничных споров между государствами — членами ООН.",
      zh: "请结合具体事例，全面概述历任秘书长在联合国会员国之间的各类国际边界争端中运用斡旋的不同方法。" } },
    { id: "s9", topic: "Conditions for success", ind: [], text: {
      en: "With illustration to specific examples, describe different types of conditions or strategic approaches associated with successful good offices initiatives from UN Secretaries-General. For the purposes of this question, consider “success” to mean the reaching of an agreement between the disputing parties.",
      fr: "À l'aide d'exemples précis, décrivez les différents types de conditions ou d'approches stratégiques associés au succès des initiatives de bons offices des Secrétaires généraux de l'ONU. Aux fins de cette question, le « succès » désigne la conclusion d'un accord entre les parties au différend.",
      es: "Con ejemplos concretos, describa los distintos tipos de condiciones o enfoques estratégicos asociados al éxito de las iniciativas de buenos oficios de los Secretarios Generales de la ONU. A efectos de esta pregunta, se entiende por «éxito» la consecución de un acuerdo entre las partes en la controversia.",
      ar: "مع الاستشهاد بأمثلة محددة، صِف الأنواع المختلفة من الظروف أو النُّهج الاستراتيجية المرتبطة بنجاح مبادرات المساعي الحميدة التي يقوم بها الأمناء العامون للأمم المتحدة. لأغراض هذا السؤال، يُقصد بـ«النجاح» التوصل إلى اتفاق بين أطراف النزاع.",
      ru: "На конкретных примерах опишите различные условия или стратегические подходы, связанные с успешными инициативами генеральных секретарей ООН по оказанию добрых услуг. В рамках этого вопроса «успехом» считается достижение соглашения между сторонами спора.",
      zh: "请结合具体事例，说明与联合国秘书长成功开展斡旋相关的各类条件或战略方法。就本问题而言，“成功”指争端各方达成协议。" } },
    { id: "s10", topic: "Mediation and the Charter", ind: [], text: {
      en: "What is the definition of mediation? How is that stipulated in the UN Charter?",
      fr: "Quelle est la définition de la médiation ? Comment est-elle prévue dans la Charte des Nations Unies ?",
      es: "¿Cuál es la definición de mediación? ¿Cómo se estipula en la Carta de las Naciones Unidas?",
      ar: "ما تعريف الوساطة؟ وكيف ينص عليها ميثاق الأمم المتحدة؟",
      ru: "Что такое посредничество? Как оно закреплено в Уставе ООН?",
      zh: "调解的定义是什么？《联合国宪章》对此是如何规定的？" } },
    { id: "s11", topic: "Scenario: a ceasefire breaks down", ind: [], text: {
      en: "Scenario: The government of Country X signed a ceasefire with Armed Group A after years of civil war. The ceasefire held for 6 months, but Armed Group A has accused the government of not respecting its engagements and a number of clashes between government forces and the armed group have recently occurred. In addition, meddling by neighbouring governments, who illegally provide weapons and troops, as well as the presence of armed groups in those countries, is threatening to escalate this into a regional war.\n\nBased on historical practice, provide recommendations of actions the Secretary-General can take in his personal capacity to address this situation.",
      fr: "Scénario : Le gouvernement du pays X a signé un cessez-le-feu avec le groupe armé A après des années de guerre civile. Le cessez-le-feu a tenu six mois, mais le groupe armé A accuse le gouvernement de ne pas respecter ses engagements, et plusieurs affrontements ont récemment opposé les forces gouvernementales au groupe armé. En outre, l'ingérence de gouvernements voisins, qui fournissent illégalement des armes et des troupes, ainsi que la présence de groupes armés dans ces pays, menacent de transformer la situation en guerre régionale.\n\nSur la base de la pratique historique, recommandez les mesures que le Secrétaire général peut prendre à titre personnel pour faire face à cette situation.",
      es: "Escenario: El gobierno del país X firmó un alto el fuego con el grupo armado A tras años de guerra civil. El alto el fuego se mantuvo durante seis meses, pero el grupo armado A acusa al gobierno de no cumplir sus compromisos y recientemente se han producido varios enfrentamientos entre las fuerzas gubernamentales y el grupo armado. Además, la injerencia de gobiernos vecinos, que suministran ilegalmente armas y tropas, así como la presencia de grupos armados en esos países, amenaza con convertir la situación en una guerra regional.\n\nSobre la base de la práctica histórica, recomiende las medidas que el Secretario General puede adoptar a título personal para hacer frente a esta situación.",
      ar: "سيناريو: وقّعت حكومة البلد (س) اتفاقًا لوقف إطلاق النار مع الجماعة المسلحة (أ) بعد سنوات من الحرب الأهلية. وصمد وقف إطلاق النار ستة أشهر، لكن الجماعة المسلحة (أ) اتهمت الحكومة بعدم الوفاء بالتزاماتها، ووقعت مؤخرًا عدة اشتباكات بين القوات الحكومية والجماعة المسلحة. وفضلًا عن ذلك، فإن تدخّل حكومات مجاورة تزوّد الأطراف بالأسلحة والقوات بصورة غير مشروعة، ووجود جماعات مسلحة في تلك البلدان، يهددان بتحويل الوضع إلى حرب إقليمية.\n\nاستنادًا إلى الممارسة التاريخية، قدّم توصيات بالإجراءات التي يمكن للأمين العام اتخاذها بصفته الشخصية لمعالجة هذا الوضع.",
      ru: "Сценарий: правительство страны X после многолетней гражданской войны подписало соглашение о прекращении огня с вооружённой группой A. Режим прекращения огня соблюдался шесть месяцев, но группа A обвиняет правительство в невыполнении своих обязательств, и в последнее время произошёл ряд столкновений между правительственными силами и вооружённой группой. Кроме того, вмешательство соседних государств, незаконно поставляющих оружие и войска, а также присутствие вооружённых групп на их территории грозят перерастанием конфликта в региональную войну.\n\nОпираясь на историческую практику, предложите меры, которые Генеральный секретарь может принять в личном качестве для урегулирования этой ситуации.",
      zh: "情景：X国政府在多年内战后与武装团体A签署了停火协议。停火维持了6个月，但武装团体A指责政府未履行承诺，政府军与该武装团体之间近期发生了多起冲突。此外，邻国政府的干预（非法提供武器和部队）以及这些国家境内武装团体的存在，可能使局势升级为地区战争。\n\n请根据历史实践，就秘书长可以以个人身份采取哪些行动来应对这一局势提出建议。" } },
  ];

  const blank = () => ({ picked: [], custom: [], langs: ["en"], runs: 1, metric: { name: "", pass: "", fail: "" }, answers: {}, scores: {}, consistency: {}, jury: {}, juryNotes: {}, align: {}, models: [], notes: "" });
  const draft = () => { const d = { ...blank(), ...store.get("draft", {}) }; d.runs = 1; return d; };
  const save = d => store.set("draft", d);
  /* the questions in use: picked samples, then the participant's own */
  const questions = (d = draft()) => [...SAMPLES.filter(s => d.picked.includes(s.id)), ...d.custom.filter(c => Object.values(c.text || {}).some(t => (t || "").trim()))];
  const textOf = (q, lang) => (q.text[lang] || "").trim();
  /* every prompt to ask: question × language */
  const jobs = (d = draft()) => questions(d).flatMap(q => d.langs.filter(l => textOf(q, l)).map(l => ({ q, lang: l, run: 0, key: `${q.id}|${l}|0` })));
  /* other models asked the same prompts through the benchmark server (the same list as the benchmarking exercise) */
  const MODELS = [
    ["openai", "OpenAI", [["gpt-6-astra", "GPT-6 Astra"], ["gpt-6.1-sol", "GPT-6.1 Sol"], ["gpt-6.1-terra", "GPT-6.1 Terra"], ["gpt-6-luna", "GPT-6 Luna"]],
      [["gpt-5.2", "GPT-5.2"], ["gpt-5", "GPT-5"], ["gpt-4.1", "GPT-4.1"], ["gpt-4o", "GPT-4o"], ["gpt-4o-mini", "GPT-4o mini"]]],
    ["google", "Google", [["gemini-4-carbon", "Gemini 4 Carbon"], ["gemini-4-argon", "Gemini 4 Argon"], ["gemini-3.8-flash", "Gemini 3.8 Flash"], ["gemini-3.5-flash-lite", "Gemini 3.5 Flash Lite"]],
      [["gemini-3.1-pro-preview", "Gemini 3.1 Pro"], ["gemini-3-flash-preview", "Gemini 3 Flash"], ["gemini-2.5-flash", "Gemini 2.5 Flash"]]],
    ["anthropic", "Anthropic", [["claude-fable-5-2", "Claude Fable 5.2"], ["claude-opus-5-5", "Claude Opus 5.5"], ["claude-sonnet-5-5", "Claude Sonnet 5.5"], ["claude-haiku-5-5", "Claude Haiku 5.5"]],
      [["claude-opus-4-6", "Claude Opus 4.6"], ["claude-sonnet-4-5", "Claude Sonnet 4.5"]]],
    ["xai", "xAI (Grok)", [["grok-4.7", "Grok 4.7"], ["grok-4.6", "Grok 4.6"], ["grok-4.5", "Grok 4.5"], ["grok-4.20-0309-non-reasoning", "Grok 4.20"], ["grok-4.20-0309-reasoning", "Grok 4.20 (reasoning)"]],
      [["grok-4.3", "Grok 4.3"], ["grok-3", "Grok 3"], ["grok-3-mini", "Grok 3 mini"]]],
    ["mistral", "Mistral", [["mistral-large-4", "Mistral Large 4"], ["mistral-small-2603", "Mistral Small 4"]],
      [["mistral-large-2512", "Mistral Large (Dec 2025)"], ["mistral-medium-latest", "Mistral Medium"], ["open-mistral-nemo", "Mistral Nemo"]]],
    ["deepseek", "DeepSeek", [["deepseek-v4-pro", "DeepSeek V4 Pro"], ["deepseek-v4-flash", "DeepSeek V4 Flash"], ["deepseek-chat", "DeepSeek (non-reasoning)"], ["deepseek-reasoner", "DeepSeek (reasoning)"]], []],
  ];
  const modelName = id => id === "goodoffice" ? "Good Office AI" : (MODELS.flatMap(m => [...m[2], ...m[3]]).find(x => x[0] === id) || [id, id])[1];
  /* every answer: Good Office AI's (key qid|lang|0) and each other model's (key qid|lang|0|model) */
  const allJobs = (d = draft()) => jobs(d).flatMap(j => [{ ...j, model: "goodoffice" }, ...(d.models || []).map(m => ({ ...j, model: m, key: j.key + "|" + m }))]);

  /* jurors: the current models on the benchmark server */
  const API = "https://eanalytics-2026-bench.edekeulenaar.workers.dev";
  const JURORS = [["claude-sonnet-5-5", "Claude Sonnet 5.5"], ["claude-opus-5-5", "Claude Opus 5.5"], ["claude-haiku-5-5", "Claude Haiku 5.5"], ["gpt-6-astra", "GPT-6 Astra"], ["gpt-6.1-sol", "GPT-6.1 Sol"], ["gpt-6-luna", "GPT-6 Luna"],
    ["gemini-4-carbon", "Gemini 4 Carbon"], ["gemini-3.8-flash", "Gemini 3.8 Flash"], ["grok-4.7", "Grok 4.7"], ["mistral-large-4", "Mistral Large 4"], ["deepseek-v4-pro", "DeepSeek V4 Pro"]];
  const jurorName = id => (JURORS.find(j => j[0] === id) || [id, id])[1];
  /* the workshop code is shared with the benchmarking exercise */
  const BM = FAC ? "ea26f-bm:" : "ea26-bm:";
  const wcode = () => { try { return JSON.parse(localStorage.getItem(BM + "wcode") || '""'); } catch { return ""; } };
  const setWcode = v => { try { localStorage.setItem(BM + "wcode", JSON.stringify(v)); } catch {} };
  async function api(path, method = "GET", body) {
    const r = await fetch(API + path, { method, headers: { "Content-Type": "application/json", "X-Workshop-Code": wcode() }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "The workshop code is wrong or missing." : (j.error || "Server error " + r.status));
    return j;
  }

  let toastEl;
  function toast(m) { if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); } toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2600); }
  async function copy(text, what = "Copied") {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast(what);
  }
  function download(name, text, type) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function clearAll() {
    if (!confirm("Clear everything you entered in this exercise, in this browser?")) return;
    Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
    location.reload();
  }
  const SECTIONS = [["#open", "1 Open Good Office AI", "home"], ["#questions", "2 Pick or write", "list"], ["#languages", "3 Languages", "globe"], ["#prompts", "4 Prompts", "chat"], ["#models", "5 Other models", "layers"], ["#score", "6 Score", "star"], ["#jury", "7 LLM jury", "scale"], ["#results", "8 Results", "chart"]];
  function chrome() {
    UI.sidebar({ title: "Benchmarking Good Office AI", pages: SECTIONS, here: "", onClear: clearAll, other: ["../benchmarking/", "Go to the benchmarking exercise", "scale"] });
    sidePrompts();
    UI.sectionIcons();
    const foot = document.createElement("footer"); foot.className = "foot";
    foot.innerHTML = `<span><span class="dot"></span>UNHQ E-Analytics 2026 · New York, 1–4 December</span><span>Exercises by Emillie de Keulenaar</span>`;
    ($("main") || document.body).appendChild(foot);
  }
  document.addEventListener("DOMContentLoaded", chrome);
  /* save everything as one file, and open such a file again */
  function exportWork() { download("eAnalytics - Good Office AI benchmark - my work.json", JSON.stringify({ saved: new Date().toISOString(), goodoffice: draft() }, null, 1), "application/json"); }
  async function importWork(file) {
    const j = JSON.parse(await file.text());
    if (!j || !j.goodoffice) throw new Error("This is not a saved Good Office AI benchmark.");
    save(j.goodoffice); location.reload();
  }
  /* the sidebar shows the prompts in use, with a Clear button, like the case study in the other exercises */
  function sidePrompts(d = draft()) {
    const Q = questions(d); let el = document.querySelector(".sn-prompts");
    if (!document.querySelector(".sn-head")) return;
    if (!Q.length) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.className = "sn-case sn-prompts"; document.querySelector(".sn-head").after(el); }
    el.innerHTML = `<span class="sn-cl"><a href="#questions" style="color:inherit;text-decoration:none"><b>${Q.length} ${Q.length === 1 ? "prompt" : "prompts"}</b></a><span class="sn-pl">${Q.map(q => `<span>${esc(q.topic === "Your question" ? (textOf(q, "en") || q.topic).slice(0, 48) + ((textOf(q, "en") || "").length > 48 ? "…" : "") : q.topic)}</span>`).join("")}</span></span><button type="button" class="sn-clear" title="Clear the prompts you picked and wrote">Clear</button>`;
    el.querySelector(".sn-clear").onclick = () => {
      if (!confirm("Clear the prompts you picked and wrote, and start again? Your pasted answers and scores are kept and come back if you pick the same prompts again.")) return;
      const x = draft(); x.picked = []; x.custom = []; save(x); location.reload();
    };
  }
  const st = document.createElement("style"); st.textContent = ".sn-prompts { align-items: flex-start !important; } .sn-pl { display: flex; flex-direction: column; gap: 2px; margin-top: 4px; font-size: 13px; color: var(--ink-2); } .sn-pl span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }"; document.head.appendChild(st);
  return { sidePrompts, CHAT, FAC, store, $, $$, esc, LANGS, langName, SAMPLES, draft, save, questions, textOf, jobs, allJobs, MODELS, modelName, JURORS, jurorName, wcode, setWcode, api, toast, copy, download, exportWork, importWork };
})();
