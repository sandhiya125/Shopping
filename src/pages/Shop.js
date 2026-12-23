import React, { useMemo, useState } from "react";
import {
  FiSearch, FiHeart, FiShoppingBag, FiSliders,
  FiChevronDown, FiStar, FiX, FiArrowRight
} from "react-icons/fi";
import "./Shop.css";

const products = [
  {
    id: 1, name: "Premium Beige Blazer", category: "Jacket",
    price: 2499, oldPrice: 3499, rating: 4.8,
    size: ["S", "M", "L", "XL"], color: "Beige",
    brand: "Urban Style",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
  },
  {
    id: 2, name: "Classic White Jacket", category: "Jacket",
    price: 1899, oldPrice: 2699, rating: 4.5,
    size: ["M", "L", "XL"], color: "White",
    brand: "Fashion Hub",
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=700"
  },
  {
    id: 3, name: "Premium Casual Hoodie", category: "Hoodie",
    price: 999, oldPrice: 1499, rating: 4.7,
    size: ["S", "M", "L", "XL"], color: "Cream",
    brand: "Urban Style",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
  },
  {
    id: 4, name: "Oversized Streetwear", category: "T-Shirt",
    price: 799, oldPrice: 1199, rating: 4.3,
    size: ["M", "L", "XL"], color: "Black",
    brand: "Street Wear",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
  },
  {
    id: 5, name: "Classic Denim Jeans", category: "Jeans",
    price: 1299, oldPrice: 1899, rating: 4.6,
    size: ["S", "M", "L", "XL"], color: "Blue",
    brand: "Fashion Hub",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
  },
  {
    id: 6, name: "Winter Puffer Jacket", category: "Jacket",
    price: 2199, oldPrice: 2999, rating: 4.9,
    size: ["M", "L", "XL"], color: "Cream",
    brand: "Urban Style",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700"
  },
  {
    id: 7, name: "Minimal White Sneakers", category: "Sneakers",
    price: 1599, oldPrice: 2299, rating: 4.4,
    size: ["M", "L", "XL"], color: "White",
    brand: "Street Wear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 8, name: "Casual Cotton Hoodie", category: "Hoodie",
    price: 1099, oldPrice: 1599, rating: 4.5,
    size: ["S", "M", "L"], color: "Pink",
    brand: "Fashion Hub",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700"
  },
  {
    id: 9, name: "Premium Black T-Shirt", category: "T-Shirt",
    price: 599, oldPrice: 899, rating: 4.2,
    size: ["S", "M", "L", "XL"], color: "Black",
    brand: "Street Wear",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700"
  },
  {
    id: 10, name: "Modern Casual Shirt", category: "T-Shirt",
    price: 899, oldPrice: 1399, rating: 4.6,
    size: ["M", "L", "XL"], color: "Blue",
    brand: "Urban Style",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700"
  },
  {
    id: 11, name: "Fashion Denim Jacket", category: "Jacket",
    price: 1799, oldPrice: 2499, rating: 4.7,
    size: ["S", "M", "L", "XL"], color: "Blue",
    brand: "Fashion Hub",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700"
  },
  {
    id: 12, name: "Everyday Sneakers", category: "Sneakers",
    price: 1399, oldPrice: 1999, rating: 4.5,
    size: ["M", "L", "XL"], color: "White",
    brand: "Street Wear",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  }
];

const categories = [
  "All Products", "T-Shirt", "Hoodie", "Jacket", "Jeans", "Sneakers"
];

