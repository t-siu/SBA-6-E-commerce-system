import { fetchProducts } from "./services/apiService.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { handleError } from "./utils/errorHandler.js";

async function showProducts(): Promise<void> {
  try {
    const products = await fetchProducts();

    for (const product of products) {
      product.displayDetails();

      const discountAmount = calculateDiscount(product);
      const taxAmount = calculateTax(product);
      const finalPrice = product.getPriceWithDiscount() + taxAmount;

      console.log(`Discount Amount: $${discountAmount.toFixed(2)}`);
      console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
      console.log(`Total After Discount & Tax: $${finalPrice.toFixed(2)}`);
      console.log("------");
    }
  } catch (error) {
    handleError(error);
  }
}

showProducts();