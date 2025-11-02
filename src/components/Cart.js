import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCart, increaseQty, decreaseQty, removeFromCart } from "../features/cartSlice";
import { Link } from "react-router-dom";

function Cart() {
  const { items, totalAmount } = useSelector(selectCart);
  const dispatch = useDispatch();

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      {items.length === 0 ? (
        <p>No items in your cart.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <p>Qty: {item.quantity}</p>
                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
              </div>
            </div>
          ))}
          <h3>Total: ${totalAmount.toFixed(2)}</h3>
          <button>Checkout (Coming Soon)</button>
          <Link to="/">Continue Shopping</Link>
        </>
      )}
    </div>
  );
}

export default Cart;
