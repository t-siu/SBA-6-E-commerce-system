import { Product } from "../models/Product.js";

// Calculates and returns the dollar tax amount based on product category
export function calculateTax(product: Product): number {
  const taxRate = product.category === "groceries" ? 0.03 : 0.0475;
  return product.price * taxRate;
}