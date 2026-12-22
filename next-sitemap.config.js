const fs = require("fs");
const nodePath = require("path");

// Von scripts/update-lastmod.js gepflegt: pro Seite ein Hash des Hauptinhalts
// (Title, Text und Links in <main>, JSON-LD) plus das Datum, an dem sich dieser Hash zuletzt geändert hat.
const LASTMOD_FILE = nodePath.join(__dirname, "sitemap-lastmod.json");
const lastmodByPath = fs.existsSync(LASTMOD_FILE)
  ? JSON.parse(fs.readFileSync(LASTMOD_FILE, "utf8"))
  : {};

const getLastmod = (path) => lastmodByPath[path]?.lastmod;

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.baumann-entwicklungen.de",
  generateRobotsTxt: true,
  outDir: "out",
  changefreq: "weekly",
  priority: 0.7,
  // autoLastmod würde bei jedem Build "jetzt" melden, auch ohne inhaltliche
  // Änderung – Google misstraut lastmod dann und ignoriert es. Die Werte
  // kommen stattdessen aus sitemap-lastmod.json und wandern nur weiter,
  // wenn sich der Hauptinhalt der Seite tatsächlich geändert hat.
  autoLastmod: false,
  transform: async (config, path) => {
    const lastmod = getLastmod(path);

    // Produktdetailseiten höhere Priorität geben
    if (path.match(/\/products\/[^/]+\/[^/]+$/)) {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.9,
        lastmod,
      };
    }
    // Kategorieseiten
    if (path.match(/\/products\/[^/]+$/)) {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.8,
        lastmod,
      };
    }
    // Startseite
    if (path === "/") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 1.0,
        lastmod,
      };
    }
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod,
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    additionalSitemaps: [
      "https://www.baumann-entwicklungen.de/sitemap-images.xml",
    ],
  },
};
