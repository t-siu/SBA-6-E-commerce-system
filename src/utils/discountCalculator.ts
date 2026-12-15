import { Product } from "../models/Product.js";

// Calculates the dollar amount from discount
export function calculateDiscount(product: Product): number {
  const discountedAmount = (product.price * product.discountPercentage) / 100;
  return discountedAmount;
}
