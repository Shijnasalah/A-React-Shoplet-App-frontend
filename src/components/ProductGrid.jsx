import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) return <div className="empty-state">No products found in this category.</div>;
  return <div className="product-grid">{products.map((product, index) => (
    <ProductCard key={product._id || product.id || index} product={product} />
  ))}</div>;
}
