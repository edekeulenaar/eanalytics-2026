/* Case studies for the social media lab.
   Research questions, platforms, periods and queries are taken from
   "E de Keulenaar - UN eAnalytics exercises.md" (29 November 2026).
   Short descriptions were written for the site from the context in that file.
   Each `group` is one actor (or exchange between actors) with a suggested X query.
   `countries`: ISO 3166-1 numeric codes for the map. `cc`: country codes for links. */
const CASES = [
  {
    id: "syria",
    master: "(فلول OR النصيرية OR نصيرية OR العلويين OR \"الطائفة العلوية\" OR \"الأمن العام\" OR الجولاني) AND (الساحل OR اللاذقية OR جبلة OR طرطوس OR بانياس OR سوريا) lang:ar since:2025-03-01 -filter:links",
    colorGroups: [{"label": "Terms for the Alawite community", "terms": ["فلول", "النصيرية", "نصيرية", "العلويين", "الطائفة العلوية"]}, {"label": "Terms for the government forces", "terms": ["الأمن العام", "الجولاني"], "home": "Terms for the Alawite community"}, {"label": "Place: the Syrian coast", "terms": ["الساحل", "اللاذقية", "جبلة", "طرطوس", "بانياس", "سوريا"], "anchor": true}],
    timeTip: "Posts from 1 March 2025, just before the coastal violence. Change the date to compare periods.", region: "Middle East", short: "Syria",
    title: "Syria: Alawite communities and government supporters",
    lonlat: [37.2, 35.9], countries: ["760"],
    cc: [["sy", "Syria", "syria"]],
    summary: "In March 2025, violence on the Syrian coast killed large numbers of Alawite civilians. This case follows how pro-government commenters and Alawite communities talk about each other online.",
    rq: "How are relations between Alawite and pro-government commenters online after anti-Alawite violence on the ground? Can these online conversations give early warning signals of future pogroms?",
    platforms: [
      { name: "X", why: "Used by both camps and by the diaspora." },
      { name: "Telegram", why: "Main platform for the March 2025 hate speech, according to SEEN/CIR." }
    ],
    gap: "Facebook, Syria's dominant platform, cannot be collected.",
    periods: [
      { name: "Baseline", since: "2025-01-01", until: "2025-03-06", label: "2025-01-01 to 2025-03-05" },
      { name: "Coastal violence", since: "2025-03-06", until: "2025-03-16", label: "2025-03-06 to 2025-03-15" },
      { name: "Aftermath", since: "2025-03-16", until: "", label: "2025-03-16 onward" }
    ],
    groups: [
      { name: "Government supporters speaking about Alawites",
        query: `(فلول OR النصيرية OR نصيرية OR العلويين OR "الطائفة العلوية") (الساحل OR اللاذقية OR جبلة OR طرطوس OR بانياس OR حمص) lang:ar -filter:links since:2025-01-01`,
        notes: "فلول ⚠ (\"remnants\", a label equating Alawites with Assad loyalists); النصيرية ⚠ (derogatory term for Alawites)." },
      { name: "Alawites and sympathisers speaking about the government and its forces",
        query: `("الأمن العام" OR الجولاني OR الدواعش OR التكفيريين OR "حكومة الجولاني") (العلويين OR الساحل OR "مجازر الساحل" OR "إبادة العلويين") lang:ar -filter:links since:2025-01-01`,
        notes: "الجولاني (al-Sharaa's former nom de guerre, used pejoratively); الدواعش ⚠ and التكفيريين ⚠ (labels equating the forces with ISIS and takfiri groups)." },
      { name: "Direct exchanges between the two camps (replies only)",
        query: `(فلول OR النصيرية OR العلويين) ("الأمن العام" OR الجولاني OR الدواعش) lang:ar filter:replies since:2025-01-01`, notes: "" },
      { name: "Early-warning lexicon (mobilisation and calls to violence)",
        query: `(نفير OR "النفير العام" OR فزعة OR ثأر OR تطهير OR إبادة OR ذبح) (العلويين OR النصيرية OR فلول OR الساحل) lang:ar since:2025-01-01`,
        notes: "نفير / النفير العام (call to mobilise); فزعة (tribal call to arms); ثأر (revenge); تطهير ⚠ (cleansing); ذبح ⚠ (slaughter). Track volume over time: a rise before or after an incident is the signal to flag." },
      { name: "Diaspora and English-language discourse",
        query: `("Alawite massacre" OR "Alawite genocide" OR "coastal massacres" OR "Syrian coast") -filter:links since:2025-03-01`, notes: "" }
    ],
    extra: "Telegram: start from the channels named in the SEEN/CIR study (for example, \"Zeno Yasser Al-Mahameed Network\") and expand by forwards."
  },
  {
    id: "colombia",
    master: "(\"acuerdo de paz\" OR \"acuerdos de paz\" OR \"proceso de paz\" OR \"paz total\" OR JEP OR \"firmantes de paz\" OR to:PactoHistorico) AND Colombia since:2026-05-31 -filter:links",
    colorGroups: [{"label": "The topic: the peace process", "terms": ["acuerdo de paz", "acuerdos de paz", "proceso de paz", "paz total", "JEP", "firmantes de paz", "to:PactoHistorico"]}, {"label": "Optional: only posts by these accounts", "terms": ["from:ABDELAESPRIELLA", "from:PactoHistorico"], "optional": true}, {"label": "Place: Colombia (always keep it)", "terms": ["Colombia"], "anchor": true}],
    timeTip: "Posts since the first round of the 2026 presidential election (31 May 2026). Change it if you need another period.", region: "South America", short: "Colombia: peace process",
    title: "Colombia: right- and left-wing conversations about the peace process",
    lonlat: [-73.6, 3.6], countries: ["170"],
    cc: [["co", "Colombia", "colombia"]],
    summary: "Abelardo de la Espriella was elected president in June 2026 and took office in August. This case follows how the right and the left talk about the 2016 peace accords since then.",
    rq: "How have online sentiments about the Colombian peace accords changed since the 2026 elections?",
    platforms: [
      { name: "X", why: "Main venue for Colombian political debate, with the deepest research baseline." },
      { name: "TikTok", why: "An option." }
    ],
    gap: "",
    periods: [
      { name: "Campaign", since: "2026-01-01", until: "2026-06-22", label: "2026-01-01 to 2026-06-21" },
      { name: "President-elect", since: "2026-06-22", until: "2026-08-07", label: "2026-06-22 to 2026-08-06" },
      { name: "In office", since: "2026-08-07", until: "", label: "2026-08-07 onward" }
    ],
    groups: [
      { name: "Both camps on the peace process (partisan vocabulary)",
        query: `("acuerdo de paz" OR "paz total" OR JEP OR "firmantes de paz" OR "Segunda Marquetalia" OR FARC) (mamertos OR petristas OR guerrilleros OR narcoguerrilla OR castrochavismo OR paracos OR uribistas OR Espriella OR Cepeda) lang:es -filter:links`,
        notes: "mamertos ⚠ (slur for leftists); paracos ⚠ (slur equating the right with paramilitaries); narcoguerrilla and castrochavismo (labels used against the accords and the left)." },
      { name: "Anti-peace, critical of the accords",
        query: `("impunidad JEP" OR "paz con impunidad" OR narcoguerrilla OR castrochavismo OR "curules FARC" OR "Segunda Marquetalia" OR "paz total fracasó" OR "mano dura") lang:es -filter:links`, notes: "" },
      { name: "Pro-peace, supportive of implementation",
        query: `("implementación del acuerdo" OR "cumplir el acuerdo de paz" OR "firmantes de paz" OR reincorporación OR "líderes sociales asesinados" OR #NosEstánMatando OR #DefendamosLaPaz) lang:es -filter:links`, notes: "" },
      { name: "Posts by De la Espriella about the peace process",
        query: `from:ABDELAESPRIELLA (paz OR acuerdo OR JEP OR FARC OR "paz total" OR guerrilla OR firmantes)`, notes: "" },
      { name: "Replies to De la Espriella on the peace process",
        query: `to:ABDELAESPRIELLA (paz OR acuerdo OR JEP OR FARC OR guerrilla)`, notes: "" },
      { name: "Opposition posts and replies",
        query: `(from:PactoHistorico OR to:PactoHistorico) (paz OR acuerdo OR JEP OR firmantes OR Espriella)`,
        notes: "Add Iván Cepeda's account in the same way. [confirm handle]" }
    ],
    extra: "Add the period dates to each query to compare the campaign, the president-elect period and the first months in office."
  },
  {
    id: "colombia-un",
    master: "(\"Misión de Verificación\" OR \"Misión de la ONU\" OR \"ONU en Colombia\" OR to:MisionONUCol OR @MisionONUCol) AND Colombia -filter:links",
    colorGroups: [{"label": "The topic: the UN Verification Mission", "terms": ["Misión de Verificación", "Misión de la ONU", "ONU en Colombia"]}, {"label": "The Mission's account", "terms": ["to:MisionONUCol", "@MisionONUCol"], "home": "The topic: the UN Verification Mission"}, {"label": "Place: Colombia (always keep it)", "terms": ["Colombia"], "anchor": true}],
    timeTip: "No date set. Add one to focus on a moment, for example a Security Council meeting or the October 2026 mandate renewal.", region: "South America", short: "Colombia: UN Mission",
    title: "Colombia: the UN Verification Mission",
    lonlat: [-76.4, 7.4], countries: ["170"],
    cc: [["co", "Colombia", "colombia"]],
    summary: "The UN Verification Mission monitors the implementation of the 2016 peace agreement. This case follows how Colombians speak about the Mission and the UN's role in the peace process.",
    rq: "How do Colombian citizens evaluate UN missions in the peace process?",
    platforms: [{ name: "X", why: "Main venue for Colombian political debate; the Mission has an account there." }],
    gap: "",
    periods: [],
    groups: [
      { name: "Replies to the Mission's account", query: `to:MisionONUCol lang:es`, notes: "" },
      { name: "Replies mentioning the Mission",
        query: `(@MisionONUCol OR "Misión de Verificación" OR "Misión de la ONU" OR "ONU en Colombia" OR Jenča OR Jenca) lang:es filter:replies`, notes: "" },
      { name: "Evaluative posts (critical and supportive)",
        query: `("Misión de Verificación" OR "Misión de la ONU" OR "la ONU") ("acuerdo de paz" OR Colombia) (inútil OR injerencia OR "fuera la ONU" OR burócratas OR impunidad OR respaldo OR gracias OR necesaria OR apoyo) lang:es -filter:links`,
        notes: "inútil (useless); injerencia (interference); burócratas (bureaucrats); respaldo (backing)." }
    ],
    extra: "Useful moments to compare: Security Council meetings on Colombia (quarterly) and the mandate renewal in October 2026. Miroslav Jenča is the Special Representative."
  },
  {
    id: "venezuela",
    master: "(\"gobierno interino\" OR transición OR \"transición democrática\" OR elecciones) AND (Trump OR Rubio OR Washington OR \"casa blanca\") AND (legítimo OR ilegítimo OR tutelada OR protectorado OR colonia OR secuestro OR liberación OR libertad OR vendepatria OR escuálidos OR guarimberos OR pitiyanqui OR \"rodilla en tierra\" OR \"secuestro de Maduro\" OR enchufados OR boliburgueses OR narcorégimen OR \"la tiranía\" OR \"hasta el final\") AND Venezuela since:2026-01-03 -filter:links",
    colorGroups: [{"label": "The topic: the democratic transition", "terms": ["gobierno interino", "transición", "transición democrática", "elecciones"]}, {"label": "The topic: the US role", "terms": ["Trump", "Rubio", "Washington", "casa blanca"]}, {"label": "Qualifiers: how people judge it", "terms": ["legítimo", "ilegítimo", "tutelada", "protectorado", "colonia", "secuestro", "liberación", "libertad", "vendepatria"]}, {"label": "Political vernacular: left-wing (chavista)", "terms": ["escuálidos", "guarimberos", "pitiyanqui", "rodilla en tierra", "secuestro de Maduro"], "home": "Qualifiers: how people judge it"}, {"label": "Political vernacular: right-wing (opposition)", "terms": ["enchufados", "boliburgueses", "narcorégimen", "la tiranía", "hasta el final"], "home": "Qualifiers: how people judge it"}, {"label": "Place: Venezuela (always keep it)", "terms": ["Venezuela"], "anchor": true}],
    timeTip: "Posts since 3 January 2026, the day Maduro was captured. Change it if you need another period.", region: "South America", short: "Venezuela",
    title: "Venezuela: legitimacy of the US-led democratic transition",
    lonlat: [-66.9, 10.5], countries: ["862"],
    cc: [["ve", "Venezuela", "venezuela"], ["us", "United States", "united-states"]],
    summary: "Maduro was captured in a US operation on 3 January 2026. Delcy Rodríguez was sworn in as interim president on 5 January. This case follows how Venezuelans at home and abroad judge the transition and the US role in it.",
    rq: "How do Venezuelan citizens and diasporas evaluate the US-led democratic transition process?",
    platforms: [
      { name: "X", why: "Main venue for political debate." },
      { name: "TikTok and Instagram", why: "For diaspora content." }
    ],
    gap: "",
    periods: [{ name: "Since Maduro's capture", since: "2026-01-03", until: "", label: "2026-01-03 onward" }],
    groups: [
      { name: "Legitimacy of the transition and the US role",
        query: `(transición OR "transición democrática" OR "elecciones libres" OR "gobierno interino" OR Delcy) (Trump OR Rubio OR EEUU OR gringos OR imperio OR Washington) (legítimo OR ilegítimo OR tutelada OR protectorado OR colonia OR secuestro OR liberación OR libertad) lang:es -filter:links since:2026-01-03`,
        notes: "Three blocks: transition, US role, legitimacy judgement. If results are thin, drop the third block and code legitimacy by hand." },
      { name: "Whole spectrum, vernacular (transition only)",
        query: `(transición OR "transición democrática" OR "elecciones libres" OR "cronograma electoral" OR "falsa transición") (escuálidos OR guarimberos OR pitiyanqui OR vendepatria OR "rodilla en tierra" OR "secuestro de Maduro" OR "traición a Maduro" OR enchufados OR boliburgueses OR narcorégimen OR "la tiranía" OR "hasta el final" OR "Delcy no" OR chavistas OR opositores) lang:es -filter:links since:2026-01-03`,
        notes: "Chavista: escuálidos ⚠, guarimberos ⚠ (opposition, protesters); pitiyanqui ⚠, vendepatria ⚠ (pro-US, sellout); \"rodilla en tierra\" (loyalty slogan); \"secuestro de Maduro\" (capture framed as kidnapping); \"traición a Maduro\" (hardliners who reject Rodríguez). Opposition: enchufados ⚠, boliburgueses ⚠ (regime insiders); narcorégimen ⚠, \"la tiranía\" (the government); \"hasta el final\" (slogan associated with Machado)." },
      { name: "Diaspora",
        query: `(diáspora OR "venezolanos en el exterior" OR exilio OR exiliados OR migrantes OR "volver a Venezuela") (transición OR Delcy OR elecciones OR Trump OR "María Corina") lang:es -filter:links since:2026-01-03`,
        notes: "lang:es also returns Colombian and other non-Venezuelan posts; filter by account during coding." }
    ],
    extra: ""
  },
  {
    id: "centralasia",
    master: "(Баткен OR Ворух OR Исфара OR граница OR \"договор о границе\" OR \"чек ара\" OR сарҳад) AND (Кыргызстан OR Таджикистан OR Қирғизистон OR Тоҷикистон OR Kyrgyzstan OR Tajikistan) since:2025-03-01 -filter:links",
    colorGroups: [{"label": "The topic: the border", "terms": ["Баткен", "Ворух", "Исфара", "граница", "договор о границе", "чек ара", "сарҳад"]}, {"label": "Place: Kyrgyzstan and Tajikistan (always keep it)", "terms": ["Кыргызстан", "Таджикистан", "Қирғизистон", "Тоҷикистон", "Kyrgyzstan", "Tajikistan"], "anchor": true}],
    timeTip: "Posts since March 2025, when the border treaty was signed. Change it to look at the 2021 or 2022 clashes.", region: "Central Asia", short: "Kyrgyzstan · Tajikistan",
    title: "Kyrgyzstan and Tajikistan: the border conflict",
    lonlat: [70.6, 40.0], countries: ["417", "762"],
    cc: [["kg", "Kyrgyzstan", "kyrgyzstan"], ["tj", "Tajikistan", "tajikistan"]],
    summary: "Kyrgyzstan and Tajikistan fought deadly border clashes in 2021 and 2022, then signed a border treaty in March 2025. This case follows how Kyrgyz and Tajik users talk about the border and each other.",
    rq: "How are Tajik and Kyrgyz online relations shaped by border disputes?",
    platforms: [
      { name: "Instagram and Telegram", why: "Dominant in both countries." },
      { name: "VK", why: "For Russian-language groups." },
      { name: "X", why: "Volume will be low." }
    ],
    gap: "TikTok is officially blocked in Kyrgyzstan, so a TikTok sample will be skewed. Tajik content will be scarce because of state restrictions.",
    periods: [
      { name: "April 2021 clashes", since: "2021-04-28", until: "2021-05-16", label: "2021-04-28 to 2021-05-15" },
      { name: "September 2022 clashes", since: "2022-09-14", until: "2022-10-16", label: "2022-09-14 to 2022-10-15" },
      { name: "Border treaty", since: "2025-03-01", until: "2025-05-01", label: "signed 2025-03-13; compare 2025-03-01 to 2025-04-30" },
      { name: "Since the treaty", since: "2025-05-01", until: "", label: "2025-05-01 onward" }
    ],
    groups: [
      { name: "Russian (both sides)",
        query: `(Баткен OR Ворух OR Исфара OR Кок-Таш OR "договор о границе" OR "граница вечной дружбы") (кыргызы OR таджики OR агрессия OR провокация OR предательство)`,
        notes: "агрессия (aggression); провокация (provocation); предательство (betrayal, often used about land swaps). \"Граница вечной дружбы\" (border of eternal friendship) echoes the presidents' framing of the treaty and helps surface sarcasm." },
      { name: "Kyrgyz keywords (Instagram, Telegram)", query: `тажиктер OR "чек ара" OR Баткен OR "чек ара келишими"`,
        notes: "тажиктер (Tajiks) · чек ара (border) · Баткен · чек ара келишими (border agreement)." },
      { name: "Tajik keywords (Instagram, Telegram)", query: `қирғизҳо OR сарҳад OR Ворух OR "шартномаи сарҳадӣ"`,
        notes: "қирғизҳо (Kyrgyz) · сарҳад (border) · Ворух · шартномаи сарҳадӣ (border treaty)." },
      { name: "Hashtags to test", query: `#Баткен OR #Batken OR #Ворух OR #Исфара`, notes: "" }
    ],
    extra: "Reference outlets for the Telegram seed list (useful as nodes, not as opinion content): Kaktus.media, 24.kg, Turmush (Kyrgyz); Asia-Plus, Khovar, Avesta (Tajik)."
  },
  {
    id: "afghanistan",
    master: "(\"آموزش دختران\" OR \"حقوق زنان\" OR \"حقوق شرعی زنان\" OR \"آپارتاید جنسیتی\" OR #LetAfghanGirlsLearn OR \"girls' education\") AND (افغانستان OR Afghanistan OR \"امارت اسلامی\") -filter:links",
    colorGroups: [{"label": "The topic: women's rights and girls' education", "terms": ["آموزش دختران", "حقوق زنان", "حقوق شرعی زنان", "آپارتاید جنسیتی", "#LetAfghanGirlsLearn", "girls' education"]}, {"label": "Optional: only posts by the Taliban spokesperson", "terms": ["from:Zabehulah_M33"], "optional": true}, {"label": "Place: Afghanistan (always keep it)", "terms": ["افغانستان", "Afghanistan", "امارت اسلامی"], "anchor": true}],
    timeTip: "No date set. Add one to focus on a period, for example after a new decree.", region: "South Asia", short: "Afghanistan",
    title: "Afghanistan: women's rights, the Taliban and rights supporters",
    lonlat: [69.2, 34.5], countries: ["004"],
    cc: [["af", "Afghanistan", "afghanistan"]],
    summary: "Since returning to power, the Taliban have barred girls from secondary school and restricted women's work and movement. This case compares what Taliban actors say about women's rights online with what rights supporters say. It also compares both with policy on the ground.",
    rq: "To what extent do Taliban actors recognise the demands of women's rights online? How does this differ from policies on the ground?",
    platforms: [
      { name: "X", why: "The Taliban's preferred platform." },
      { name: "TikTok", why: "An option." }
    ],
    gap: "",
    periods: [],
    groups: [
      { name: "Posts by the Taliban spokesperson on women and girls",
        query: `from:Zabehulah_M33 (زنان OR ښځې OR دختران OR نجونې OR حجاب OR women OR girls OR education)`,
        notes: "[confirm handle: Pajhwok counted 13 X accounts in Zabihullah Mujahid's name]. Repeat with deputy spokesperson Hamdullah Fitrat and Suhail Shaheen [confirm handles]." },
      { name: "Pro-Taliban framing: rights \"within sharia\"",
        query: `("حقوق شرعی زنان" OR "در چارچوب شریعت" OR "د شریعت په رڼا" OR "امارت اسلامی") (زنان OR ښځې OR دختران OR حجاب) -filter:links`,
        notes: "\"Sharia rights of women\" and \"within the framework of sharia\" (Dari); \"in light of sharia\" (Pashto). These phrases mark recognition on the Taliban's own terms, which is the core of the research question." },
      { name: "Women's rights supporters",
        query: `(#LetAfghanGirlsLearn OR #StopGenderApartheid OR "آپارتاید جنسیتی" OR "نان کار آزادی" OR "حقوق زنان افغانستان" OR "آموزش دختران") -filter:links`,
        notes: "\"Gender apartheid\" (Dari); \"bread, work, freedom\" (slogan of Afghan women protesters)." },
      { name: "Exchanges between the two camps",
        query: `(to:Zabehulah_M33 OR "امارت اسلامی") (زنان OR دختران OR women OR girls) filter:replies`, notes: "" }
    ],
    extra: "Comparison with policy on the ground: set the online claims against the de facto authorities' decrees (for example, the 2024 Law on the Promotion of Virtue and Prevention of Vice) and UNAMA human rights updates."
  },
  {
    id: "caucasus",
    master: "(TRIPP OR \"маршрут Трампа\" OR \"Zəngəzur dəhlizi\" OR \"Зангезурский коридор\" OR \"sülh sazişi\" OR \"խաղաղության պայմանագիր\") AND (Հայաստան OR Ադրբեջան OR Azərbaycan OR Ermənistan OR Армения OR Азербайджан) since:2025-08-08 -filter:links",
    colorGroups: [{"label": "The topic: the peace deal and TRIPP", "terms": ["TRIPP", "маршрут Трампа", "Zəngəzur dəhlizi", "Зангезурский коридор", "sülh sazişi", "խաղաղության պայմանագիր"]}, {"label": "Place: Armenia and Azerbaijan (always keep it)", "terms": ["Հայաստան", "Ադրբեջան", "Azərbaycan", "Ermənistan", "Армения", "Азербайджан"], "anchor": true}],
    timeTip: "Posts since 8 August 2025, when the TRIPP declaration was signed. Change it to compare with before.", region: "South Caucasus", short: "Armenia · Azerbaijan",
    title: "Caucasus: Armenian and Azerbaijani conversations about each other and TRIPP",
    lonlat: [46.2, 40.0], countries: ["051", "031"],
    cc: [["am", "Armenia", "armenia"], ["az", "Azerbaijan", "azerbaijan"]],
    summary: "The joint declaration establishing the Trump Route for International Peace and Prosperity (TRIPP) was signed at the White House on 8 August 2025, alongside the initialling of the peace agreement. An implementation framework followed on 13 January 2026; the final treaty has not yet been signed.",
    rq: "How have Azerbaijani and Armenian sentiments about one another changed since the TRIPP accords?",
    platforms: [
      { name: "Telegram", why: "Main vector of mutual hate speech since 2020, according to DFRLab." },
      { name: "VK and X", why: "For Russian-language amplification." },
      { name: "Instagram", why: "Widely used in both countries." }
    ],
    gap: "",
    periods: [
      { name: "Before the accords", since: "2025-06-01", until: "2025-08-08", label: "2025-06-01 to 2025-08-07" },
      { name: "After the accords", since: "2025-08-08", until: "2025-10-01", label: "2025-08-08 to 2025-09-30" },
      { name: "Implementation", since: "2026-01-13", until: "", label: "2026-01-13 onward" }
    ],
    groups: [
      { name: "Armenian side", query: `(TRIPP OR Ադրբեջան OR ադրբեջանցիներ OR թուրք OR Սյունիք) -filter:links since:2025-06-01`,
        notes: "թուրք ⚠ (\"Turk\", used for Azerbaijanis); Սյունիք (Syunik, the province TRIPP crosses)." },
      { name: "Azerbaijani side", query: `(TRIPP OR "Zəngəzur dəhlizi" OR ermənilər OR Ermənistan OR "Qərbi Azərbaycan") -filter:links since:2025-06-01`,
        notes: "\"Qərbi Azərbaycan\" (\"Western Azerbaijan\", an irredentist frame for Armenia)." },
      { name: "Russian-language (both sides and Russian amplifiers)",
        query: `(TRIPP OR "маршрут Трампа" OR "Зангезурский коридор") (армяне OR азербайджанцы OR Пашинян OR Алиев OR хач) -filter:links since:2025-06-01`,
        notes: "хач ⚠ (racist term, most often aimed at Armenians)." }
    ],
    extra: "Telegram seed channels (from published research): Bez Tormozov and Caliber (pro-government Azerbaijani); Rybar, Colonelcassad, WarGonzo (Russian channels that cover Armenia). Use DFRLab's 2023 study as the pre-accord baseline."
  },
  {
    id: "sudan",
    master: "(\"وقف إطلاق النار\" OR هدنة OR مفاوضات OR \"منبر جدة\" OR الرباعية OR \"لا للحرب\" OR \"حكم مدني\") AND (الجيش OR \"الدعم السريع\" OR صمود) AND (السودان OR الفاشر OR الخرطوم) lang:ar -filter:links",
    colorGroups: [{"label": "The topic: conditions for peace", "terms": ["وقف إطلاق النار", "هدنة", "مفاوضات", "منبر جدة", "الرباعية", "لا للحرب", "حكم مدني"]}, {"label": "The actors", "terms": ["الجيش", "الدعم السريع", "صمود"]}, {"label": "Place: Sudan (always keep it)", "terms": ["السودان", "الفاشر", "الخرطوم"], "anchor": true}],
    timeTip: "Posts since 26 October 2025, around the fall of El Fasher. Change the date to compare periods.", region: "East Africa", short: "Sudan",
    title: "Sudan: conditions for peace",
    lonlat: [32.5, 15.6], countries: ["729"],
    cc: [["sd", "Sudan", "sudan"]],
    summary: "The war between the Sudanese Armed Forces (SAF) and the Rapid Support Forces (RSF) continues alongside several mediation tracks. This case compares the conditions for peace set by each side's supporters and by civilians.",
    rq: "How do the conditions for peace set by Sudanese citizens compare with those of the RSF and the SAF?",
    platforms: [{ name: "X, Telegram, TikTok", why: "X suspended Hemedti's and the RSF's official accounts in October 2024; follow where that messaging moved." }],
    gap: "",
    periods: [],
    groups: [
      { name: "SAF and supporters",
        query: `(الجيش OR "القوات المسلحة" OR "بل بس") ("لا تفاوض" OR "إعلان جدة" OR "خروج الدعم السريع" OR حسم OR استسلام OR جنجويد) lang:ar -filter:links`,
        notes: "\"No negotiation\"; \"Jeddah Declaration\"; \"RSF withdrawal\"; حسم (decisive military victory); استسلام (surrender); جنجويد ⚠ (Janjaweed, label for the RSF)." },
      { name: "RSF and supporters",
        query: `("الدعم السريع" OR تأسيس OR "حكومة تأسيس") ("دولة 56" OR "دولة ٥٦" OR "سودان جديد" OR هدنة OR "وقف إطلاق النار" OR الكيزان) lang:ar -filter:links`,
        notes: "تأسيس (Tasis, the RSF-led parallel government); \"دولة 56\" (\"the 1956 state\", RSF framing against the post-independence elite); \"New Sudan\"; truce; ceasefire; الكيزان ⚠ (label for Islamists and the SAF camp). Search both Western and Arabic numerals." },
      { name: "Civilians and anti-war voices",
        query: `("لا للحرب" OR "وقف الحرب" OR "حكم مدني" OR صمود OR العدالة OR "عودة النازحين") lang:ar -filter:links`,
        notes: "\"No to war\"; \"stop the war\"; \"civilian rule\"; Sumud (civilian coalition); justice; \"return of the displaced\"." },
      { name: "Mediation tracks", query: `(الرباعية OR "خارطة الطريق" OR "منبر جدة" OR مفاوضات) السودان lang:ar -filter:links`,
        notes: "The Quad (United States, Saudi Arabia, UAE, Egypt); \"roadmap\"; \"Jeddah platform\"; negotiations." }
    ],
    extra: "Telegram reference stream: CIR's Sudan Witness channel, \"Shahid Al Sudan\"."
  },
  {
    id: "bougainville", region: "Oceania", short: "Bougainville",
    timeTip: "No date set. Add one to focus on a moment, for example since the tabling in Parliament on 27 August 2026.",
    /* Emillie's starting query (29 Nov). Fixed a missing quote and OR after "One Papua New Guinea".
       Indonesian terms added as a draft, to be checked. */
    master: `("independence" OR "Kuri Resolution" OR Toroama OR "Me'ekamui" OR "free Bougainville" OR indipendens OR independens OR fridom OR "national unity" OR "secession" OR "break up" OR "one PNG" OR "One Papua New Guinea" OR "Melanesian Framework" OR Australia OR Albanese OR Canberra OR Panguna OR "Pacific security" OR kemerdekaan OR merdeka OR "Papua Nugini") AND (Bougainville OR Bogenvil) -filter:links`,
    colorGroups: [
      { label: "Terms referring to the independence process", terms: ["independence", "Kuri Resolution", "Toroama", "Me'ekamui"] },
      { label: "Pro-independence terms", terms: ["free Bougainville", "indipendens", "independens", "fridom"] },
      { label: "Anti-independence terms", terms: ["national unity", "secession", "break up", "one PNG", "One Papua New Guinea", "Melanesian Framework"] },
      { label: "Terms relevant to Australian actors", terms: ["Australia", "Albanese", "Canberra", "Panguna", "Pacific security"] },
      { label: "Indonesian terms (draft)", terms: ["kemerdekaan", "merdeka", "Papua Nugini"] },
      { label: "Place: Bougainville (always keep it)", terms: ["Bougainville", "Bogenvil"], anchor: true }
    ],
    title: "Bougainville: the independence process",
    lonlat: [155.4, -6.2], countries: ["598"],
    cc: [["pg", "Papua New Guinea", "papua-new-guinea"], ["au", "Australia", "australia"], ["id", "Indonesia", "indonesia"]],
    summary: "Bougainville voted 97.7% for independence in 2019. The result was tabled in Papua New Guinea's Parliament on 27 August 2026; ratification needs 75% of MPs. A vote was reported to begin on 24 November 2026. Check the outcome before collecting.",
    rq: "What are regional (Australian, Papua New Guinean and Bougainvillean) sentiments about Bougainville's independence process?",
    platforms: [
      { name: "X and TikTok", why: "Collectable, but expect low volume from Bougainville itself." },
      { name: "Instagram", why: "An option." }
    ],
    gap: "Facebook, the dominant platform in PNG and Bougainville, cannot be collected.",
    periods: [
      { name: "Lead-up", since: "2026-06-01", until: "2026-08-27", label: "2026-06-01 to 2026-08-26" },
      { name: "Tabling and debate", since: "2026-08-27", until: "2026-11-24", label: "2026-08-27 to 2026-11-23" },
      { name: "Vote", since: "2026-11-24", until: "", label: "2026-11-24 onward" }
    ],
    groups: [
      { name: "Bougainvillean voices",
        query: `("Bougainville independence" OR "Kuri Resolution" OR Toroama OR "97.7" OR "Me'ekamui" OR "free Bougainville") -filter:links since:2026-06-01`, notes: "" },
      { name: "Papua New Guinean voices",
        query: `Bougainville (Marape OR "national unity" OR secession OR "break up" OR "one PNG" OR "Melanesian Framework" OR "75 percent") -filter:links since:2026-06-01`, notes: "" },
      { name: "Australian voices",
        query: `Bougainville (Australia OR Albanese OR Canberra OR Panguna OR "Pacific security") -filter:links since:2026-06-01 lang:en`,
        notes: "Panguna: the copper mine at the root of the conflict." },
      { name: "Tok Pisin (test)", query: `(Bogenvil OR Bougainville) (indipendens OR independens OR fridom)`, notes: "" }
    ],
    extra: ""
  }
];

