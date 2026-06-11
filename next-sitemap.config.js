/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.baumann-entwicklungen.de",
  generateRobotsTxt: true,
  outDir: "out",
  changefreq: "weekly",
  priority: 0.7,
  // Kein lastmod: Bei jedem Build "jetzt" als Änderungsdatum zu melden,
  // obwohl sich die Inhalte nicht geändert haben, lässt Google dem
  // lastmod-Wert misstrauen. Lieber weglassen als falsch setzen.
  autoLastmod: false,
  transform: async (config, path) => {
    // Produktdetailseiten höhere Priorität geben
    if (path.match(/\/products\/[^/]+\/[^/]+$/)) {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.9,
      };
    }
    // Kategorieseiten
    if (path.match(/\/products\/[^/]+$/)) {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.8,
      };
    }
    // Startseite
    if (path === "/") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 1.0,
      };
    }
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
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
