import { useCart } from "../context/CartContext";
import { money } from "../utils/product";

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  return (
    <article className="cart-item">
      {item.image ? <img src={item.image} alt={item.name} /> : <div className="cart-image-placeholder">ShopNest</div>}
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>{money(item.price)}</p>
        <div className="quantity-control">
          <button aria-label="Decrease quantity" onClick={() => decreaseQuantity(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button aria-label="Increase quantity" onClick={() => increaseQuantity(item.id)}>+</button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>{money(item.price * item.quantity)}</strong>
        <button className="remove-button" onClick={() => removeFromCart(item.id)}>❌ Remove</button>
      </div>
    </article>
  );
}
