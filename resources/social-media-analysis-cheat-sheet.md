# Social media analysis cheat sheet

*eAnalytics 2026 · Social media lab · Emillie de Keulenaar*
*Draft, 27 November 2026. Items marked [tbc] still need checking. Tool information was read from the cited pages on 27 November 2026; tools change often, so check the link before you rely on one.*

---

## Part 1. The seven steps

| Step | What you do | What you have at the end | Watch out for |
|---|---|---|---|
| **1. Choose a case** | Form a group of 3 to 4. Name the conflict or process, your question, and the actors involved (one or more). Each person or pair follows one actor. | One sentence: case and question. Who follows which actor. | A question too broad to answer with posts. |
| **2. Choose a platform** | Check which platforms people in the country use (Semrush *Trending websites*, https://www.semrush.com/trending-websites/). Pick two or three candidates, then one. | Platform, and why. | X is used by officials, media and diaspora, often not by most people in the country. |
| **3. Design queries** | Write search words in your actor's own language and terms. Test each one on the platform. Keep, change or drop. | A table of queries and what each brings back. | Words one actor uses and others do not. Sort by *Latest*, not *Top*. |
| **4. Collect** | Install Zeeschuimer in Firefox, log in with a work account, switch it on, search, scroll, download. | A .csv or .ndjson file of posts. | Zeeschuimer only captures what loads on your screen. Refresh after switching it on. |
| **5. Read and label a sample** | See who posts most and what travels furthest. Read the 10 most and 10 least engaged posts. Write 5 to 8 labels (`name: meaning`, plus `other`). Label each post. | A codebook and 20 labelled posts. | This sample over-represents loud accounts. It shows what gets attention, not how common a story is. |
| **6. Classify with AI, then verify** | Give an AI model your codebook and the 20 posts, without your labels. Compare its labels with yours (percent agreement and kappa). Sharpen labels, retest. Only then classify everything in batches of about 50. | Labels for every post, and an agreement score. | Kappa above 0.6 is usually good; 0.4 to 0.6 moderate; below 0.4 low (Landis & Koch, 1977). With 20 posts, it is a rough guide. |
| **7. Discuss and report** | Bring your actors together as a group and compare how each talks about the issue and about the others. Write three to five findings and a statement of uncertainty. | A one-page assessment. | Never write "people think" when the data shows "these accounts posted". |

*Source for the steps: de Keulenaar, "eAnalytics 2026 exercises" (course notes) and the eAnalytics 2026 social media lab website.*

### X search shortcuts

Type these into the X search box, or use the form at https://x.com/search-advanced.

| Shortcut | What it does |
|---|---|
| `word1 word2` | Posts with both words |
| `word1 OR word2` | Posts with either word |
| `"exact phrase"` | That exact phrase |
| `-word` | Leave out posts with that word |
| `lang:ar` | Only Arabic (`es` Spanish, `fa` Persian, `ru` Russian, `hy` Armenian, `az` Azerbaijani [tbc: check X supports hy and az]) |
| `from:account` | Only posts by that account |
| `since:2025-03-01 until:2025-03-31` | Only that period |

*Source: Bellingcat, "X/Twitter Advanced Search", https://bellingcat.gitbook.io/toolkit/more/all-tools/twitter-advanced-search (describes the same filters through the form; the typed shortcuts are taken from the lab website).*

### Statement of uncertainty: four questions

1. Whose voices does the data leave out?
2. What might your search words have missed?
3. How far can you trust the AI model's labels? (Give the agreement score.)
4. Overall, how confident are you: low, moderate or high? Why?

---

## Part 2. Tools

**How to read the table.** "Data" and "Analyses" follow the cited source. "Use it to" is our suggestion for UN political analysis, not a claim made by the source. "Skill" is our estimate: **none** (website or add-on), **some** (accounts, settings, spreadsheets), **technical** (install software, command line, server).

### A. Find out which platforms matter

| Tool | Data | From where | Analyses | Use it to | Cost · skill | Source |
|---|---|---|---|---|---|---|
| Semrush Trending Websites | Most visited websites by country | Web traffic estimates | Ranking | Shortlist platforms for a country | Free page · none | https://www.semrush.com/trending-websites/ (named in course notes) |
| DataReportal *Digital 2026* reports | Platform use by country | Compiled by Kepios [tbc on method] | Country reports | Check whether a platform reaches the population you care about | Free · none | https://datareportal.com/ [our suggestion, not in course notes] |
| StatCounter Social Media Stats | Share of referral traffic by platform and country | Web traffic | Ranking over time | Second check on platform use | Free · none | https://gs.statcounter.com/social-media-stats [our suggestion, not in course notes] |

### B. Collect posts

| Tool | Data | From where | Analyses | Use it to | Cost · skill | Source |
|---|---|---|---|---|---|---|
| **Zeeschuimer** (used in the lab) | Posts and metadata that load in your browser; export as CSV or NDJSON, or send to 4CAT | X, TikTok (posts, comments), Instagram (posts, reels), Threads, Truth Social, Gab, Pinterest, 9gag, Imgur, Douyin, RedNote (posts, comments), Weibo (posts, comments) | None itself; feeds 4CAT or a spreadsheet | Build a dataset from search results or an account's timeline | Free · none | DMI Tool Database; https://github.com/digitalmethodsinitiative/zeeschuimer; Bellingcat, https://bellingcat.gitbook.io/toolkit/more/all-tools/zeeschuimer |
| **Schuifmaat** | Keeps scrolling X search results; waits and resumes when X stops loading | X (interface must be in English) | None | Collect more posts with Zeeschuimer without scrolling by hand | Free · none | DMI Tool Database; https://github.com/digitalmethodsinitiative/schuifmaat |
| FoxScroller | General auto-scroll add-on | Any website | None | Auto-scroll on platforms other than X | Free · none | Recommended in Zeeschuimer README; https://addons.mozilla.org/en-US/firefox/addon/foxscroller/ |
| **4CAT** | Datasets collected directly or imported | Direct: Telegram, Bluesky, 4chan, 8kun, Tumblr, TikTok (from URLs). Import: Zeeschuimer data; CSV from other tools; YouTube via YouTube Data Tools | Large library of "processors": word counts, co-occurrence, networks, timelines, media | Telegram channels (not covered by Zeeschuimer); deeper analysis of Zeeschuimer files | Free, open source · technical (Docker); none if someone gives you access to an existing instance | DMI Tool Database; https://github.com/digitalmethodsinitiative/4cat; Bellingcat, https://bellingcat.gitbook.io/toolkit/more/all-tools/4cat |
| YouTube Data Tools | Videos, channels and comments via the YouTube API | YouTube | Lists, networks [tbc which modules are live] | Comments under key videos; channel networks | Free · none | DMI Tool Database; https://www.digitalmethods.net/Dmi/ToolYouTubeDataTools |
| X Advanced Search | Posts matching words, language, accounts, engagement thresholds, dates | X | Filtering | Design and test queries before collecting | Free (account) · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/twitter-advanced-search |
| X Location Search | Posts near coordinates or a place (based on user-added location, profile, or device location) | X | Filtering by place | Check local conversation; note that few posts carry a location | Free (account) · some | https://bellingcat.gitbook.io/toolkit/more/all-tools/twitter-location-search |
| Who Posted What | Facebook keyword search within a day, month or year | Facebook | Filtering by date | Find Facebook posts around an event | Free · some | https://bellingcat.gitbook.io/toolkit/more/all-tools/who-posted-what |
| Meta Content Library | Eligible public posts | Facebook, Instagram, Threads | Search, near real time | Systematic Facebook research (by application only) | Approved academic and non-profit researchers; API via SOMAR has fees · technical | https://bellingcat.gitbook.io/toolkit/more/all-tools/meta-content-library |
| Telemetry | Public Telegram messages, groups and channels; boolean search; channel analytics | Telegram | Search, engagement, mentioned channels | Find which Telegram channels discuss your case | 15 free searches/day · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetry |
| TGStat | Telegram channel and group statistics: subscribers, reach, views, shares, mentions | Telegram | Rankings, growth, citation index | Size up channels, especially in Russian-speaking and post-Soviet contexts | [tbc] · none. Russia-based; Bellingcat advises a research account | https://bellingcat.gitbook.io/toolkit/more/all-tools/tgstat |
| Telemetrio | Catalog of Telegram channels: country and category rankings, event tracking, API | Telegram | Rankings | Find the most followed channels in a country | [tbc] · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetrio |
| Telegago | Google Custom Search over public Telegram content | Telegram | Search | Quick keyword search of Telegram | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/telegago |
| Open Measures | Archives of fringe and alternative platforms; basic, boolean and advanced search | 4chan, 8kun, BitChute, Bluesky, Fediverse, Gab, Gettr, Odysee, Rumble, RuTube, Telegram, TikTok, Truth Social, VK and others | Timeline, activity, link counter | Track a narrative across fringe platforms | Free public version (limited API, data at least six months old); paid Pro · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/open-measures |
| 4plebs | Archive of some 4chan boards | 4chan | Search | Read threads after 4chan deletes them | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/4plebs |
| DiscordChatExporter | Discord messages, images, attachments, usernames, timestamps; HTML, CSV, JSON, TXT | Discord | None (archive) | Archive a public Discord server you have joined | Free, open source · some (desktop app) or technical (command line) | https://github.com/Tyrrrz/DiscordChatExporter; https://bellingcat.gitbook.io/toolkit/more/all-tools/discord-chat-exporter |
| TikTok hashtag analysis (Bellingcat) | TikTok posts and videos for a set of hashtags, over time | TikTok | Hashtag analysis | Track hashtags over weeks | Free, open source · technical (Python) | https://github.com/bellingcat/tiktok-hashtag-analysis (listed on Bellingcat's TikTok page) |
| Instaloader | Instagram pictures and videos with metadata | Instagram | None | Archive posts from public accounts | Free, open source · technical (Python) | https://instaloader.github.io; https://bellingcat.gitbook.io/toolkit/more/all-tools/instaloader |
| Zoekplaatje | Search engine results as you see them; CSV | Google, Bing, DuckDuckGo, Yandex, Baidu, Seznam, Najdi.si | None itself | Compare what search engines show for the same query in different languages | Free · none | DMI Tool Database; https://github.com/digitalmethodsinitiative/zoekplaatje |

### C. Analyse what you collected

| Tool | Data | From where | Analyses | Use it to | Cost · skill | Source |
|---|---|---|---|---|---|---|
| 4CAT processors | Any 4CAT dataset | See section B | Word frequencies, co-hashtags, mention networks, timelines, image walls and more | Go beyond the spreadsheet | Free · technical (or access to an instance) | https://github.com/digitalmethodsinitiative/4cat |
| Table 2 Net (Médialab Sciences Po) | Any spreadsheet | Your data | Turns two columns (for example account and hashtag) into a network file | Map which accounts share which hashtags or links | Free · some (then Gephi to view) | DMI Tool Database; https://www.digitalmethods.net/Dmi/ToolTableToNet |
| Triangulation / Compare Lists | Two or more lists | Your data | Overlap and differences between lists, Venn diagram | Which accounts or links are shared by two actors | Free · none | DMI Tool Database (status not checked [tbc]) |
| Expand Tiny URLs | Shortened links | Your data | Expands bit.ly and similar links | See where posts actually send people | Free · none | DMI Tool Database (status not checked [tbc]) |
| Harvester | Text or page source | Your data | Extracts a clean list of URLs | Pull every link out of a set of posts | Free · none | DMI Tool Database (status not checked [tbc]) |
| Raw Text to Tag Cloud | Raw text | Your data | Word counts, tag cloud | A first look at frequent words | Free · none | DMI Tool Database (status not checked [tbc]) |
| OSoMeNet (successor to Hoaxy, retired July 2025) | Posts matching a topic | Bluesky, X [tbc for OSoMeNet] | Spread graphs: who shares what, from whom | See how a claim travels between accounts | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/hoaxy |
| Bluesky Network Analyzer (BskyFollowFinder) | Follow relations | Bluesky | Accounts followed by a profile's contacts but not by the profile | Expand a list of relevant accounts | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/bluesky-network-analyzer |
| Your AI model | Posts you paste or upload | Your data | Label suggestions, classification with your codebook, summaries, charts | Steps 5c and 6, **only after the agreement check** | Depends on your office's approved tool · none | Lab method; see the chatbot file |

### D. Put online talk in context (conflict events and verification)

| Tool | Data | From where | Analyses | Use it to | Cost · skill | Source |
|---|---|---|---|---|---|---|
| ACLED | Political violence and protest events: dates, places, actors, fatalities; updated weekly | Not social media (coded event data) | Dashboards, trends, alerts (CAST), country profiles | Compare spikes in online talk with events on the ground | Free myACLED account for most downloads · some | https://bellingcat.gitbook.io/toolkit/more/all-tools/acled |
| LiveUAMap | Mapped reports of geopolitical events, conflicts and crises | News and social media reports | Map | Quick picture of where events are reported | [tbc] · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/liveuamap |
| Open Source Munitions Portal | Over 1,000 verified images of functioned munitions | Verified image library | Visual comparison | Check claims about weapons in images shared online | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/open-source-munitions-portal |
| Bulletpicker | Ammunition manuals and guidebooks from several armed forces | Document library | Reference | Identify ordnance in images (reference only) | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/bulletpicker |
| CAT-UXO | Reference for explosive ordnance disposal professionals | Reference library | Reference | Identify ordnance in images (reference only) | [tbc] · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/cat-uxo |

*Bellingcat's Conflict category also lists the Police Records Access Project (California law enforcement records), left out here as outside the scope of the lab.*

### Left out on purpose

Bellingcat's social media pages also list tools that look up a person by username, email or phone number (for example Sherlock, WhatsMyName, Holehe, Have I Been Pwned, Blackbird, GHunt, and Telegram phone number checkers). We leave them out: the lab studies narratives and public actors, not private individuals, and profiling individuals raises data protection concerns under the UN *Personal Data Protection and Privacy Principles* (High-Level Committee on Management, 2018). The DMI Tool Database also lists many deprecated tools (for example DMI-TCAT and Netvizz), which no longer work.

---

## Sources

- de Keulenaar, E. (2026). *eAnalytics 2026 exercises* and *eAnalytics 2026 social media lab* website. Course materials, UN DPPA eAnalytics and Innovation Course, New York, 1–4 December 2026.
- Digital Methods Initiative. *Tool Database*. https://www.digitalmethods.net/Dmi/ToolDatabase. Read 27 November 2026.
- Bellingcat. *Online Investigation Toolkit*: "Social Media" (https://bellingcat.gitbook.io/toolkit/categories/social-media, with its Facebook, Instagram, Telegram, TikTok, Twitter/X, YouTube, Other Platforms and Multiple Platforms pages) and "Conflict" (https://bellingcat.gitbook.io/toolkit/categories/conflict). Individual tool pages cited in the tables. Read 27 November 2026.
- README files of Zeeschuimer, Schuifmaat, 4CAT, Zoekplaatje (Digital Methods Initiative), tiktok-hashtag-analysis and instagram-location-search (Bellingcat). Read 27 November 2026.
- Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement for categorical data. *Biometrics*, 33(1), 159–174.
- UN High-Level Committee on Management (2018). *Personal Data Protection and Privacy Principles*.
