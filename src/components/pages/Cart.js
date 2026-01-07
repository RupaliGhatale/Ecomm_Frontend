import React, { useState, useEffect } from "react";
import { useCart } from "../../cart/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty } = useCart();

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(cartItems.length / itemsPerPage);

  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const items = cartItems.slice(start, end);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cartItems.length === 0) {
    return <h2 className="empty-cart">Your cart is empty!</h2>;
  }

  return (
    <div className="cart-wrapper">
      <h2 className="cart-title">My Cart</h2>

      {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} className="item-image" />

          <div className="item-info">
            <h3>{item.title}</h3>
            <p>Price: ₹ {item.price}</p>

            <div className="qty-wrapper">
              <label>Qty:</label>
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) =>
                  updateQty(item.id, Number(e.target.value))
                }
              />
            </div>

            <p>Total: ₹ {item.price * item.qty}</p>
          </div>

          <button
            className="btn-remove"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}

      <div className="cart-footer">
        <h3>Grand Total: ₹ {totalPrice}</h3>
        <button className="btn-checkout">Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
