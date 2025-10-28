function Task4() {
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
    { id: 12, name: "Wireless Mouse MX", category: "Electronics", price: 1799 }
  ];

  
  const average =
    products.reduce((sum, p) => sum + p.price, 0) / products.length;

  
  return (
    <div >
      <h2>Task 4 :   Show all products with price labeled as (Below average or Above average)
 </h2>
      {products.map((product, index) => (
        <div key={index}>
          <h1 style={{ color: "darkblue", fontSize: "20px", fontWeight: "bold" }}>{product.name}</h1>
          <h3>{product.category}</h3>
          <h3>Rs {product.price}</h3>
          <p style={{ color: "gold", fontSize: "20px", fontWeight: "bold" }}>
            {product.price > average ? "Above Average" : "Below Average"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default  Task4