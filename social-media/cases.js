/* Case studies for the social media analysis lab.
   status "ready": actors + starter queries come from Emillie's exercise plan.
   status "draft": pairs and/or starter queries were drafted for the site and
   still need checking (marked "tbc" on the page).
   `countries` are ISO 3166-1 numeric codes, used to highlight the map. */
const CASES = [
  {
    id: "syria",
    region: "Middle East",
    title: "Syria: sectarian discourse after the March 2025 coastal violence",
    lonlat: [35.9, 35.4],
    countries: ["760"],
    status: "ready",
    summary: "In March 2025, violence on the Syrian coast killed large numbers of civilians, many of them Alawite. This case looks at how government supporters and Alawite communities talk about the events, about the new security forces, and about each other.",
    focus: "How do government supporters and Alawite users frame the coastal violence, and who is blamed?",
    actors: ["Government supporters", "Alawite community", "Diaspora and foreign amplifiers"],
    pairs: [
      { side: "A", who: "Government supporters", queries: ["الأمن العام", "فلول", "الساحل السوري"], gloss: ["General Security", "\"remnants\" (of the old regime)", "the Syrian coast"] },
      { side: "B", who: "Alawite community", queries: ["العلويين", "الأمن العام", "الساحل السوري"], gloss: ["the Alawites", "General Security", "the Syrian coast"] }
      ,{ side: "C", who: "Diaspora and foreign amplifiers", queries: [], gloss: [] }
    ],
    langs: ["ar"],
    trends: "sy",
    platforms: [
      { name: "X", why: "Default for this lab. Active Arabic-language political debate and diaspora amplifiers." },
      { name: "Facebook", why: "Very widely used inside Syria, including local community pages.", tbc: true },
      { name: "Telegram", why: "News and mobilisation channels on both sides (collect with 4CAT, not in this session)." }
    ]
  },
  {
    id: "caucasus",
    region: "South Caucasus",
    title: "Caucasus: the Armenia–Azerbaijan peace process",
    lonlat: [46.2, 40.0],
    countries: ["051", "031"],
    status: "draft",
    summary: "After the August 2025 Washington agreement and the proposed TRIPP transit route, Armenia and Azerbaijan are moving towards a peace treaty. This case compares how Azerbaijani-speaking and Armenian-speaking users talk about peace, the route and each other after the agreement.",
    focus: "How do Azerbaijani- and Armenian-speaking users talk about the peace process, and do they acknowledge each other's concerns?",
    actors: ["Azerbaijani-speaking users", "Armenian-speaking users", "Government and opposition voices on both sides"],
    pairs: [
      { side: "A", who: "Azerbaijani-speaking users", queries: ["sülh sazişi", "Zəngəzur dəhlizi", "TRIPP"], gloss: ["peace agreement", "Zangezur corridor", "Trump Route (TRIPP)"], tbc: true },
      { side: "B", who: "Armenian-speaking users", queries: ["խաղաղության պայմանագիր", "TRIPP", "Սյունիք"], gloss: ["peace treaty", "Trump Route (TRIPP)", "Syunik (the region the route crosses)"], tbc: true }
      ,{ side: "C", who: "Officials on both sides", queries: [], gloss: [] }
    ],
    langs: ["az", "hy"],
    trends: "am",
    trends2: "az",
    platforms: [
      { name: "X", why: "Default for this lab. Smaller user base in both countries, but used by officials, journalists and diaspora." },
      { name: "Facebook", why: "The main platform for political discussion in Armenia and Azerbaijan.", tbc: true },
      { name: "Telegram", why: "Popular news channels, especially Russian-language ones (4CAT, not in this session)." }
    ]
  },
  {
    id: "colombia",
    region: "South America",
    title: "Colombia: the peace process and the UN Verification Mission",
    lonlat: [-74.1, 4.6],
    countries: ["170"],
    status: "ready",
    summary: "Around the 2026 presidential election, the 2016 peace agreement is again a dividing line. This case looks at how the Pacto Histórico camp and the camp around Abelardo de la Espriella speak about the peace process, about each other and about the UN Verification Mission.",
    focus: "How do the two political camps talk about the peace agreement and the UN's role in it?",
    actors: ["Pacto Histórico camp (Petro's coalition)", "Camp around Abelardo de la Espriella", "UN Verification Mission"],
    pairs: [
      { side: "A", who: "Pacto Histórico camp", queries: ["@ABDELAESPRIELLA", "Pacto Histórico", "acuerdo de paz"], gloss: ["De la Espriella's account", "Petro's coalition", "peace agreement"] },
      { side: "B", who: "De la Espriella camp", queries: ["@PactoHistorico", "De la Espriella", "acuerdo de paz"], gloss: ["Pacto Histórico's account", "Abelardo de la Espriella", "peace agreement"] }
      ,{ side: "C", who: "UN Verification Mission", queries: ["Misión de Verificación", "acuerdo de paz ONU"], gloss: ["the Verification Mission", "peace agreement UN"], tbc: true }
    ],
    pairNote: "The search words for each camp include the other camp's name or account, so you see how each side speaks about the other. Camp names are used instead of government and opposition because those roles changed with the August 2026 transfer of power.",
    pairNoteTbc: true,
    langs: ["es"],
    trends: "co",
    platforms: [
      { name: "X", why: "Default for this lab. Central to Colombian political debate; candidates and parties are very active." },
      { name: "TikTok", why: "Growing fast for campaign content among younger voters." },
      { name: "Facebook", why: "Still the largest platform by users.", tbc: true }
    ]
  },
  {
    id: "sudan",
    region: "East Africa",
    title: "Sudan: SAF and RSF supporters",
    lonlat: [25.35, 13.63],
    countries: ["729"],
    status: "ready",
    summary: "The war between the Sudanese Armed Forces (SAF) and the Rapid Support Forces (RSF) is fought online too, especially around the siege and fall of El Fasher. This case compares how each side's supporters describe the other and the events in El Fasher.",
    focus: "How do SAF and RSF supporters describe El Fasher and each other?",
    actors: ["SAF supporters", "RSF supporters", "Humanitarian and international voices"],
    pairs: [
      { side: "A", who: "SAF supporters", queries: ["بل بس", "جنجويد", "الفاشر"], gloss: ["\"bal bas\" (pro-SAF slogan)", "\"Janjaweed\" (term for the RSF)", "El Fasher"] },
      { side: "B", who: "RSF supporters", queries: ["الدعم السريع", "الكيزان", "الفاشر"], gloss: ["Rapid Support Forces", "\"Kizan\" (term for Islamists linked to the army)", "El Fasher"] }
      ,{ side: "C", who: "Humanitarian and international voices", queries: [], gloss: [] }
    ],
    langs: ["ar"],
    trends: "sd",
    platforms: [
      { name: "X", why: "Default for this lab. Both sides run active Arabic-language campaigns." },
      { name: "Facebook", why: "The most used platform inside Sudan.", tbc: true },
      { name: "TikTok", why: "Video from the front line circulates widely here." }
    ]
  },
  {
    id: "bougainville",
    region: "Oceania",
    title: "Oceania: Bougainville's independence process",
    lonlat: [155.4, -6.2],
    countries: ["598"],
    status: "draft",
    summary: "Bougainville voted 97.7% for independence in 2019, and ratification still depends on Papua New Guinea's national parliament. This case compares pro-independence Bougainvillean voices with PNG-wide conversations about the process.",
    focus: "How do pro-independence Bougainvilleans and wider PNG audiences talk about ratification and independence?",
    actors: ["Pro-independence Bougainvilleans", "PNG national government and audiences", "Regional and international observers"],
    pairs: [
      { side: "A", who: "Pro-independence voices", queries: ["Bougainville independence", "Toroama", "#Bougainville"], gloss: ["", "Bougainville President Ishmael Toroama", ""], tbc: true },
      { side: "B", who: "PNG-wide conversation", queries: ["Bougainville ratification", "Marape Bougainville", "PNG parliament Bougainville"], gloss: ["", "PNG Prime Minister James Marape", ""], tbc: true }
      ,{ side: "C", who: "Regional and international observers", queries: [], gloss: [] }
    ],
    langs: ["en", "tpi"],
    trends: "pg",
    platforms: [
      { name: "Facebook", why: "By far the main platform in PNG and Bougainville. Ask whether Zeeschuimer supports it before choosing it.", tbc: true },
      { name: "X", why: "Default for this lab, but expect few posts: mostly officials, journalists and regional observers." },
      { name: "TikTok", why: "Growing among younger users.", tbc: true }
    ]
  },
  {
    id: "centralasia",
    region: "Central Asia",
    title: "Central Asia: the Kyrgyzstan–Tajikistan border, or Kyrgyz electoral reform",
    lonlat: [71.0, 40.0],
    countries: ["417", "762"],
    status: "draft",
    summary: "Choose one of two focuses. The border focus compares how Kyrgyz and Tajik users talk about the border, after the 2021–22 clashes and the 2025 border treaty. The electoral focus looks at public views on Kyrgyzstan's electoral reform.",
    focus: "Border: how do Kyrgyz and Tajik users talk about the border and each other since the treaty? Electoral: what do Kyrgyz users think of the electoral reform?",
    actors: ["Kyrgyz users", "Tajik users", "Officials and state media", "Critics and independent media (electoral focus)"],
    pairs: [
      { side: "A", who: "Kyrgyz perspective (border)", queries: ["чек ара", "Баткен", "граница Таджикистан"], gloss: ["border (Kyrgyz)", "Batken region", "border with Tajikistan (Russian)"], tbc: true },
      { side: "B", who: "Tajik perspective (border)", queries: ["сарҳад", "Ворух", "граница Кыргызстан"], gloss: ["border (Tajik)", "Vorukh enclave", "border with Kyrgyzstan (Russian)"], tbc: true }
      ,{ side: "C", who: "Officials and state media", queries: [], gloss: [] }
    ],
    pairNote: "For the electoral focus instead, follow supporters of the reform (\"шайлоо\" · \"Жогорку Кеңеш\") or its critics (\"избирательная реформа\" · \"выборы Кыргызстан\"). These search words are drafts.",
    pairNoteTbc: true,
    langs: ["ky", "tg", "ru"],
    trends: "kg",
    trends2: "tj",
    platforms: [
      { name: "X", why: "Default for this lab, but expect a small, elite user base." },
      { name: "Instagram", why: "Very widely used in Kyrgyzstan; Zeeschuimer supports it.", tbc: true },
      { name: "Telegram", why: "Major news channels in Russian, Kyrgyz and Tajik (4CAT, not in this session)." }
    ]
  },
  {
    id: "afghanistan",
    region: "South Asia",
    title: "Afghanistan: girls' education under the Islamic Emirate",
    lonlat: [69.2, 34.5],
    countries: ["004"],
    status: "ready",
    summary: "Girls have been barred from secondary school and university since the Taliban returned to power. This case compares how the Taliban and their supporters, and women activists and the diaspora, speak about girls' education and about each other.",
    focus: "How does each side speak about the other, and how far do each side's messages reach?",
    actors: ["The Taliban and their supporters", "Women activists", "The Afghan diaspora"],
    pairs: [
      { side: "A", who: "The Taliban and their supporters", queries: ["from:Zabehulah_M33", "آموزش دختران", "امارت اسلامی"], gloss: ["posts from spokesperson Zabihullah Mujahid's account", "girls' education", "Islamic Emirate"], tbcIdx: [0] },
      { side: "B", who: "Women activists and the diaspora", queries: ["#LetAfghanGirlsLearn", "امارت اسلامی", "آموزش دختران"], gloss: ["", "Islamic Emirate", "girls' education"] }
    ],
    langs: ["fa", "ps", "en"],
    trends: "af",
    platforms: [
      { name: "X", why: "Default for this lab. The Taliban's official spokespeople post here, as do many activists and diaspora voices." },
      { name: "Facebook", why: "The most used platform inside Afghanistan.", tbc: true },
      { name: "Telegram", why: "Used by Taliban-affiliated outlets (4CAT, not in this session)." }
    ]
  }
];

/* Platforms and their free collection tools.
   Zeeschuimer support list is from memory of the project's README. */
const PLATFORM_TOOLS = [
  { name: "X / Twitter", tool: "Zeeschuimer", ok: true },
  { name: "Instagram", tool: "Zeeschuimer", ok: true },
  { name: "TikTok", tool: "Zeeschuimer", ok: true },
  { name: "LinkedIn", tool: "Zeeschuimer", ok: true },
  { name: "Threads", tool: "Zeeschuimer", ok: true, tbc: true },
  { name: "Truth Social", tool: "Zeeschuimer", ok: true },
  { name: "Facebook", tool: "No Zeeschuimer support that I know of", ok: false, tbc: true },
  { name: "Telegram", tool: "4CAT (not in this session)", ok: false },
  { name: "VK", tool: "4CAT (not in this session)", ok: false }
];
