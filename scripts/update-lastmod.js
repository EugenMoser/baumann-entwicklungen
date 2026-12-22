/**
 * Maintains truthful lastmod dates for the sitemap.
 *
 * The product data carries no timestamps, so there is no source for "last
 * changed on". Reporting "now" on every build makes Google ignore lastmod
 * altogether. Instead a hash of each page's main content is stored, and the
 * date only moves when that hash differs from the previous build.
 *
 * Runs after `next build` and before `next-sitemap`. The state lives in
 * sitemap-lastmod.json and belongs in the repository - without it every page
 * gets today's date on the next build.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "out");
const STATE_FILE = path.join(__dirname, "..", "sitemap-lastmod.json");

/** Seiten, die nicht in die Sitemap gehören. */
const IGNORED = new Set(["/404"]);

function collectHtmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return entry.name === "_next" ? [] : collectHtmlFiles(full);
    }
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

/** Leitet den Sitemap-Pfad aus dem Dateipfad ab: out/products/x.html -> /products/x */
function toUrlPath(file) {
  const relative = path
    .relative(OUT_DIR, file)
    .split(path.sep)
    .join("/")
    .replace(/\.html$/, "");
  return relative === "index" ? "/" : `/${relative}`;
}

/**
 * Hashes what Google counts as a significant change: title, main text, links
 * inside <main> and structured data.
 *
 * Header, navigation and footer stay out, otherwise one new footer line would
 * move the date of every page. Raw HTML is not hashed either, because class
 * names and asset hashes change without any difference for the reader.
 */
function hashMainContent(html, urlPath) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "";
  if (main === undefined) {
    throw new Error(`${urlPath} has no <main> element to hash`);
  }

  const text = main
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const links = [...main.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)]
    .map((match) => match[1])
    .sort();
  const structuredData = [
    ...html.matchAll(
      /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => match[1].trim());

  return crypto
    .createHash("sha256")
    .update(
      JSON.stringify([
        title.replace(/<!--[\s\S]*?-->/g, ""),
        text,
        links,
        structuredData,
      ]),
    )
    .digest("hex");
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error(
      `out/ fehlt - update-lastmod muss nach "next build" laufen`,
    );
  }

  const previous = fs.existsSync(STATE_FILE)
    ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
    : {};

  const today = new Date().toISOString().slice(0, 10);
  const next = {};
  let changed = 0;

  for (const file of collectHtmlFiles(OUT_DIR)) {
    const urlPath = toUrlPath(file);
    if (IGNORED.has(urlPath)) continue;

    const hash = hashMainContent(
      fs.readFileSync(file, "utf8"),
      urlPath,
    );
    const before = previous[urlPath];

    if (before && before.hash === hash) {
      next[urlPath] = before;
    } else {
      next[urlPath] = { hash, lastmod: today };
      changed += 1;
    }
  }

  const removed = Object.keys(previous).filter((p) => !(p in next));

  // Sortiert schreiben, damit der Diff zwischen zwei Builds lesbar bleibt.
  const sorted = Object.fromEntries(
    Object.keys(next)
      .sort()
      .map((urlPath) => [urlPath, next[urlPath]]),
  );

  fs.writeFileSync(STATE_FILE, `${JSON.stringify(sorted, null, 2)}\n`);

  console.log(
    `📅 lastmod: ${Object.keys(next).length} Seiten, ${changed} geändert` +
      (removed.length ? `, ${removed.length} entfallen` : ""),
  );
}

main();
