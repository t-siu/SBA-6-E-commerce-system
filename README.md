## Project Reflection

### TypeScript Features and OOP Principles

# I created a `Product` class to store product details and run actions like calculating discounts and printing information. I also put the discount and tax math into separate helper functions using simple `if/else` statements. To catch mistakes early and make sure Node could run the files properly, I added TypeScript types and used `.js` endings on my imports.

### Challenges Encountered and How They Were Overcome

# My main challenge was keeping the code clean and easy to read without adding extra, complicated parts. I solved this by separating each job into its own small file, which made it much easier to follow how the numbers changed from start to finish.

### Asynchronous Operations and Error Management

# I used `async/await` in `fetchProducts()` to get product data from the website and turn each item into a `Product` object using a `for...of` loop. To handle problems clearly, I built a custom `ProductError` class that shows helpful messages if the website request fails. Finally, I used `try/catch` in `src/index.ts` and sent any errors to `handleError()` so the program fails safely instead of crashing.

