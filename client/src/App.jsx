import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  MARKETPLACE_BENEFITS,
} from './data/marketplaceData';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState('');

  const showNotice = (message) => {
    setNotice(message);
  };

  const handleAddToCart = (product) => {
    setCartCount((prev) => prev + 1);
    showNotice(`Added "${product.name}" (demo item) to your cart.`);
  };

  const handleAuthClick = (action) => {
    showNotice(`${action} will be connected when the backend & authentication are added.`);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onAuthClick={handleAuthClick}
      />

      {notice && (
        <div className="toast-banner" role="status">
          <span>{notice}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Dismiss notification"
            onClick={() => setNotice('')}
          >
            &times;
          </button>
        </div>
      )}

      <main className="main-content">
        <Hero />
        <Categories
          categories={CATEGORIES}
          onSelectCategory={setSelectedCategory}
        />
        <FeaturedProducts
          products={FEATURED_PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onAddToCart={handleAddToCart}
        />
        <WhyChooseUs benefits={MARKETPLACE_BENEFITS} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
