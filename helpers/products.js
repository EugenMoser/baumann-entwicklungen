import products from "../data/products.json";

/**
 * Returns all products from data/products.json, the single source of truth
 * for the catalogue. Call it from getStaticProps/getStaticPaths only, so the
 * file never ends up in the client bundle.
 */
export function getAllProducts() {
  // An empty list is always a mistake: getStaticPaths would produce no paths
  // and the export would ship without a single product page.
  if (products.length === 0) {
    throw new Error("data/products.json contains no products");
  }

  return products;
}
