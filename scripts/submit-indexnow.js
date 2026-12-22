/**
 * Tells Bing and the other IndexNow search engines which pages have changed.
 * Run it after out/ has been uploaded:
 *
 *   npm run indexnow                  pages with the newest lastmod date
 *   npm run indexnow -- 2026-12-22    all pages changed since that date, for
 *                                     several builds between two uploads
 *
 * Reads the online sitemap, so only pages that are really live are submitted.
 * The key is public by design: the file public/<key>.txt proves that the
 * sender controls the website. Google does not take part in IndexNow.
 */

const fs = require("fs");
const path = require("path");

const HOST = "www.baumann-entwicklungen.de";
const KEY = "2e7ebdf8dc0c981b92daa4ec956adc5a";
const LOCAL_SITEMAP = path.join(__dirname, "..", "out", "sitemap-0.xml");

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

async function main() {
  const [key, sitemap] = await Promise.all([
    fetchText(`https://${HOST}/${KEY}.txt`),
    fetchText(`https://${HOST}/sitemap-0.xml`),
  ]);
  if (key.trim() !== KEY) throw new Error("the online key file is wrong");
  if (sitemap !== fs.readFileSync(LOCAL_SITEMAP, "utf8")) {
    throw new Error("the online sitemap differs from out/ - upload out/ first");
  }

  const pages = [
    ...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g),
  ].map(([, url, lastmod]) => ({ url, date: lastmod.slice(0, 10) }));
  const newest = pages.map(({ date }) => date).sort().at(-1);
  const since = process.argv[2] ?? newest;
  const urlList = pages
    .filter(({ date }) => date >= since)
    .map(({ url }) => url);
  if (urlList.length === 0) {
    throw new Error(`no page has changed since ${since}`);
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, urlList }),
  });
  if (!response.ok) {
    throw new Error(
      `IndexNow answered ${response.status}: ${await response.text()}`,
    );
  }

  // 200: accepted, 202: accepted, key check still pending
  console.log(
    `IndexNow: ${urlList.length} pages changed since ${since} submitted (${response.status})`,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
