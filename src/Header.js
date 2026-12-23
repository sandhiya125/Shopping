import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingCart,
  
  FiX
} from "react-icons/fi";
import "./Header.css";

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search)}`);
      setSearch("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Moving Marquee */}
      <div className="top-offer">
        <div className="marquee-content">
          ✨ WELCOME TO SHOPPINGZONE ✨
          &nbsp;&nbsp; FREE SHIPPING ON ORDERS ABOVE ₹999
          &nbsp;&nbsp; ✨ FLAT 50% OFF ✨
          &nbsp;&nbsp; NEW COLLECTION ARRIVED
          &nbsp;&nbsp; ✨ SHOP YOUR FAVOURITES ✨
          &nbsp;&nbsp; EXCLUSIVE DEALS EVERY DAY
        </div>
      </div>

      {/* Header */}
      <header className="sz-header">

        <Link to="/" className="sz-logo">
          SHOPPING<span>ZONE</span>
        </Link>

        <nav className="sz-nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/category">Categories</Link>
          <Link to="/order-track">OrderTrack</Link>
          <Link to="/cart">
  <FiShoppingBag />
</Link>

          
        </nav>

        {/* Four Working Icons */}
        <div className="header-icons">

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            title="Search"
          >
            {searchOpen ? <FiX /> : <FiSearch />}
          </button>

          <button
            onClick={() => navigate("/wishlist")}
            title="Wishlist"
          >
            <FiHeart />
          </button>

          <button
            onClick={() => navigate("/cart")}
            title="Cart"
          >
            <FiShoppingCart />
          </button>

          <button
            onClick={() => navigate("/login")}
            title="Login"
          >
            <FiUser />
          </button>

        </div>
      </header>

      {/* Search Box */}
      {searchOpen && (
        <form className="sz-search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search your favourite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            <FiSearch /> Search
          </button>
        </form>
      )}

    </>
  );
};

export default Header;