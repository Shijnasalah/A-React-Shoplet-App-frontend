import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { money } from "../utils/product";

const TAX_RATE = 0.05; // Example estimate: 5%. Change this to match your assignment/backend.

export default function Cart() {
  const { cartItems, subtotal, clearCart } = useCart();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <section className="container page-section">
      <div className="page-title"><span className="eyebrow">YOUR SELECTIONS</span><h1>Shopping Cart</h1><p>Review your items before checkout.</p></div>
      {cartItems.length === 0 ? (
        <div className="empty-cart"><ShoppingBag size={48} /><h2>Your cart is empty</h2><p>Looks like you haven't added anything yet.</p><Link to="/products" className="btn btn-primary">Start shopping</Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">{cartItems.map(item => <CartItem key={item.id} item={item} />)}<button className="clear-cart" onClick={clearCart}>Clear cart</button></div>
          <aside className="summary-card">
            <h2>Order Summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="summary-row"><span>Estimated tax (5%)</span><span>{money(tax)}</span></div>
            <div className="summary-row total-row"><b>Total</b><b>{money(total)}</b></div>
            <button className="btn btn-primary checkout-button" onClick={() => alert("Checkout can be connected when the backend checkout API is available.")}>Proceed to Checkout</button>
            <p className="summary-note">Tax is an estimate and may change at checkout.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