/* Platforms and free collection tools (from the lab instructions and the Methods & tool directory). */
const PLATFORM_TOOLS = [
  { platform: "X", tool: "Zeeschuimer", url: "https://github.com/digitalmethodsinitiative/zeeschuimer", data: "Posts, replies, quotes; author, followers, date, likes, reposts, replies, views, hashtags, links, media" },
  { platform: "TikTok", tool: "Zeeschuimer", url: "https://github.com/digitalmethodsinitiative/zeeschuimer", data: "Videos and comments; caption, author, date, plays, likes, shares, comments, music, hashtags" },
  { platform: "Instagram", tool: "Zeeschuimer", url: "https://github.com/digitalmethodsinitiative/zeeschuimer", data: "Posts and reels; caption, author, date, likes, comments, media" },
  { platform: "Threads, Truth Social, Gab, Pinterest, 9gag, Imgur, Douyin, RedNote, Weibo", tool: "Zeeschuimer", url: "https://github.com/digitalmethodsinitiative/zeeschuimer", data: "Posts as they load in the browser, with their metadata" },
  { platform: "Telegram", tool: "4CAT", url: "https://github.com/digitalmethodsinitiative/4cat", data: "Messages from public channels and groups; date, views, forwards, replies, media" },
  { platform: "Telegram", tool: "Telemetry", url: "https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetry", data: "Search of public messages and channels; engagement and mentioned channels (15 free searches a day)" },
  { platform: "Telegram", tool: "TGStat", url: "https://bellingcat.gitbook.io/toolkit/more/all-tools/tgstat", data: "Channel statistics: subscribers, reach, views, shares, mentions" },
  { platform: "VK", tool: "4CAT", url: "https://github.com/digitalmethodsinitiative/4cat", data: "Posts and comments from public communities [check which modules are enabled]" },
  { platform: "Bluesky, 4chan, Tumblr", tool: "4CAT", url: "https://github.com/digitalmethodsinitiative/4cat", data: "Posts collected directly from these platforms" },
  { platform: "YouTube", tool: "YouTube Data Tools", url: "https://www.digitalmethods.net/Dmi/ToolYouTubeDataTools", data: "Videos, channels and comments via the YouTube API" },
  { platform: "Facebook", tool: "Who Posted What", url: "https://bellingcat.gitbook.io/toolkit/more/all-tools/who-posted-what", data: "Keyword search of public posts within a date range (no export)" },
  { platform: "Facebook, Instagram, Threads", tool: "Meta Content Library", url: "https://bellingcat.gitbook.io/toolkit/more/all-tools/meta-content-library", data: "Eligible public posts; approved researchers only" },
  { platform: "Fringe platforms (Telegram, Gab, Truth Social, VK, Rumble and others)", tool: "Open Measures", url: "https://bellingcat.gitbook.io/toolkit/more/all-tools/open-measures", data: "Archived posts; timelines and activity (free public version)" }
];

