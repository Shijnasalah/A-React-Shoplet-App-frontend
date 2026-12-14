import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-logo">ShopLet</Link>
          <p>Eveything you love, in one place.</p>
        </div>
        
        <p className="copyright">@ 2026.ShopLet.All rights reserved.</p>
      </div>
    </footer>
  );
}
