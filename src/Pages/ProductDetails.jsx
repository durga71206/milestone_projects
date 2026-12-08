import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";


function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load product details.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 className="status">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="status">{error}</h2>;
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <h1>{product.title}</h1>

        <h3>${product.price}</h3>

        <p>
          <b>Category:</b> {product.category}
        </p>

        <p>
          <b>Rating:</b> ⭐ {product.rating.rate}
        </p>

        <p>{product.description}</p>

        <button
             className="add-btn"
             onClick={() => {
             addToCart(product);
             alert("Product added to cart!");
  }}
>
  Add to Cart
</button>

        <br />
        <br />

        <Link to="/">Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
