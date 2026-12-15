import { Product } from "../models/Product.js";
import { ProductError } from "../utils/errorHandler.js";

// Fetches products
export async function fetchProducts(): Promise<Product[]> {
  const url = "https://dummyjson.com/products?limit=3";
  const response = await fetch(url);

  if (!response.ok) {
    throw new ProductError(
      `Failed to fetch products (status ${response.status})`,
    );
  }

  const data = await response.json();
  const products: Product[] = [];

  for (const item of data.products) {
    const product = new Product(
      item.id,
      item.title,
      item.price,
      item.discountPercentage,
      item.category,
    );
    products.push(product);
  }

  return products;
}
