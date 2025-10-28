function Task3() {
  const products = [
    { id: 1, name: "Wireless Earbuds X1", category: "Electronics", price: 4999 },
    { id: 2, name: "Smartphone S20 Lite", category: "Electronics", price: 54999 },
    { id: 3, name: "Men's Denim Jacket", category: "Clothing", price: 3999 },
    { id: 4, name: "Running Shoes Pro", category: "Footwear", price: 6999 },
    { id: 5, name: "Ceramic Coffee Mug (350ml)", category: "Home & Kitchen", price: 599 },
    { id: 6, name: "LED Desk Lamp", category: "Home & Office", price: 2199 },
    { id: 7, name: "Organic Face Wash", category: "Beauty", price: 899 },
    { id: 8, name: "Children's Building Blocks (100 pcs)", category: "Toys", price: 1299 },
    { id: 9, name: "Hardcover Notebook A5 (200 pages)", category: "Stationery", price: 349 },
    { id: 10, name: "Cookbook: Easy Meals", category: "Books", price: 1499 },
    { id: 11, name: "Portable Power Bank 10000mAh", category: "Electronics", price: 2499 },
    { id: 12, name: "Wireless Mouse MX", category: "Electronics", price: 1799 },
  ];

  const sortedProducts = [...products].sort((a, b) => b.price - a.price);
  const topThree = sortedProducts.slice(0, 3);

  return (
    <div>
      <h2>Task 3: Top 3 Most Expensive Products</h2>
      {topThree.map((product) => (
        <div key={product.id}>
          <p style={{ color: "whitesmoke", fontSize: "20px", fontWeight: "bold" }}>{product.name}</p>
          <h3>{product.category}</h3>
          <h3>Rs {product.price}</h3>
        </div>
      ))}
    </div>
  );
}

export default Task3;
