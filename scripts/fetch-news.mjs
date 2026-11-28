// Fetch public RSS feeds and write data/headlines.json.
// Node built-ins only — no dependencies, no API keys.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "data", "headlines.json");

const FEEDS = [
  { source: "BBC News", url: "https://feeds.bbci.co.uk/news/rss.xml" },
  { source: "AP News", url: "https://apnews.com/rss" },
  { source: "The Guardian", url: "https://www.theguardian.com/world/rss" },
];

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  if (!m) return "";
  return m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim();
}

function decode(s) {
  return s
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
}

async function fetchFeed(feed) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(feed.url, {
      signal: ctrl.signal,
      headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 SilverSurfer/1.0" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = [];
    for (const block of xml.match(/<item>[\s\S]*?<\/item>/gi) || []) {
      const title = decode(tag(block, "title"));
      const link = decode(tag(block, "link"));
      const pub = tag(block, "pubDate") || tag(block, "dc:date");
      if (title && link) {
        items.push({ title, link, source: feed.source, published: pub ? new Date(pub).toISOString() : "" });
      }
    }
    return items;
  } catch (err) {
    console.error(`feed failed (${feed.source}): ${err.message}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

const all = (await Promise.all(FEEDS.map(fetchFeed))).flat();
all.sort((a, b) => (b.published || "").localeCompare(a.published || ""));
const seen = new Set();
const items = all.filter((i) => (seen.has(i.link) ? false : (seen.add(i.link), true))).slice(0, 12);

if (items.length === 0) {
  console.error("no headlines fetched — leaving existing file untouched");
  process.exit(1);
}

writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), items }, null, 2) + "\n");
console.log(`wrote ${items.length} headlines to data/headlines.json`);
