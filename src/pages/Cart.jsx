import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0)
    return <h2 style={{ padding: "30px" }}>Cart is empty 🛒</h2>;

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "auto" }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            gap: "15px",
            padding: "15px",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          <img src={item.thumbnail} width="80" />

          <div style={{ flex: 1 }}>
            <h4>{item.title}</h4>
            <p>
              ₹ {item.price} × {item.quantity}
            </p>
          </div>

          <button
            className="btn-danger"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>
    </div>
  );
};

export default Cart;
