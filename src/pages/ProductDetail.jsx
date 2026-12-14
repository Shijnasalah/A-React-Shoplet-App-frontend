import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart, CheckCircle } from "lucide-react";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { money, productImage, productName } from "../utils/product";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true); setError("");
        const data = await getProductById(id);
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || "We couldn't find this product. Check the product API.");
      } finally { if (active) setLoading(false); }
    }
    load();
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="container page-section"><LoadingSpinner text="Loading product details..." /></div>;
  if (error) return <div className="container page-section"><ErrorMessage message={error} /></div>;
  if (!product) return <div className="container page-section empty-state">Product not found.</div>;

  const image = productImage(product);
  return (
    <section className="container page-section">
      <Link to="/products" className="back-link"><ArrowLeft size={17} /> Back to products</Link>
      <div className="detail-layout">
        <div className="detail-image">{image ? <img src={image} alt={productName(product)} /> : <div className="image-placeholder">ShopNest</div>}</div>
        <div className="detail-info">
          <span className="eyebrow">{product.category?.name || product.category || "SHOPNEST COLLECTION"}</span>
          <h1>{productName(product)}</h1>
          <p className="detail-price">{money(product.price)}</p>
          <p className="detail-description">{product.description || "A great addition to your everyday essentials. Add this product to your cart to continue shopping."}</p>
          {product.brand && <p><b>Brand:</b> {product.brand}</p>}
          {product.stock !== undefined && <p><b>Availability:</b> {product.stock > 0 ? "In stock" : "Out of stock"}</p>}
          <button className="btn btn-primary add-detail" disabled={product.stock === 0} onClick={() => { addToCart(product); setAdded(true); }}>
            <ShoppingCart size={18} /> Add to Cart
          </button>
          {added && <p className="success-message"><CheckCircle size={16} /> Added to your cart.</p>}
        </div>
      </div>
    </section>
  );
}
