# Social media analysis cheat sheet

*eAnalytics 2026 · Emillie de Keulenaar · Updated 30 November 2026*

**For your own work, after the lab.** This sheet is for individual use, outside the workshop: a short method you can follow on your own, the X search shortcuts, the free tools for each step with the metadata each one gives you, and resources for testing AI models. Tool information was read from the cited pages in November 2026. Tools change often, so check the link before you rely on one. Items marked [tbc] still need checking.

---

## Part 1. The method, on your own

| Step | What you do | What you have at the end | Watch out for |
|---|---|---|---|
| **1. Ask a question** | Name the conflict or process, the actors you care about, and one question that posts can answer. | One sentence: case and question. | A question too broad to answer with posts. |
| **2. Choose a platform** | Check which platforms people in the country use (Semrush *Trending websites*, DataReportal). Pick the one where your actors speak. | Platform, and why. | X is used by officials, media and diaspora, often not by most people in the country. |
| **3. Write and test a query** | Write search words in your actors' own languages and terms. Test on the platform, read the first 30 results, adjust. Add brackets whenever you mix OR and AND. | One query that brings back the right posts. | Sort by *Latest*, not *Top*. Location filters only catch posts with a location tag. |
| **4. Collect** | Install Zeeschuimer in Firefox, log in, switch it on, search, scroll, download. Convert the file to a spreadsheet. | A spreadsheet of posts with their metadata. | Zeeschuimer only captures what loads on your screen. |
| **5. Read and label a sample** | Look at who posts most and what travels furthest. Read a sample of 10 to 20 posts and label each with an actor type and a position. Mark posts that are not relevant. | A list of actor types and positions, and a labelled sample. | A sample of the most engaged posts shows what gets attention, not how common a position is. |
| **6. Classify with AI, then check** | Give an AI model your labelled sample as examples and ask it to label the rest. Check at least 20 of its labels by hand. | Labels for every post, and how often the AI agreed with you. | Only use a chatbot your office allows for public social media data. |
| **7. Write it up** | Chart the results (actors against positions, positions over time, who talks to whom). Write three to five findings and their limits. | A short assessment. | Never write "people think" when the data shows "these accounts posted". |

### X search shortcuts

Type these into the X search box, or use https://x.com/search-advanced.

| Shortcut | What it does |
|---|---|
| `word1 word2` | Posts with both words |
| `word1 OR word2` | Posts with either word |
| `(a OR b) c` | Brackets: X reads AND before OR, so `a OR b c` means `a OR (b c)` |
| `"exact phrase"` | That exact phrase |
| `-word` | Leave out posts with that word |
| `from:account` · `to:account` · `@account` | Posts by, replies to, or mentions of an account |
| `lang:ar` | Only Arabic (`es` Spanish, `fa` Persian, `ru` Russian, `hy` Armenian, `iw` Hebrew…) |
| `place_country:CO` · `place:Latakia` | Only posts tagged with that country or place |
| `since:2025-03-01 until:2025-03-31` | Only that period (X website) |
| `-filter:links` · `filter:replies` | Leave out posts with links · only replies (X website) |
| `min_faves:50` · `min_retweets:10` | At least 50 likes · 10 reposts (X website) |

*Sources: X Developer Platform, "Search Operators", https://docs.x.com/x-api/posts/search/integrate/operators, and "Build a query", https://docs.x.com/x-api/posts/search/integrate/build-a-query (read 30 November 2026). Website-only shortcuts (since:, until:, filter:, min_faves:, min_retweets:) from Bellingcat, "X/Twitter Advanced Search", https://bellingcat.gitbook.io/toolkit/more/all-tools/twitter-advanced-search. The full list is on page 3 of the lab website.*

### Limits of your analysis: four questions

1. Whose voices does the data leave out?
2. What might your search words have missed?
3. How far can you trust the AI model's labels? (Say how often it agreed with you.)
4. Overall, how confident are you: low, moderate or high? Why?

---

## Part 2. Tools, and the metadata each one gives you

**How to read the tables.** "Metadata you get" lists the fields the tool returns. Where we could not confirm them in the cited source, they are marked [tbc]: check the tool before you rely on it. "Use it to" is our suggestion, not a claim by the source. "Skill": **none** (website or add-on), **some** (accounts, settings, spreadsheets), **technical** (install software, command line, server).

### A. Find out which platforms matter

| Tool | Use it to | Metadata you get | Cost · skill | Source |
|---|---|---|---|---|
| Semrush Trending Websites | Shortlist platforms for a country | Website rank by country, estimated visits [tbc] | Free page · none | https://www.semrush.com/trending-websites/ |
| DataReportal *Digital* reports | Check whether a platform reaches the population you care about | Users per platform and country, share of population, age and gender of audiences [tbc] | Free · none | https://datareportal.com/ |
| StatCounter Social Media Stats | Second check on platform use | Share of referral traffic per platform, by country and month [tbc] | Free · none | https://gs.statcounter.com/social-media-stats |

