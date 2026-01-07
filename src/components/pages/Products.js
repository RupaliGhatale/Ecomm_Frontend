import { useEffect, useState } from "react";
import { useCart } from "../../cart/CartContext";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleAddToCart = (product) => {
    if (!token) {
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Products</h2>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10, width: 200 }}>
            <img src={p.image} alt={p.title} width="100" height="100" />
            <h4>{p.title.slice(0, 30)}</h4>
            <p>₹ {p.price}</p>
            <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
