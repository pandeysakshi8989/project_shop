import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#home" className="footer-brand">
            NexTech <span>Market</span>
          </a>
          <p className="footer-tagline">
            A digital marketplace for software, developer tools, technology
            products, and creative digital resources.
          </p>
        </div>

        <div className="footer-col">
          <h4>Marketplace</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#products">Explore Products</a>
            </li>
            <li>
              <a href="#categories">Categories</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
            <li>
              <a href="#about">Why NexTech Market</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Help &amp; Support</h4>
          <ul>
            <li>
              <a href="#products">Help Center</a>
            </li>
            <li>
              <a href="#products">Licensing FAQ</a>
            </li>
            <li>
              <a href="mailto:support@nextechmarket.demo">
                support@nextechmarket.demo
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {CURRENT_YEAR} NexTech Market. Demo UI preview.</p>
          <p>Built with React &amp; Vite.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