const Shop = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3500);
  const [rating, setRating] = useState(0);
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      return (
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All Products" || p.category === category) &&
        (!size || p.size.includes(size)) &&
        (!color || p.color === color) &&
        p.price >= minPrice &&
        p.price <= maxPrice &&
        (!rating || p.rating >= rating) &&
        (!brand || p.brand === brand)
      );
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, category, size, color, minPrice, maxPrice, rating, brand, sort]);

  const addToCart = (p) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: p.name || p.title, price: p.price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const clearFilters = () => {
    setCategory("All Products");
    setSize("");
    setColor("");
    setMinPrice(0);
    setMaxPrice(3500);
    setRating(0);
    setBrand("");
    setSearch("");
    setSort("featured");
  };

  const buyNow = (p) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: p.name || p.title, price: p.price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = '/cart';
  };
  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    existingCart.push({
      name: product.name || product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert(`${product.name || product.title} added to cart!`);
  };

  const handleBuyNow = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    existingCart.push({
      name: product.name || product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    localStorage.setItem('cart', JSON.stringify(existingCart));
    window.location.href = '/cart';
  };

  return (
    <div className="shop-page">

      <div className="shop-heading">
        <div>
          <span className="shop-tag">DISCOVER YOUR STYLE</span>
          <h1>Find Your <span>Perfect Look.</span></h1>
          <p>Explore our latest collection and upgrade your wardrobe.</p>
        </div>
        <div className="cart-summary">
          <FiShoppingBag />
          <span>{cart.length} Items</span>
        </div>
      </div>

      <div className="shop-search">
        <FiSearch />
        <input
          type="text"
          placeholder="Search your favourite products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button onClick={() => setSearch("")}><FiX /></button>
        )}
      </div>

      <div className="shop-layout">

        <aside className={`filter-sidebar ${showFilters ? "filter-visible" : ""}`}>
          <div className="filter-title">
            <h3><FiSliders /> Filters</h3>
            <button onClick={clearFilters}>Clear All</button>
          </div>

          <div className="filter-group">
            <h4>Size <FiChevronDown /></h4>
            <div className="size-options">
              {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                <button
                  key={s}
                  className={size === s ? "selected" : ""}
                  onClick={() => setSize(size === s ? "" : s)}
                >{s}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Color <FiChevronDown /></h4>
            <div className="color-options">
              {[
                ["Black", "#171717"], ["White", "#f7f7f7"],
                ["Cream", "#e9dfc9"], ["Blue", "#4169a1"],
                ["Pink", "#e9a7ba"], ["Beige", "#c8ad83"]
              ].map(([name, hex]) => (
                <button
                  key={name}
                  title={name}
                  className={color === name ? "color-selected" : ""}
                  style={{ backgroundColor: hex }}
                  onClick={() => setColor(color === name ? "" : name)}
                />
              ))}
            </div>
            <small>{color || "Choose a colour"}</small>
          </div>

          <div className="filter-group">
            <h4>Price Range <FiChevronDown /></h4>
            <div className="price-labels">
              <span>₹{minPrice}</span>
              <span>₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="0"
              max="3500"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <div className="filter-group">
            <h4>Customer Rating <FiChevronDown /></h4>
            {[5, 4, 3, 2, 1].map((r) => (
              <label className="rating-option" key={r}>
                <input
                  type="radio"
                  name="rating"
                  checked={rating === r}
                  onChange={() => setRating(rating === r ? 0 : r)}
                />
                <span className="stars">
                  {"★".repeat(r)}{"☆".repeat(5-r)}
                </span>
                <small>{r} Star & above</small>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Brand <FiChevronDown /></h4>
            {["Urban Style", "Fashion Hub", "Street Wear"].map((b) => (
              <label className="brand-option" key={b}>
                <input
                  type="radio"
                  name="brand"
                  checked={brand === b}
                  onChange={() => setBrand(brand === b ? "" : b)}
                />
                {b}
              </label>
            ))}
          </div>
        </aside>

        <main className="shop-products">

          <div className="category-bar">
            <div className="category-list">
              {categories.map((c) => (
                <button
                  key={c}
                  className={category === c ? "active-category" : ""}
                  onClick={() => setCategory(c)}
                >{c}</button>
              ))}
            </div>
            <button className="mobile-filter" onClick={() => setShowFilters(!showFilters)}>
              <FiSliders /> Filters
            </button>
          </div>

          <div className="products-toolbar">
            <div>
              <h2>Our Collection</h2>
              <p>{filteredProducts.length} products found</p>
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((p) => (
              <article className="product-card" key={p.id}>
                <div className="product-image">
                  <img src={p.image} alt={p.name} />
                  <span className="discount-label">
                    {Math.round((1 - p.price / p.oldPrice) * 100)}% OFF
                  </span>
                  <button
                    className={`wishlist-btn ${wishlist.includes(p.id) ? "wish-active" : ""}`}
                    onClick={() => toggleWishlist(p.id)}
                    aria-label="Toggle wishlist"
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-category">{p.category}</span>
                  <h3>{p.name}</h3>
                  <div className="product-rating">
                    <FiStar /> {p.rating}
                    <span> | Free Delivery</span>
                  </div>
                  <div className="product-price">
                    <strong>₹{p.price.toLocaleString("en-IN")}</strong>
                    <del>₹{p.oldPrice.toLocaleString("en-IN")}</del>
                  </div>
                  <div className="product-actions">
                    <button className="add-cart" onClick={() => addToCart(p)}>
                      <FiShoppingBag /> Add to Cart
                    </button>
                    <button className="buy-now" onClick={() => buyNow(p)}>
                      Buy Now <FiArrowRight />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-products">
              <FiSearch />
              <h2>No products found!</h2>
              <p>Try changing your filters or search keyword.</p>
              <button onClick={clearFilters}>Show All Products</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;