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

/**
 * Formats a quantity with dots as thousands separators (German notation).
 * Shared by ShowSelection and ArticleTable so both render VPE identically.
 */
function formatThousands(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Collects the descriptive fields of an article, skipping empty ones.
 * Falls back to the article name when it adds information beyond the
 * product name - for 69 of 126 products no article carries a description.
 */
function getArticleDetails(article, productName) {
  const details = [
    article.article_description,
    article.article_description1,
    article.article_description2,
    article.article_description3,
  ].filter(Boolean);

  if (details.length > 0) return details;

  const name = article.article_name;
  return name && name !== productName ? [name] : [];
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
  formatThousands,
  getArticleDetails,
  getArticlePackagingUnits,
  getProductsByCategory,
};
