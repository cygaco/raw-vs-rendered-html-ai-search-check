# Raw vs. Rendered HTML AI Search Check

A tiny zero-dependency Node.js check (plus benchmark notes) to see whether your **Lovable, Bolt, Vite, or Next.js** site sends real server-rendered HTML or an empty `<div id="root"></div>` shell to **Google, ChatGPT Search, Claude, and Perplexity**.

- **Free browser-rendered check (no signup):** [https://www.vladz.ai/tools/ssr-hydration-checker](https://www.vladz.ai/tools/ssr-hydration-checker)
- **Full 5-area Launch Readiness scan (Privacy, Security, Search, Marketing, Customers):** [https://www.vladz.ai/check](https://www.vladz.ai/check)
- **Step-by-step fix guide:** [https://www.vladz.ai/guides/why-lovable-bolt-vite-apps-invisible-to-google-ai-search](https://www.vladz.ai/guides/why-lovable-bolt-vite-apps-invisible-to-google-ai-search)

## Why this matters (N = 105 benchmark data, Dec 2026)

Across **105 real indie and vibe-coded apps** scanned passively on VladZ.ai (including 59 framework-tagged launches in Wave 3):

| Stack | Blank JS Shell Rate (`AI-01`) | Missing Privacy Link (`LR-16`) | Missing Security Headers (`LR-04`) |
| :--- | :---: | :---: | :---: |
| **Next.js SSR (n = 26)** | **0.0%** (0/26) | 15.4% (4/26) | 69.2% (18/26) |
| **Lovable / Bolt / Vite SPA (n = 17)** | **23.5%** (4/17) | 35.3% (6/17) | 52.9% (9/17) |
| **Other / Custom (n = 16)** | 12.5% (2/16) | 18.8% (3/16) | 87.5% (14/16) |

Full anonymized dataset & methodology: [https://www.vladz.ai/studies/nextjs-ssr-vs-lovable-bolt-vite-spa-launch-benchmarks](https://www.vladz.ai/studies/nextjs-ssr-vs-lovable-bolt-vite-spa-launch-benchmarks)

## Quick CLI usage (Node 18+)

```bash
node check-ssr.mjs https://yoursite.com
```

What it checks immediately from raw server HTML:
1. HTTP status and final URL after redirects
2. Raw server-rendered word count before JavaScript executes
3. Whether `<title>`, `<h1>`, and `application/ld+json` exist in initial HTML
4. Whether an empty `<div id="root"></div>` or `<div id="app"></div>` SPA shell is returned

## Want the full raw-vs-rendered browser ratio?

Raw `fetch` alone cannot measure the rendered DOM word ratio (`rawWords / renderedDomWords`, pass threshold `>= 0.80`) or verify `robots.txt` rules for `OAI-SearchBot`, `Claude-SearchBot`, and `PerplexityBot`. Run the free live browser check at:

- **SSR Hydration Checker:** [https://www.vladz.ai/tools/ssr-hydration-checker](https://www.vladz.ai/tools/ssr-hydration-checker)
- **AI Search Robots.txt Tester:** [https://www.vladz.ai/tools/robots-txt-ai-tester](https://www.vladz.ai/tools/robots-txt-ai-tester)
- **Search-Ready Scanner:** [https://www.vladz.ai/check/search](https://www.vladz.ai/check/search)

MIT License · Maintained by Vladislav Zhirnov ([https://www.vladz.ai](https://www.vladz.ai))
