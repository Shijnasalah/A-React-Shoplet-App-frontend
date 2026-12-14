import { Link, NavLink } from "react-router-dom";

import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="logo"><span className="logo-icon">🛍️</span>ShopLet</Link>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/cart" className="cart-nav">
            🛒 Cart <span className="cart-badge">{itemCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