### B. Collect posts

| Tool | Use it to | Metadata you get | Cost · skill | Source |
|---|---|---|---|---|
| **Zeeschuimer** (used in the lab) | Build a dataset from search results or an account's timeline on X, TikTok, Instagram, Threads, Truth Social, Gab, Pinterest, 9gag, Imgur, Douyin, RedNote, Weibo | Everything the platform sends to your browser, exported as NDJSON. For X: post ID and link, text, date, language, author handle and name, follower count, likes, reposts, replies, quotes, views, the account replied to, hashtags, links, media. For TikTok: caption, author, follower count, date, plays, likes, shares, comments, music, hashtags | Free · none | https://github.com/digitalmethodsinitiative/zeeschuimer; fields as found in Zeeschuimer files read by the lab's converter |
| **Schuifmaat** | Keep scrolling X search results so Zeeschuimer captures more | None of its own (it scrolls) | Free · none | https://github.com/digitalmethodsinitiative/schuifmaat |
| FoxScroller | Auto-scroll on platforms other than X | None of its own | Free · none | https://addons.mozilla.org/en-US/firefox/addon/foxscroller/ |
| **4CAT** | Collect Telegram channels; analyse Zeeschuimer files in depth | Depends on the source. Telegram: message ID, channel, author, text, date, views, forwards, replies, reactions, attachments [tbc: check the data source page]. Imported Zeeschuimer data keeps its fields | Free, open source · technical (Docker), or none with access to an existing server | https://github.com/digitalmethodsinitiative/4cat; https://bellingcat.gitbook.io/toolkit/more/all-tools/4cat |
| YouTube Data Tools | Comments under key videos; channel networks | Videos: title, channel, date, views, likes, comments, duration, tags. Comments: author, text, date, likes, replies. Channel networks as Gephi files [tbc] | Free · none | https://www.digitalmethods.net/Dmi/ToolYouTubeDataTools |
| X Advanced Search | Design and test queries before collecting | The posts themselves on screen (no export) | Free (account) · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/twitter-advanced-search |
| Who Posted What | Find Facebook posts around an event | Posts on screen, filtered by keyword and date (no export) | Free · some | https://bellingcat.gitbook.io/toolkit/more/all-tools/who-posted-what |
| Meta Content Library | Systematic Facebook, Instagram and Threads research (by application) | Public posts with text, date, author page or profile, engagement counts and views [tbc for each platform] | Approved researchers; API via SOMAR has fees · technical | https://bellingcat.gitbook.io/toolkit/more/all-tools/meta-content-library |
| Telemetry | Find which Telegram channels discuss your case | Message text, date, channel, views, engagement, mentioned channels | 15 free searches a day · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetry |
| TGStat | Size up Telegram channels | Subscribers, reach, views, shares, mentions, citation index | [tbc] · none. Russia-based; Bellingcat advises a research account | https://bellingcat.gitbook.io/toolkit/more/all-tools/tgstat |
| Telemetrio | Find the most followed Telegram channels in a country | Channel rankings by country and category, subscribers, views [tbc] | [tbc] · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetrio |
| Open Measures | Track a narrative across fringe platforms (4chan, BitChute, Bluesky, Gab, Gettr, Rumble, Telegram, Truth Social, VK and others) | Post text, date, platform, author or channel; timelines and link counts [tbc] | Free public version (data at least six months old); paid Pro · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/open-measures |
| DiscordChatExporter | Archive a public Discord server you have joined | Messages, usernames, timestamps, images, attachments (HTML, CSV, JSON, TXT) | Free · some or technical | https://github.com/Tyrrrz/DiscordChatExporter |
| Instaloader | Archive posts from public Instagram accounts | Pictures and videos with caption, date, likes, comments, location, owner [tbc] | Free · technical (Python) | https://instaloader.github.io |
| TikTok hashtag analysis (Bellingcat) | Track TikTok hashtags over weeks | Videos per hashtag with author, date, description, plays, likes, shares, comments [tbc] | Free · technical (Python) | https://github.com/bellingcat/tiktok-hashtag-analysis |
| Zoekplaatje | Compare what search engines show for the same query in different languages | Result rank, title, link, snippet, search engine, query (CSV) [tbc] | Free · none | https://github.com/digitalmethodsinitiative/zoekplaatje |

### C. Analyse what you collected

