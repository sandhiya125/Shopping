import React, { useState } from "react";
import "./Category.css";

const categories = [
  {
    name: "Jewellery",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
    products: [
      { name: "Traditional Earrings", price: 499, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600" },
      { name: "Gold Necklace", price: 1299, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600" },
      { name: "Designer Bangles", price: 699, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" },
      { name: "Fashion Ring", price: 399, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600" },
      { name: "Pearl Earrings", price: 599, image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600" },
      { name: "Premium Necklace", price: 1599, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600" }
    ]
  },
  {
    name: "Sarees",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    products: [
      { name: "Silk Designer Saree", price: 2499, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" },
      { name: "Traditional Saree", price: 1899, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600" },
      { name: "Cotton Saree", price: 999, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600" },
      { name: "Party Wear Saree", price: 2199, image: "https://images.unsplash.com/photo-1610189012906-4c9b7d0f2e9b?w=600" }
    ]
  },
  {
    name: "Kurtis",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600",
    products: [
      { name: "Printed Kurti", price: 699, image: "https://images.unsplash.com/photo-1583391733981-849840f4f2a4?w=600" },
      { name: "Anarkali Kurti", price: 1199, image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=600" },
      { name: "Straight Cut Kurti", price: 899, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600" },
      { name: "Designer Kurti", price: 1499, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" }
    ]
  },
  {
    name: "Handbags",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    products: [
      { name: "Luxury Handbag", price: 1599, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
      { name: "Shoulder Bag", price: 999, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
      { name: "Ladies Sling Bag", price: 799, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
      { name: "Premium Tote Bag", price: 1299, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600" }
    ]
  },
  {
    name: "Western Wear",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    products: [
      { name: "Casual Dress", price: 999, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" },
      { name: "Party Wear Dress", price: 1499, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600" }
    ]
  },
  {
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
    products: [
      { name: "Women's Heels", price: 899, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600" },
      { name: "Casual Shoes", price: 1199, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" }
    ]
  },
  {
    name: "Sunglasses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    products: [
      { name: "Premium Sunglasses", price: 699, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
      { name: "Classic Sunglasses", price: 499, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600" }
    ]
  },
  {
    name: "Wallet",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    products: [
      { name: "Premium Wallet", price: 599, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
      { name: "Classic Wallet", price: 399, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" }
    ]
  },
  {
    name: "Tops",
    image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600",
    products: [
      { name: "Casual Top", price: 499, image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600" },
      { name: "Designer Top", price: 799, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" }
    ]
  }
];

const Category = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const openCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="category-page">

      <div className="category-banner">
        <h1>SHOPPINGZONE</h1>
        <p>Discover Your Style • Explore Your Fashion</p>
      </div>

      <div className="category-heading">
        <h2>Shop By Category</h2>
        <p>Explore Our Exclusive Collection</p>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() => openCategory(category)}
          >
            <div className="category-image">
              <img src={category.image} alt={category.name} />
              <div className="category-overlay">
                <span>EXPLORE NOW →</span>
              </div>
            </div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.products.length} Products</p>
            </div>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="category-product-section" id="products">

          <div className="product-section-heading">
            <div>
              <h2>{selectedCategory.name} Collection</h2>
              <p>Explore our latest {selectedCategory.name} products</p>
            </div>

            <button onClick={() => setSelectedCategory(null)}>
              ✕ Close
            </button>
          </div>

          <div className="category-product-grid">
            {selectedCategory.products.map((product, index) => (
              <div className="category-product-card" key={index}>
                <div className="category-product-image">
                  <img src={product.image} alt={product.name} />
                  <span>NEW</span>
                </div>

                <div className="category-product-info">
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>
                  <button onClick={() => alert(product.name + " selected!")}>
                    View Product
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};

export default Category;