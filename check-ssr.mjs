#!/usr/bin/env node
/**
 * Zero-dependency raw HTML visibility check for AI search crawlers
 * (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot).
 *
 * Usage:
 *   node check-ssr.mjs https://example.com
 *
 * Full browser + raw HTML side-by-side ratio (free, zero signup):
 *   https://www.vladz.ai/tools/ssr-hydration-checker
 */
const targetUrl = process.argv[2];
if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
  console.error("Usage: node check-ssr.mjs https://yoursite.com");
  process.exit(1);
}

const res = await fetch(targetUrl, {
  redirect: "follow",
  headers: {
    "user-agent": "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)",
    "accept": "text/html,application/xhtml+xml",
  },
  signal: AbortSignal.timeout(15000),
});

const html = await res.text();
const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(html);
const hasEmptyRoot = /<div[^>]+id=["'](?:root|app)["'][^>]*>\s*<\/div>/i.test(html);

const visibleText = html
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();

const rawWords = visibleText ? visibleText.split(" ").length : 0;
const verdict =
  rawWords < 40 || (hasEmptyRoot && rawWords < 80)
    ? "FAIL_LIKELY_BLANK_JS_SHELL"
    : rawWords < 150
      ? "WARN_THIN_RAW_HTML"
      : "PASS_SERVER_RENDERED_TEXT_FOUND";

console.log(
  JSON.stringify(
    {
      url: res.url,
      httpStatus: res.status,
      verdict,
      rawHtmlWordCount: rawWords,
      hasTitle: Boolean(titleMatch?.[1]?.trim()),
      title: titleMatch?.[1]?.trim() ?? null,
      hasH1InRawHtml: Boolean(h1Match?.[1]?.trim()),
      hasJsonLd,
      detectedEmptyRootContainer: hasEmptyRoot,
      nextStep: "Compare raw HTML against a real 390px rendered browser DOM at https://www.vladz.ai/tools/ssr-hydration-checker",
    },
    null,
    2,
  ),
);