/* ---------- Emillie's edits of 30 November 2026 (research questions, queries, coding hints) ----------
   Applied on top of the cases above. Location uses X's place markers (place_country:, place:),
   which only match posts that carry a location tag. Syntax fixes are listed in the thread. */
const GENERIC_ACTORS = "Type of actor: politician, user, news media, government, civil society, influencer, etc.";
const SYRIA_ACCOUNTS = ["SyPresidency", "syriagovernment", "_abduljabbar__", "abo_ahmad_noor", "Ahmadaboalmged", "alzoubiasad", "AmerAlsheikh0", "DrZaineddin", "GeorgeSabra_sy", "Houssen_Hammadi", "MustafaSejari", "NAMS_SY", "RubaHabosh", "SDCPressT", "STMAbdurrahman", "syriakyup", "yahya_alaridi", "YaserAbdulrahim"];
const TALIBAN_ACCOUNTS = ["Zabehulah_M33", "MoFA_Afg", "moiafghanistan", "afghanistanmof", "SupremeCourt_af", "Molsa_gov_af", "MAIL_AF", "MRRDAfghanistan", "aidafghanistan", "AfgConsulateDxb"];
const CASE_UPDATES = {
  syria: {
    rq: "How are relations between Alawite and pro-government commenters online after anti-Alawite violence on the ground? Can these online conversations give early warning signals of future violence?",
    /* One query, two halves only: government accounts talking about Alawites, OR Alawite profiles talking about the government.
       14 of the 18 accounts fit within 500 characters (the last four are left out but coloured if participants add them). */
    master: `(((العلويين OR العلويون OR "الطائفة العلوية" OR نصيريون OR بقايا) (${SYRIA_ACCOUNTS.slice(0, 14).map(a => "from:" + a).join(" OR ")})) OR ((bio:علوي OR bio_name:علوي OR bio:alawite OR bio_name:alawite) (الحكومة OR الشرع OR الجولاني OR "الأمن العام"))) since:2025-03-01`,
    colorGroups: [
      { label: "Words for the Alawite community", terms: ["العلويين", "العلويون", "الطائفة العلوية", "نصيريون", "بقايا"] },
      { label: "Government and government-supporting accounts", terms: SYRIA_ACCOUNTS.map(a => "from:" + a) },
      { label: "Alawite communities (words in the profile)", terms: ["bio:علوي", "bio_name:علوي", "bio:alawite", "bio_name:alawite"] },
      { label: "Words for the government and its forces", terms: ["الحكومة", "الشرع", "الجولاني", "الأمن العام"] }
    ],
    timeTip: "Posts from 1 March 2025, just before the coastal violence. Change the date to compare periods.",
    actorHint: "Government or government supporter; Alawite community member; other.",
    positionHints: []
  },
  colombia: {
    title: "Colombia: public sentiments about the peace process before and after the 2026 elections",
    rq: "How have online sentiments about the Colombian peace accords changed since the 2026 elections?",
    master: `("acuerdo de paz" OR "acuerdos de paz" OR "proceso de paz" OR "el acuerdo final" OR "la paz total" OR "paz estable y duradera" OR "paz con legalidad" OR (paz farsa) OR (paz impunidad) OR to:PactoHistorico) place_country:CO since:2026-05-31`,
    colorGroups: [
      { label: "The topic: the peace process", terms: ["acuerdo de paz", "acuerdos de paz", "proceso de paz", "el acuerdo final", "la paz total", "paz estable y duradera", "paz con legalidad", "paz", "farsa", "impunidad", "to:PactoHistorico"] },
      { label: "Location: Colombia", terms: ["place_country:CO"], anchor: true }
    ],
    timeTip: "Posts since the first round of the 2026 presidential election (31 May 2026). Change it if you need another period.",
    actorHint: GENERIC_ACTORS,
    positionHints: ["The peace accords need to be reverted", "The peace accords are a necessity for political unity"]
  },
  "colombia-un": {
    rq: "How do Colombian citizens evaluate the UN Verification mission in Colombia?",
    /* Emillie's query (30 Nov): the Mission's own posts are left out with -from:MisionONUCol */
    master: `("Misión de Verificación" OR "Misión de la ONU" OR "ONU en Colombia" OR to:MisionONUCol) -from:MisionONUCol since:2026-03-01`,
    colorGroups: [
      { label: "The topic: the UN Verification Mission", terms: ["Misión de Verificación", "Misión de la ONU", "ONU en Colombia"] },
      { label: "Replies to the Mission's account", terms: ["to:MisionONUCol"], home: "The topic: the UN Verification Mission" }
    ],
    timeTip: "Posts from 1 March 2026, so you see the months before and after the elections of 31 May. Change it if you need another period.",
    actorHint: GENERIC_ACTORS,
    positionHints: ["The UN mission is biased against Colombian victims", "The UN mission is ineffective"]
  },
  venezuela: {
    rq: "How do Venezuelan citizens and US-based diasporas evaluate the US-led democratic transition process?",
    /* Emillie's tested query (30 Nov), verbatim. */
    master: `(Venezuela OR Caracas) (transición OR "gobierno interino" OR "gobierno de transición" OR elecciones OR amnistía OR "presos políticos" OR "reconciliación nacional" OR Delcy OR Machado OR Maduro) (place_country:US OR place_country:VE) since:2026-01-03`,
    colorGroups: [
      { label: "Place: Venezuela (always keep it)", terms: ["Venezuela", "Caracas"], anchor: true },
      { label: "The topic: the transition", terms: ["transición", "gobierno interino", "gobierno de transición", "elecciones", "amnistía", "presos políticos", "reconciliación nacional", "Delcy", "Machado", "Maduro"] },
      { label: "Location: Venezuela (Venezuelan users)", terms: ["place_country:VE"], home: "Location: the United States (the diaspora)" },
      { label: "Location: the United States (the diaspora)", terms: ["place_country:US"], home: "Location: Venezuela (Venezuelan users)" }
    ],
    timeTip: "Posts since 3 January 2026, the day Maduro was captured. Change it if you need another period.",
    actorHint: "Venezuelan diaspora; Venezuelan local.",
    positionHints: ["The transition process is a farce by imperialist forces", "We need amnesty for political prisoners for the transition to take place"]
  },
  centralasia: {
    rq: "How do Tajik and Kyrgyz users talk about their respective border disputes?",
    master: `(Баткен OR Ворух OR Воруха OR Исфара OR Исфары OR граница OR "договор о границе" OR "чек ара" OR сарҳад) (place_country:TJ OR place_country:KG) since:2025-03-01`,
    colorGroups: [
      { label: "The topic: the border", terms: ["Баткен", "Ворух", "Воруха", "Исфара", "Исфары", "граница", "договор о границе", "чек ара", "сарҳад"] },
      { label: "Location: Tajikistan", terms: ["place_country:TJ"], home: "Location: Kyrgyzstan" },
      { label: "Location: Kyrgyzstan", terms: ["place_country:KG"], home: "Location: Tajikistan" }
    ],
    timeTip: "Posts since March 2025, when the border treaty was signed. Change it to look at the 2021 or 2022 clashes.",
    actorHint: "Tajik actor; Kyrgyz actor.",
    positionHints: ["The conflict is inevitable because of the way our countries are demarcated", "We cannot prevent people from getting the natural resources they need"]
  },
  afghanistan: {
    rq: "To what extent do Taliban actors recognise the demands of women's rights online? How does this differ from policies on the ground?",
    master: `(${TALIBAN_ACCOUNTS.map(a => "from:" + a).join(" OR ")}) (زنان OR بانوان OR دختران OR ښځې OR ښځو OR نجونې OR نجونو OR women OR girls) (آموزش OR تعلیم OR مکتب OR مکاتب OR دانشگاه OR پوهنتون OR ښوونځی OR "زده کړه" OR کار OR اشتغال OR وظیفه OR دندې OR education OR school OR university OR work OR employment OR jobs) since:2021-08-15`,
    colorGroups: [
      { label: "Taliban government accounts", terms: TALIBAN_ACCOUNTS.map(a => "from:" + a), anchor: true },
      { label: "Women and girls", terms: ["زنان", "بانوان", "دختران", "ښځې", "ښځو", "نجونې", "نجونو", "women", "girls"], anchor: true },
      { label: "Education and work", terms: ["آموزش", "تعلیم", "مکتب", "مکاتب", "دانشگاه", "پوهنتون", "ښوونځی", "زده کړه", "کار", "اشتغال", "وظیفه", "دندې", "education", "school", "university", "work", "employment", "jobs"], anchor: true }
    ],
    timeTip: "Since the Taliban takeover (15 August 2021).",
    actorHint: "Type of ministry (for example foreign affairs, interior, labour, education), or spokesperson.",
    positionHints: ["Women have a dedicated space in the Afghan economy", "Women will tend to caretaking roles", "We do not discriminate against women"]
  },
  caucasus: {
    rq: "How have Azerbaijani and Armenian sentiments about one another changed since the TRIPP accords?",
    /* Emillie's tested query (30 Nov), with outer brackets so the date applies to both halves. */
    master: `((erməni OR ermənilər OR Ermənistan OR Ermənistanın OR Ermənistana OR Paşinyan) OR (Ադրբեջան OR Ադրբեջանի OR ադրբեջանցիներ OR ադրբեջանցի OR Ալիև)) since:2025-08-08`,
    colorGroups: [
      { label: "Azerbaijani users on Armenia and Armenians", terms: ["erməni", "ermənilər", "Ermənistan", "Ermənistanın", "Ermənistana", "Paşinyan"] },
      { label: "Armenian users on Azerbaijan and Azerbaijanis", terms: ["Ադրբեջան", "Ադրբեջանի", "ադրբեջանցիներ", "ադրբեջանցի", "Ալիև"] }
    ],
    timeTip: "Posts since 8 August 2025, when the TRIPP declaration was signed.",
    actorHint: "Armenian actor; Azerbaijani actor.",
    positionHints: []
  },
  sudan: {
    rq: "How do the conditions for peace set by Sudanese citizens compare with those of the RSF and the SAF?",
    /* Emillie's tested query (1 Dec), verbatim. Religious greetings and formulas are left out. */
    master: `("السلام في السودان" OR "عملية السلام" OR "اتفاق السلام" OR "مفاوضات السلام" OR "محادثات السلام" OR "وقف إطلاق النار" OR هدنة) السودان -"السلام عليكم" -"عليه السلام" -"عليها السلام" -"صلى الله عليه وسلم" since:2025-10-26`,
    colorGroups: [
      { label: "The topic: peace talks and ceasefire", terms: ["السلام في السودان", "عملية السلام", "اتفاق السلام", "مفاوضات السلام", "محادثات السلام", "وقف إطلاق النار", "هدنة"] },
      { label: "Place: Sudan (always keep it)", terms: ["السودان"], anchor: true }
    ],
    timeTip: "Posts since 26 October 2025, around the fall of El Fasher. Change the date to compare periods.",
    actorHint: "Citizen; RSF or RSF supporter; SAF or SAF supporter; other.",
    positionHints: []
  },
  bougainville: {
    rq: "What are regional (Australian, Papua New Guinean and Bougainvillean) sentiments about Bougainville's independence process?",
    /* Tested query (1 Dec). No location filter: where users are from is coded in Sample & classify. */
    master: `Bougainville ("Melanesian Framework" OR independence OR "Kuri Resolution" OR sovereignty OR secession OR indipendens OR fridom OR kemerdekaan OR "Resolusi Kuri" OR kedaulatan OR "pemisahan diri")`,
    colorGroups: [
      { label: "Place: Bougainville (always keep it)", terms: ["Bougainville"], anchor: true },
      { label: "English terms for the independence process", terms: ["Melanesian Framework", "independence", "Kuri Resolution", "sovereignty", "secession"] },
      { label: "Tok Pisin terms", terms: ["indipendens", "fridom"] },
      { label: "Indonesian terms", terms: ["kemerdekaan", "Resolusi Kuri", "kedaulatan", "pemisahan diri"] }
    ],
    timeTip: "No date set. Add one to focus on a moment, for example since the tabling in Parliament on 27 August 2026.",
    actorHint: "Australian user; Papua New Guinean or Bougainvillean user; Indonesian user.",
    positionHints: []
  }
};
/* every country a case looks at, for the map highlight (ISO 3166-1 numeric) */
const CASE_COUNTRIES = { venezuela: ["862", "840"], bougainville: ["598", "036", "360"], centralasia: ["417", "762"], caucasus: ["051", "031"] };
CASES.forEach(c => { if (CASE_COUNTRIES[c.id]) c.countries = CASE_COUNTRIES[c.id]; });
CASES.forEach(c => { if (CASE_UPDATES[c.id]) Object.assign(c, CASE_UPDATES[c.id]); (c.extraQueries || []).forEach(x => { if (!x.query) x.query = c.master; }); });
CASES.push({
  id: "israel", region: "Middle East", short: "Israel: war crimes debate",
  title: "Israeli debates about war crimes",
  lonlat: [34.6, 31.0], countries: ["376"],
  cc: [["il", "Israel", "israel"]],
  summary: "Allegations of war crimes against the Israel Defense Forces (IDF) have been raised by UN bodies, courts and NGOs since October 2023. This case follows how Israeli users talk about these allegations in Hebrew.",
  rq: "How are Israeli citizens talking about war crime allegations against the IDF?",
  master: `(נז״א OR "פשע מלחמה" OR "פשעי מלחמה") (צה״ל OR צהל OR ישראל OR "ממשלת ישראל")`,
  colorGroups: [
    { label: "The topic: war crimes", terms: ["נז״א", "פשע מלחמה", "פשעי מלחמה"], anchor: true },
    { label: "Who is accused: the IDF, Israel, its government", terms: ["צה״ל", "צהל", "ישראל", "ממשלת ישראל"], anchor: true }
  ],
  timeTip: "No date set. Add one to compare periods.",
  actorHint: GENERIC_ACTORS,
  positionHints: ["Allegations of war crimes are biased", "Allegations of war crimes need more attention", "Hamas has committed war crimes"],
  platforms: [{ name: "X", why: "Used by Israeli politicians, journalists and citizens." }],
  gap: "", periods: [], groups: [], extra: ""
});

