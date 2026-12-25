import './Categories.css';

function CategoryIcon({ type }) {
  switch (type) {
    case 'software':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8 20H16M12 18V20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'tools':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8 9L4 12L8 15M16 9L20 12L16 15M13.5 6L10.5 18"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tech':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M9 3V7M15 3V7M9 17V21M15 17V21M3 9H7M3 15H7M17 9H21M17 15H21"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 6.5C4 5.4 4.9 4.5 6 4.5H18C19.1 4.5 20 5.4 20 6.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V6.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path d="M4 9.5H20M9.5 9.5V19.5" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );
  }
}

function Categories({ categories, onSelectCategory }) {
  const handleCategoryClick = (categoryName) => {
    onSelectCategory(categoryName);
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="section categories-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Browse by Category</span>
          <h2 className="section-title">Explore Digital Product Categories</h2>
          <p className="section-subtitle">
            Find software, developer utilities, and ready-to-use digital assets
            organized for fast discovery.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="category-card"
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="category-icon">
                <CategoryIcon type={category.icon} />
              </div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
              <span className="category-meta">
                {category.sampleCount} &rarr;
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
