import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <div className="landing">
              <h2>Welcome to Houseplant Store 🌱</h2>
              <p>Your favorite place to shop for fresh green friends!</p>
              <Link to="/products" className="btn">Get Started</Link>
            </div>
          }
        />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
