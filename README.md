# eAnalytics 2026 exercises

Static site (plain HTML/CSS/JS, no build step) for the UNHQ E-Analytics 2026 lab, New York, 1–4 December 2026.

- `index.html`: landing page
- `social-media/`: social media analysis lab (case map, platform choice, query builder and log, Zeeschuimer guide, in-browser data explorer, sampling, LLM prompts, human–LLM agreement check, report builder)
- `benchmarking/`: LLM benchmarking exercise (placeholder)

All participant input stays in their browser (localStorage). Uploaded files are parsed client-side and never sent anywhere.

## Preview locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765/.

## Design

Colours are taken from `TEMPLATE-eAnalytics-2026.pptx` (its media PNGs) and the restyled Keynote deck:

| Token | Hex | Where in the template |
|---|---|---|
| slate | `#314349` | title banner, dark end |
| teal | `#4D97A4` | title banner, middle |
| cyan | `#5CBECF` | title banner, light end |
| magenta | `#B4518E` | frame line, labels |
| purple | `#5E4483` | frame line |
| navy | `#0C3E7E` | frame line |
| orange | `#F5613B` | half-circle, illustration |
| subbar | `#404040` | subtitle bar |

Background image and illustration are copied from the template.

### Fonts

- **Body: Adobe Caslon Pro**, self-hosted from `assets/fonts/ACaslonPro-*.woff2` (converted from Emillie's purchased copy).
- **Headings: National (Klim)**. The CSS loads `assets/fonts/National-{Medium,Bold,Extrabold}.woff2`. These files are still to be added from the purchased Klim web licence. The "Test National" fonts installed on the Mac are Klim trial builds (68 glyphs, no punctuation beyond `, - .`), so they are used only via `local()` and are never committed (see `.gitignore`).

## Placeholders and guesses (search the pages for "tbc")

- Timing table on the lab page
- Draft cases: Caucasus, Bougainville, Central Asia (pairs and starter queries drafted, not from the plan; check with speakers of Armenian, Azerbaijani, Kyrgyz and Tajik)
- Afghanistan: `from:Zabehulah_M33` handle for Zabihullah Mujahid
- Colombia: pairs renamed by camp instead of government/opposition
- Facebook support in Zeeschuimer (believed unsupported), Threads support
- Which auto-scroll add-on to recommend
- Zeeschuimer exports `.ndjson`; the site converts it to CSV in the browser
- Platform-use claims marked tbc on each case
