import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCart } from "../features/cartSlice";

function Header() {
  const { totalQuantity } = useSelector(selectCart);

  return (
    <header className="header">
      <h1>🌿 Houseplant Store</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">🛒 Cart ({totalQuantity})</Link>
      </nav>
    </header>
  );
}

export default Header;
