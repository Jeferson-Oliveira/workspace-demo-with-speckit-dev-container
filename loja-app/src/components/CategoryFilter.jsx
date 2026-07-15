export default function CategoryFilter({ categories, selectedCategory, onChange }) {
  return (
    <div className="category-filter">
      <select
        value={selectedCategory}
        onChange={(e) => onChange(e.target.value)}
        className="category-select"
      >
        <option value="">Todas as categorias</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
