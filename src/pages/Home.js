import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShoppingBag,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiHeart,
  FiStar
} from "react-icons/fi";
import "./Home.css";

const categories = [
  {
    name: "Wallet",
    subtitle: "Everyday essentials",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
  },
  {
    name: "Women's Shoes",
    subtitle: "Step into style",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
  },
  {
    name: "Men's Shoes",
    subtitle: "Walk with confidence",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    name: "Premium Sunglass",
    subtitle: "Own your look",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    name: "Shorts & 3/4ths",
    subtitle: "Comfort meets fashion",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600"
  },
  {
    name: "Premium Sweatshirts",
    subtitle: "Stay effortlessly cool",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
  }
];

const trendingProducts = [
  {
    id: 1,
    name: "Classic White Sneakers",
    category: "Men's Shoes",
    price: 1499,
    oldPrice: 2199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 2,
    name: "Premium Black Sunglasses",
    category: "Accessories",
    price: 799,
    oldPrice: 1299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
  },
  {
    id: 3,
    name: "Casual Fashion Sweatshirt",
    category: "Sweatshirts",
    price: 1199,
    oldPrice: 1799,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
  },
  {
    id: 4,
    name: "Stylish Women's Heels",
    category: "Women's Shoes",
    price: 1399,
    oldPrice: 1999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700"
  }
];

const bestSellers = [
  {
    id: 5,
    name: "Premium Leather Wallet",
    category: "Wallet",
    price: 599,
    oldPrice: 999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700"
  },
  {
    id: 6,
    name: "Urban Casual Sneakers",
    category: "Footwear",
    price: 1699,
    oldPrice: 2499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  },
  {
    id: 7,
    name: "Modern Fashion Shades",
    category: "Sunglasses",
    price: 899,
    oldPrice: 1399,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=700"
  },
  {
    id: 8,
    name: "Classic Hoodie",
    category: "Clothing",
    price: 999,
    oldPrice: 1499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700"
  }
];

const Home = () => {
  const ProductCard = ({ product }) => (
    <div className="home-product-card">
      <Link to="/shop" className="home-product-image">
        <img src={product.image} alt={product.name} />
        <span className="home-product-offer">
          {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
        </span>
        <span className="home-heart"><FiHeart /></span>
      </Link>

      <div className="home-product-info">
        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <div className="home-rating">
          <FiStar /> {product.rating}
        </div>
        <div className="home-price">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>
        <Link to="/shop" className="home-add-btn">
          Explore Product <FiArrowRight />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">✦ THE NEW FASHION COLLECTION</span>
          <h1>
            Style That
            <br />
            <span>Speaks For You.</span>
          </h1>
          <p>
            Discover the latest fashion trends. Find your perfect look
            with our exclusive collection.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="hero-shop-btn">
              Shop Collection <FiArrowRight />
            </Link>
            <Link to="/shop" className="hero-explore-btn">
              Explore More
            </Link>
          </div>

          <div className="hero-stats">
            <div><strong>500+</strong><small>Products</small></div>
            <div><strong>10K+</strong><small>Happy Shoppers</small></div>
            <div><strong>4.8 ★</strong><small>Customer Rating</small></div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1100"
            alt="Fashion collection"
          />
          <div className="hero-floating-card">
            <span>NEW COLLECTION</span>
            <strong>Fresh Looks. Fresh You.</strong>
            <small>Discover your style today</small>
          </div>
          <div className="hero-circle">STYLE<br />2026</div>
        </div>
      </section>

      {/* SERVICE FEATURES */}
      <section className="home-services">
        <div>
          <FiTruck />
          <span><strong>Free Shipping</strong><small>On selected orders</small></span>
        </div>
        <div>
          <FiRefreshCw />
          <span><strong>Easy Returns</strong><small>Simple return process</small></span>
        </div>
        <div>
          <FiShield />
          <span><strong>Secure Shopping</strong><small>Safe checkout experience</small></span>
        </div>
        <div>
          <FiShoppingBag />
          <span><strong>Latest Trends</strong><small>Fresh styles every day</small></span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="home-section">
        <div className="home-section-heading">
          <div>
            <span className="section-tag">EXPLORE OUR WORLD</span>
            <h2>Shop By <span>Category</span></h2>
            <p>Find everything you love, all in one place.</p>
          </div>
          <Link to="/shop" className="section-view-link">
            View All <FiArrowRight />
          </Link>
        </div>

        <div className="home-category-grid">
          {categories.map((item, index) => (
            <Link
              to="/shop"
              className={`home-category-card category-${index + 1}`}
              key={item.name}
            >
              <img src={item.image} alt={item.name} />
              <div className="category-overlay">
                <small>{item.subtitle}</small>
                <h3>{item.name}</h3>
                <span>Shop Now <FiArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="home-section trending-section">
        <div className="home-section-heading">
          <div>
            <span className="section-tag">HANDPICKED FOR YOU</span>
            <h2>New <span>Trending</span></h2>
            <p>Trending styles you don't want to miss.</p>
          </div>
          <Link to="/shop" className="section-view-link">
            View All <FiArrowRight />
          </Link>
        </div>

        <div className="home-product-grid">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="home-offer-banner">
        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Upgrade Your Style.<br />Save More Today!</h2>
          <p>Discover exciting styles at amazing prices.</p>
          <Link to="/shop">
            Explore Offers <FiArrowRight />
          </Link>
        </div>
        <div className="offer-circle">
          <strong>UP TO</strong>
          <b>50%</b>
          <span>OFF</span>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="home-section">
        <div className="home-section-heading">
          <div>
            <span className="section-tag">CUSTOMER FAVOURITES</span>
            <h2>Our Best <span>Sellers</span></h2>
            <p>Popular picks loved by our shoppers.</p>
          </div>
          <Link to="/shop" className="section-view-link">
            Shop All <FiArrowRight />
          </Link>
        </div>

        <div className="home-product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="home-newsletter">
        <span>STAY IN STYLE</span>
        <h2>Get the Latest <span>Fashion Updates</span></h2>
        <p>Explore new arrivals, special offers and trending collections.</p>
        <Link to="/shop">Start Shopping <FiArrowRight /></Link>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <h2>Shopping<span>Zone.</span></h2>
            <p>
              Discover your style with our latest fashion collections.
              Quality, comfort and trends in one destination.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com" aria-label="Instagram"><FiInstagram /></a>
              <a href="https://facebook.com" aria-label="Facebook"><FiFacebook /></a>
              <a href="https://twitter.com" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-column">
            <h3>Categories</h3>
            <Link to="/shop">Men's Shoes</Link>
            <Link to="/shop">Women's Shoes</Link>
            <Link to="/shop">Wallets</Link>
            <Link to="/shop">Sunglasses</Link>
          </div>

          <div className="footer-column">
            <h3>Customer Care</h3>
            <Link to="/faq">FAQ</Link>
            <Link to="/shop">Shopping Guide</Link>
            <Link to="/contact">Help & Support</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ShoppingZone. All Rights Reserved.</p>
          <p>Made for your everyday style ✦</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;