import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { money, productId, productImage, productName } from "../utils/product";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const id = productId(product);
  const image = productImage(product);
  return (
    <article className="product-card">
      <Link to={`/products/${id}`} className="product-image-wrap">
        {image ? <img src={image} alt={productName(product)} /> : <div className="image-placeholder">ShopLet</div>}
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category?.name || product.category || "Featured"}</p>
        <Link to={`/products/${id}`} className="product-name">{productName(product)}</Link>
        <div className="product-card-bottom">
          <strong>{money(product.price)}</strong>
          <button className="icon-button" aria-label="Add to cart" onClick={() => addToCart(product)}>🛒</button>
        </div>
      </div>
    </article>
  );
}
