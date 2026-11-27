/* Fictional demo dataset so participants can try steps 5–8 before collecting.
   Countries, accounts and posts are invented. */
function makeDemoData() {
  let s = 7;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const authors = [
    ["northland_mfa", 9], ["daily_north_news", 7], ["peace_now_south", 5], ["southland_voice", 6],
    ["border_watcher", 3], ["anon_patriot_88", 4], ["womens_dialogue_ns", 2], ["diaspora_south_eu", 3],
    ["journalist_k", 4], ["unity_party_n", 5], ["citizen_r", 1], ["citizen_t", 1], ["fact_desk_region", 3],
    ["southland_youth", 2], ["north_veterans", 3]
  ];
  const lines = [
    ["The treaty betrays our martyrs. No corridor through our land.", "hostile"],
    ["Southland forces started this. They must be held accountable.", "hostile"],
    ["Families on both sides want the border reopened for trade.", "conciliatory"],
    ["Dialogue is the only way forward. Support the talks in Geneva.", "conciliatory"],
    ["Our government signed without asking the people of the border villages.", "neutral"],
    ["They call it peace, but their media still calls us invaders.", "hostile"],
    ["Joint commission meets again next week to discuss demarcation.", "neutral"],
    ["Women from both communities met today to talk about missing persons.", "conciliatory"],
    ["Fake video circulating: this footage is from 2019, not from last night.", "neutral"],
    ["Never forget what they did in the valley. No peace without justice.", "hostile"],
    ["Prices fell since the crossing reopened. Peace is good for farmers.", "conciliatory"],
    ["Foreign powers are writing this deal, not us.", "hostile"]
  ];
  const posts = [];
  const start = Date.UTC(2026, 8, 1);
  for (let i = 0; i < 160; i++) {
    const w = authors.flatMap(([a, k]) => Array(k).fill(a));
    const author = pick(w);
    const [text] = pick(lines);
    const boost = ["northland_mfa", "daily_north_news", "southland_voice"].includes(author) ? 8 : 1;
    const likes = Math.floor(rnd() * rnd() * 400 * boost);
    posts.push({
      id: String(1900000000000 + i * 7919),
      author,
      text: text + (rnd() < 0.3 ? " #NSpeace" : ""),
      date: new Date(start + Math.floor(rnd() * 30) * 86400000 + Math.floor(rnd() * 86400000)).toISOString(),
      likes,
      reposts: Math.floor(likes * rnd() * 0.4),
      replies: Math.floor(likes * rnd() * 0.15),
      quotes: Math.floor(likes * rnd() * 0.05),
      views: likes * (20 + Math.floor(rnd() * 60)),
      url: "",
      lang: "en"
    });
  }
  return posts;
}
