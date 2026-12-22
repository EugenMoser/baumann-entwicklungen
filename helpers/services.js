/**
 * Filtert Produkte nach Kategorie.
 */
function getProductsByCategory(products, category) {
  return (
    products?.filter((product) => product.category === category) ?? []
  );
}

/**
 * Durchsucht Produkte nach Name, Beschreibung oder Artikelnummer.
 * Gibt ein leeres Array zurück, wenn kein Suchtext vorhanden ist.
 */
function findProducts(searchInputText, products) {
  if (!searchInputText?.length) return [];

  const searchInput = searchInputText.toLowerCase().trim();

  return (
    products?.filter((product) => {
      const name = product?.product_name ?? "";
      const description1 = product?.product_description1 ?? "";
      const description2 = product?.product_description2 ?? "";

      const matchesArticleNumber = product?.articles?.some(
        (article) =>
          article.article_number?.startsWith(searchInput) ||
          searchInput.includes(article.article_number),
      );

      const productFullName = `${name} ${description1} ${description2}`
        .toLowerCase()
        .trim();

      return productFullName.includes(searchInput) || matchesArticleNumber;
    }) ?? []
  );
}

/* Short function words that survive the length filter below but carry no
   meaning for similarity, plus terms every product shares. */
const RELATED_STOPWORDS = new Set([
  "auch",
  "baumann",
  "durch",
  "eine",
  "einer",
  "eines",
  "gegen",
  "nach",
  "ohne",
  "oder",
  "sowie",
  "spritzgussteile",
  "unter",
  "über",
]);

function tokenize(value) {
  return (value ?? "")
    .toLowerCase()
    .split(/[^a-zäöüß0-9]+/)
    .filter(
      (token) => token.length >= 4 && !RELATED_STOPWORDS.has(token),
    );
}

function countShared(tokens, otherTokens) {
  return [...tokens].filter((token) => otherTokens.has(token)).length;
}

/**
 * Picks the products most similar to the given one, within its category.
 *
 * Detail pages previously had exactly one inbound link each (their category
 * page) and no links between siblings, which gave Google very few paths to
 * follow. Scoring is deterministic so a rebuild produces identical output.
 */
function getRelatedProducts(products, currentProduct, limit = 6) {
  if (!products?.length || !currentProduct) return [];

  const categoryProducts = products
    .filter((product) => product.category === currentProduct.category)
    .sort((a, b) => a.prio - b.prio || a.product_id - b.product_id);

  // Similarity alone left 8 products without a single inbound link from a
  // sibling. Reserving one slot for the successor in category order forms a
  // cycle through the whole category, so every product is linked at least
  // once - each product is the successor of exactly one other.
  const ownIndex = categoryProducts.findIndex(
    (product) => product.product_id === currentProduct.product_id,
  );
  const successor =
    categoryProducts.length > 1
      ? categoryProducts[(ownIndex + 1) % categoryProducts.length]
      : null;

  const ownName = new Set([
    ...tokenize(currentProduct.product_name),
    ...tokenize(currentProduct.product_description1),
  ]);
  const ownKeywords = new Set(tokenize(currentProduct.keywords));

  const ranked = categoryProducts
    .filter(
      (product) => product.product_id !== currentProduct.product_id,
    )
    .map((product) => {
      const name = new Set([
        ...tokenize(product.product_name),
        ...tokenize(product.product_description1),
      ]);
      const keywords = new Set(tokenize(product.keywords));

      // A shared word in the name says far more than a shared keyword,
      // since the keyword lists are long and overlap generously.
      return {
        product,
        score:
          countShared(ownName, name) * 3 +
          countShared(ownKeywords, keywords),
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.product.prio - b.product.prio ||
        a.product.product_id - b.product.product_id,
    )
    .map(({ product }) => product);

  if (!successor) return ranked.slice(0, limit);

  const bySimilarity = ranked
    .filter((product) => product.product_id !== successor.product_id)
    .slice(0, limit - 1);

  return [...bySimilarity, successor];
}

/**
 * Reduces a product to the fields a teaser card needs, so related products
 * do not drag the full record into every page's __NEXT_DATA__ payload.
 */
function toProductTeaser(product) {
  return {
    product_id: product.product_id,
    category: product.category,
    product_name: product.product_name,
    product_description1: product.product_description1 ?? "",
    product_imagepath_small: product.product_imagepath_small ?? null,
  };
}

/**
 * Reduces a product to the fields that lists and the search need, so the
 * homepage and category pages do not ship the full records to the browser.
 */
function toListProduct(product) {
  return {
    ...toProductTeaser(product),
    product_description2: product.product_description2 ?? "",
    prio: product.prio,
    articles: product.articles.map(({ article_number }) => ({
      article_number,
    })),
  };
}

/**
 * Formats a quantity with dots as thousands separators (German notation).
 */
function formatThousands(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Joins values into a German enumeration: "6174, 6175 und 6176".
 *
 * Deliberately not Intl.ListFormat: this renders at build time in Node and
 * again in the browser on hydration, and the two can carry different ICU
 * versions - a mismatch there would produce a hydration warning.
 */
function formatEnumeration(values) {
  if (values.length <= 1) return values[0] ?? "";

  return `${values.slice(0, -1).join(", ")} und ${
    values[values.length - 1]
  }`;
}

/**
 * Returns the packaging units of an article as formatted strings.
 */
function getArticlePackagingUnits(article) {
  return [article.vpe1, article.vpe2, article.vpe3, article.vpe4]
    .filter(Boolean)
    .map(formatThousands);
}

export {
  findProducts,
  formatEnumeration,
  formatThousands,
  getArticlePackagingUnits,
  getProductsByCategory,
  getRelatedProducts,
  toListProduct,
  toProductTeaser,
};