/* The 2026 Minab school attack (added 30 Nov). Event: a strike on the Shajareh Tayyebeh elementary school in Minab,
   Hormozgan province, Iran, on 28 February 2026 (Amnesty International, 16 March 2026; Airwars, USIR260228a). */
CASES.push({
  id: "minab", region: "North America", short: "US: Minab school attack",
  title: "US debates about the 2026 Minab school attack",
  lonlat: [-98.5, 39.5], countries: ["840", "364"],
  cc: [["us", "United States", "united-states"]],
  summary: "On 28 February 2026, a strike hit the Shajareh Tayyebeh elementary school in Minab, in Iran's Hormozgan province, killing more than 150 people, most of them children. Amnesty International and a UN fact-finding mission found the United States responsible. This case follows how people in the US talk about the attack.",
  rq: "How are US citizens talking about the 2026 Minab school attack?",
  /* Emillie's final query (1 Dec), verbatim. No location filter: US users are identified when coding. */
  master: `("Minab school" OR "school in Minab" OR "Minab strike" OR "Shajareh Tayyebeh" OR "school in Iran" OR "Iranian school" OR "Iran school strike" OR ("girls school" Iran)) -prison since:2026-02-28`,
  colorGroups: [
    { label: "The event: the Minab school attack", terms: ["Minab school", "school in Minab", "Minab strike", "Shajareh Tayyebeh", "school in Iran", "Iranian school", "Iran school strike", "girls school", "Iran"] }
  ],
  timeTip: "Posts since 28 February 2026, the day of the strike. Change it to look at a later moment, for example the UN report in September 2026.",
  actorHint: "US user or non-US user; and type of actor: politician, user, news media, government, civil society, influencer, etc.",
  positionHints: ["The attack was a war crime and those responsible must be held accountable", "The attack was a tragic mistake caused by outdated intelligence", "Iran is to blame for placing a school next to a military site"],
  platforms: [{ name: "X", why: "Used by US politicians, journalists, veterans and activists." }],
  gap: "", periods: [], groups: [], extra: ""
});

/* map and sidebar names: "Country: topic" */
const SHORTS = { syria: "Syria: Alawites and the government", venezuela: "Venezuela: the transition", centralasia: "Kyrgyzstan · Tajikistan: the border",
  afghanistan: "Afghanistan: women's rights", caucasus: "Armenia · Azerbaijan: after TRIPP", sudan: "Sudan: conditions for peace", bougainville: "Bougainville: independence" };
CASES.forEach(c => { if (SHORTS[c.id]) c.short = SHORTS[c.id]; });
