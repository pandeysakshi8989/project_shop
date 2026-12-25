import ProductCard from './ProductCard';
import './FeaturedProducts.css';

const FILTER_OPTIONS = [
  'All',
  'Software',
  'Developer Tools',
  'Technology Products',
  'Templates & Digital Resources',
];

function FeaturedProducts({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onResetFilters,
  onAddToCart,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="section products-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Showcase</span>
          <h2 className="section-title">Featured Digital Products</h2>
          <p className="section-subtitle">
            Explore sample software, developer tools, and templates across the
            marketplace.
          </p>
        </div>

        {/* Clear Demonstration Notice */}
        <div className="demo-notice" role="note">
          <strong>Demonstration Data:</strong> All product names, descriptions,
          and sample prices shown below are placeholder listings for preview
          purposes only.
        </div>

        {/* Category Filter Pills */}
        <div className="filter-bar" role="group" aria-label="Filter products by category">
          {FILTER_OPTIONS.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${
                selectedCategory === category ? 'is-active' : ''
              }`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              No demo products matched your current filter
              {searchQuery ? ` for "${searchQuery}"` : ''}.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onResetFilters}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
