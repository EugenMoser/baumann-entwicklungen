import { getAllProducts } from "../../../helpers/products";

async function handler(req, res) {
  try {
    const products = getAllProducts();
    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export default handler;
