import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectProducts } from "../features/productsSlice";
import { addToCart } from "../features/cartSlice";

function ProductList() {
  const products = useSelector(selectProducts);
  const dispatch = useDispatch();

  return (
    <div className="product-list">
      {products.map((plant) => (
        <div className="card" key={plant.id}>
          <img src={plant.image} alt={plant.name} />
          <h3>{plant.name}</h3>
          <p>${plant.price}</p>
          <button onClick={() => dispatch(addToCart(plant))}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
