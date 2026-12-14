import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/productService";
import { productCategory } from "../utils/product";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true); setError("");
      setProducts(await getProducts());
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products. Please check your backend API.");
    } finally { setLoading(false); }
  }

  useEffect(() => { loadProducts(); }, []);

  const categories = useMemo(
    () => [...new Set(products.map(productCategory))].sort(),
    [products]
  );
  const filteredProducts = selected === "All"
    ? products
    : products.filter(product => productCategory(product) === selected);

  return (
    <section className="section container page-section">
      <div className="page-title">
        <span className="eyebrow">OUR COLLECTION</span>
        <h1>All Products</h1>
        <p>Curated Picks for Everyday Life.</p>
        </div>
      {!loading && !error && <CategoryFilter categories={categories} selected={selected} onSelect={setSelected} />}
      {loading ? <LoadingSpinner /> : error ? 
      <ErrorMessage message={error} onRetry={loadProducts} /> : <ProductGrid products={filteredProducts} />}
    </section>
  );
}
