export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filters">
      <button
        className={selected === "All" ? "filter active" : "filter"}
        onClick={() => onSelect("All")}>All</button>
      {categories.map(category => (
        <button
          key={category}
          className={selected === category ? "filter active" : "filter"}
          onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
