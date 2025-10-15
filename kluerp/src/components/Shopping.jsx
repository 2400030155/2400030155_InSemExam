import React from 'react'
import { useState } from 'react'

const Shopping = () => {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Bag", price: 300, category: "Bags" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Headphones", price: 500, category: "Electronics" },
    { name: "Charger", price: 250, category: "Electronics" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products by selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List with Category Filter</h2>

      <label>
        Filter by Category:{" "}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Stationery">Stationery</option>
          <option value="Bags">Bags</option>
          <option value="Electronics">Electronics</option>
        </select>
      </label>

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> - ₹{product.price} (
            {product.category})
          </li>
        ))}
      </ul>
    </div>
  );
};



export default Shopping
