import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductGrid from "../components/ProductGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data.slice(0, 4));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to connect to the products API. Check your backend and API URL.");
    } finally { setLoading(false); }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">WELCOME TO SHOPLET</span>
            <h1>Everything You Need<br />
              <span>All In One Place.</span></h1>
            <p>Quality products, everyday essentials, and fast delivery—all at your fingertips.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop now➔ </Link>
            </div>
          </div>

        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>

            <h2>Featured products</h2></div>
          <Link to="/products" className="text-link">View all ➔</Link></div>
        {loading ? <LoadingSpinner /> : error ? <ErrorMessage message={error} onRetry={loadProducts} /> : <ProductGrid products={products} />}
      </section>
    </>
  );
}
