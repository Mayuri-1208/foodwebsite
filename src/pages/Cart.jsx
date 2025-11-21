import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css"; 

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeItem } = useCart();

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.image} alt={item.title} className="cart-img" />

              <div className="cart-info">
                <h2>{item.title}</h2>
                <p className="price">₹ {item.price}</p>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total">
        <h2>Total: ₹ {totalAmount}</h2>
      </div>
    </div>
  );
};

export default Cart;
