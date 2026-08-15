import { createDbConnection } from './dbconnection';

export async function getAllProductsFromDB() {
  let dbconnection;
  try {
    dbconnection = await createDbConnection();
    const query = `
      SELECT product.*,
      (
          SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
                'article_id', article.article_id,
                'product_id', article.product_id,
                'article_prio', article.article_prio,
                'article_number', article.article_number,
                'article_name', article.article_name,
                'article_description', article.article_description,
                'article_description1', article.article_description1,
                'article_description2', article.article_description2,
                'article_description3', article.article_description3,
                'vpe1', article.vpe1,
                'vpe2', article.vpe2,
                'vpe3', article.vpe3,
                'vpe4', article.vpe4
            )
          )
          FROM article
          WHERE article.product_id = product.product_id
          ) as articles,
        (
          SELECT JSON_ARRAYAGG(
            JSON_OBJECT('suffix', product_color_connection.color_suffix,
             'color_name',color.color_name, 'color_id',color.color_id, 'color_code',color.color_code))
          FROM product_color_connection
          LEFT JOIN color ON  product_color_connection.color_id = color.color_id
          WHERE product_color_connection.product_id = product.product_id
         order by product_color_connection.color_suffix
        )AS colors
      FROM product
    `;
    const [data] = await dbconnection.execute(query);

    // An empty result is always a failure here, never a legitimate state:
    // getStaticPaths would produce no paths and the static export would ship
    // without a single product page.
    if (data.length === 0) {
      throw new Error(
        "product query returned 0 rows - is the correct database selected?",
      );
    }

    return data;
  } catch (error) {
    // Deliberately not swallowed. Returning [] on failure let `next build`
    // finish with exit code 0 and emit an export containing none of the 126
    // product pages - a deployment would then silently delete them all.
    throw new Error(
      `failed to read products from database: ${error.message}`,
      { cause: error },
    );
  } finally {
    await dbconnection?.end();
  }
}
