// Class
export class Product {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  category: string;

  //   Constructor runs when creating a new product instance
  constructor(
    id: number,
    title: string,
    price: number,
    discountPercentage: number,
    category: string,
  ) {
    // Assign incoming parameter values
    this.id = id;
    this.title = title;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.category = category;
  }

  //   Calculates and returns the final price
  getPriceWithDiscount(): number {
    const discount = this.price * (this.discountPercentage / 100);
    return this.price - discount;
  }

  //   Prints the product's information and discounted price to the console
  displayDetails(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Title: ${this.title}`);
    console.log(`Category: ${this.category}`);
    console.log(`Original Price: $${this.price.toFixed(2)}`);
    console.log(`Discount: ${this.discountPercentage}%`);
    console.log(
      `Price After Discount: $${this.getPriceWithDiscount().toFixed(2)}`,
    );
  }
}
