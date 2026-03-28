import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <h4>{item.name} - ₹{item.price}</h4>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <div className="total">Total: ₹{total}</div>

      <button className="checkout-btn">Proceed to Checkout</button>
    </div>
  );
}

export default Cart;