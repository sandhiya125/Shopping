// 1. C:\Users\lenovo\elite\Frontend\frontend\src\App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import AddProduct from './pages/AddProduct';
import Login from './pages/Login';
import OrderTrack from './OrderTrack';
import Register from './Register';
import Cart from './pages/Cart';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/category" element={<Category />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/order-track" element={<OrderTrack/>} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
