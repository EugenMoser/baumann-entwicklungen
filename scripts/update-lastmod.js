/**
 * Pflegt echte lastmod-Daten für die Sitemap.
 *
 * Die Datenbank hat keine Zeitstempel-Spalten, es gibt also keine Quelle
 * für "zuletzt geändert am". Statt bei jedem Build "jetzt" zu melden -
 * was Google dazu bringt, lastmod komplett zu ignorieren - wird pro Seite
 * ein Hash des sichtbaren Textes gespeichert. Das Datum wandert nur dann
 * weiter, wenn sich dieser Hash gegenüber dem letzten Build geändert hat.
 *
 * Läuft nach `next build` und vor `next-sitemap`. Der Zustand liegt in
 * sitemap-lastmod.json und gehört ins Repository - ohne die Datei
 * bekommen beim nächsten Build alle Seiten das heutige Datum.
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
 * Hasht den sichtbaren Text der Seite.
 *
 * Bewusst nicht das rohe HTML: Klassennamen und Asset-Hashes ändern sich
 * bei jedem Build der Styles, ohne dass sich für den Leser etwas ändert.
 */
function hashVisibleText(html) {
  const body = html.slice(html.indexOf("<body"));
  const text = body
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return crypto.createHash("sha256").update(text).digest("hex");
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

    const hash = hashVisibleText(fs.readFileSync(file, "utf8"));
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
