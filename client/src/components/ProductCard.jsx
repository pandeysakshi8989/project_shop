import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className="product-category">{product.category}</span>
        <span className="product-demo-badge">{product.badge}</span>
      </div>

      <h3 className="product-title">{product.name}</h3>
      <p className="product-description">{product.description}</p>

      <div className="product-card-footer">
        <div className="product-price">
          <span className="price-amount">${product.price}</span>
          <span className="price-note">Sample price</span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