| Tool | Use it to | What it gives you | Cost · skill | Source |
|---|---|---|---|---|
| RAWGraphs (used in the lab) | Make alluvial, bump, circle packing and other charts from a spreadsheet | Charts as SVG or PNG | Free · none | https://www.rawgraphs.io |
| 4CAT processors | Go beyond the spreadsheet | Word frequencies, co-hashtags, mention networks, timelines, image walls | Free · technical (or server access) | https://github.com/digitalmethodsinitiative/4cat |
| Table 2 Net (Médialab Sciences Po) | Map which accounts share which hashtags or links | A network file from two columns of a spreadsheet, for Gephi | Free · some | https://www.digitalmethods.net/Dmi/ToolTableToNet |
| Gephi | View and lay out networks | Network maps, communities, centrality | Free · some | https://gephi.org |
| OSoMeNet (successor to Hoaxy) | See how a claim travels between accounts | Spread graphs: who shares what, from whom | Free · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/hoaxy |
| Your AI chatbot | Classify posts with your own labels, summarise, chart | Labels and summaries, **only after you check its work** | Your office's approved tool · none | The lab's chatbot file |

### D. Put online talk in context

| Tool | Use it to | Metadata you get | Cost · skill | Source |
|---|---|---|---|---|
| ACLED | Compare spikes online with events on the ground | Event date, place (with coordinates), event type, actors, fatalities, source, notes; updated weekly [tbc] | Free myACLED account · some | https://bellingcat.gitbook.io/toolkit/more/all-tools/acled |
| LiveUAMap | See where events are reported | Mapped reports with date, place and source [tbc] | [tbc] · none | https://bellingcat.gitbook.io/toolkit/more/all-tools/liveuamap |

---

## Part 3. Testing AI models (benchmarking)

The lab's benchmark exercise is a light version of these approaches. Use them to see how models are tested elsewhere, or to test a model for your own work.

| Resource | What it is | Use it to | Cost · skill | Source |
|---|---|---|---|---|
| **MIT ImpactBench** | An open, expert-guided platform for evaluating whether model behaviour supports or undermines human wellbeing, across psychological, physical and social domains | Follow its method: define a behaviour, turn it into a metric, test with scenarios, score, compare models | Free · none | https://impactbench.media.mit.edu/ |
| The eAnalytics 2026 benchmark tool | The lab's own tool: case studies with prompts in several languages, runs on several models, scoring against your metric, public list of results | Re-run or extend a benchmark on your conflict | Free · none | https://edekeulenaar.github.io/eanalytics-2026/benchmarking/ |
| Stanford HELM | Holistic Evaluation of Language Models: public leaderboards across many tasks, including bias and multilingual tests | See how models compare before you choose one | Free · none | https://crfm.stanford.edu/helm/ |
| LMArena | Public comparisons where people vote between two anonymous model answers | Get a sense of which models people prefer, in your languages | Free · none | https://lmarena.ai |
| Inspect (UK AI Security Institute) | Open-source framework for writing and running your own evaluations | Build a larger benchmark than the lab's | Free · technical (Python) | https://inspect.aisi.org.uk |
| BBQ (Bias Benchmark for QA) | A dataset of questions that test social bias in model answers | Borrow its design for questions about groups in your conflict | Free · technical | Parrish, A., et al. (2022). BBQ: A hand-built bias benchmark for question answering. *Findings of ACL 2022*. https://github.com/nyu-mll/BBQ |
| Global-MMLU | A knowledge test translated into 42 languages, with notes on which questions are culturally specific | See how much a model's performance drops outside English | Free · technical | Singh, S., et al. (2024). Global MMLU: Understanding and addressing cultural and linguistic biases in multilingual evaluation. arXiv:2412.03304 |

---

### Left out on purpose

Bellingcat's social media pages also list tools that look up a person by username, email or phone number (for example Sherlock, WhatsMyName, Holehe, Blackbird and GHunt). We leave them out: this method studies narratives and public actors, not private individuals, and profiling individuals raises data protection concerns under the UN *Personal Data Protection and Privacy Principles* (High-Level Committee on Management, 2018).

## Sources

- de Keulenaar, E. (2026). *eAnalytics 2026 exercises* and the eAnalytics 2026 lab website, https://edekeulenaar.github.io/eanalytics-2026/.
- X Developer Platform. "Search Operators" and "Build a query". https://docs.x.com/x-api/posts/search/integrate/operators. Read 30 November 2026.
- Digital Methods Initiative. *Tool Database*. https://www.digitalmethods.net/Dmi/ToolDatabase. Read 27 November 2026.
- Bellingcat. *Online Investigation Toolkit*, "Social Media" and "Conflict" categories, and the individual tool pages cited above. Read 27 November 2026.
- README files of Zeeschuimer, Schuifmaat, 4CAT and Zoekplaatje (Digital Methods Initiative), and tiktok-hashtag-analysis (Bellingcat). Read 27 November 2026.
- MIT Media Lab. *ImpactBench*. https://impactbench.media.mit.edu/. Read 30 November 2026.
- Parrish, A., et al. (2022). BBQ: A hand-built bias benchmark for question answering. *Findings of ACL 2022*.
- Singh, S., et al. (2024). Global MMLU. arXiv:2412.03304.
- UN High-Level Committee on Management (2018). *Personal Data Protection and Privacy Principles*.
