import fs from "fs";

import { sections } from "../helpers/constants";
import products from "./products.json";

// The catalogue is edited by hand, so these checks replace the constraints a
// database would enforce.

const categories = sections.map((section) => section.category);
const label = (product) => `${product.product_id} ${product.product_name}`;
// Also fails for missing keys, which .not.toBe("") would let through.
const nonEmptyText = expect.stringMatching(/\S/);

function collectTexts(value, key = "") {
  if (typeof value === "string") return [[key, value]];
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([childKey, child]) =>
    collectTexts(child, Array.isArray(value) ? key : childKey),
  );
}

function findDuplicates(values) {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

test("product and article ids are unique", () => {
  // Article numbers may repeat: accessories are listed on several products.
  const articles = products.flatMap((product) => product.articles);
  expect(findDuplicates(products.map((p) => p.product_id))).toEqual([]);
  expect(findDuplicates(articles.map((a) => a.article_id))).toEqual([]);
});

test.each(products.map((product) => [label(product), product]))(
  "%s is complete",
  (_, product) => {
    expect(categories).toContain(product.category);
    expect(product.product_name).toEqual(nonEmptyText);
    expect(product.product_material).toEqual(nonEmptyText);
    expect(product.articles.length).toBeGreaterThan(0);
    expect(product.colors.length).toBeGreaterThan(0);
    product.articles.forEach((article) => {
      expect(article.article_number).toEqual(nonEmptyText);
      // Without it the variant select and the enquiry link would be missing.
      if (product.articles.length > 1) {
        expect(article.article_description).toEqual(nonEmptyText);
      }
      expect(article.product_id).toBe(product.product_id);
    });
  },
);

test("every referenced image exists", () => {
  // Compared by exact name: macOS ignores case, the Apache server does not.
  const files = new Set(
    fs.readdirSync("public/images").map((file) => `/images/${file}`),
  );
  const missing = products
    .flatMap((product) => [
      product.product_imagepath_small,
      product.product_imagepath_big1,
      product.product_imagepath_big2,
      product.product_imagepath_big3,
    ])
    .filter(Boolean)
    .filter((image) => !files.has(image));
  expect(missing).toEqual([]);
});

test("visible texts have no stray whitespace", () => {
  const stray = products.flatMap((product) =>
    collectTexts(product)
      .filter(([key]) => !["keywords", "metadata"].includes(key))
      .filter(([, text]) => /^\s|\s$|\s{2}|\u00a0/.test(text))
      .map(([key, text]) => `${product.product_id} ${key}: "${text}"`),
  );
  expect(stray).toEqual([]);
});

test("only the confirmed products claim a KTW-BWGL test", () => {
  // Confirmed by the customer. The tank seal (93) is a TPE compound without
  // the test. The intro of the water area in helpers/constants.js names the
  // same products, so change both together.
  const ids = products
    .filter((product) => JSON.stringify(product).includes("KTW-BWGL"))
    .map((product) => product.product_id);
  expect(ids).toEqual([90, 91, 92, 94, 95]);
});
