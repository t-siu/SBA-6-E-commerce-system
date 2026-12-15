import { Product } from "../models/Product.js";

// Function to calculate tax amount
export function calculateTax(product: Product): number {
  if (product.category !== "groceries") {
    const taxAmount = (product.price * 4.75) / 100;
    return taxAmount;
  } else {
    const taxAmount = (product.price * 3) / 100;
    return taxAmount;
  }
}
