/**
 * Writes out/sitemap-images.xml from data/products.json. Runs after
 * next-sitemap, because it also registers itself in the sitemap index.
 */

const fs = require("fs");
const path = require("path");

const products = require("../data/products.json");

const BASE_URL = "https://www.baumann-entwicklungen.de";
const OUT_DIR = path.join(__dirname, "..", "out");

function escapeXml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toUrlEntry(product) {
  const images = [
    product.product_imagepath_big1,
    product.product_imagepath_big2,
    product.product_imagepath_big3,
  ].filter(Boolean);

  if (images.length === 0) return "";

  const articleNumbers = product.articles
    .map((article) => article.article_number)
    .join(", ");
  const articleInfo = articleNumbers ? ` - Art.-Nr. ${articleNumbers}` : "";
  const suffixes = ["", " - Detail", " - Ansicht"];

  const imageEntries = images
    .map(
      (image, index) => `
      <image:image>
        <image:loc>${escapeXml(BASE_URL + encodeURI(image))}</image:loc>
        <image:title>${escapeXml(
          product.product_name + articleInfo + suffixes[index],
        )}</image:title>
        <image:caption>${escapeXml(
          (product.product_description1 || product.product_name) +
            articleInfo,
        )}</image:caption>
      </image:image>`,
    )
    .join("");

  return `
  <url>
    <loc>${BASE_URL}/products/${product.category}/${product.product_id}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>${imageEntries}
  </url>`;
}

function main() {
  const entries = products.map(toUrlEntry).filter(Boolean);

  // Fail the build instead of deploying an empty or outdated image sitemap.
  if (entries.length === 0) {
    throw new Error("no product images found in data/products.json");
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "sitemap-images.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("")}
</urlset>`,
  );
  console.log(`🖼️  image sitemap: ${entries.length} products`);

  const indexPath = path.join(OUT_DIR, "sitemap.xml");
  const sitemapIndex = fs.readFileSync(indexPath, "utf8");
  if (!sitemapIndex.includes("sitemap-images.xml")) {
    fs.writeFileSync(
      indexPath,
      sitemapIndex.replace(
        "</sitemapindex>",
        `<sitemap><loc>${BASE_URL}/sitemap-images.xml</loc></sitemap>\n</sitemapindex>`,
      ),
    );
  }
}

main();
