import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        {/* Left: Headline, description, CTAs */}
        <div className="hero-content">
          <span className="hero-pill">Digital Marketplace for Builders &amp; Teams</span>
          <h1 className="hero-title">
            Software, Developer Tools &amp; Tech Assets in One Place
          </h1>
          <p className="hero-description">
            NexTech Market connects developers, creators, and technology teams
            with curated software, CLI utilities, UI templates, and digital
            resources built to accelerate modern projects.
          </p>

          <div className="hero-actions">
            <a href="#products" className="btn btn-primary btn-lg">
              Explore Products
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#categories" className="btn btn-hero-secondary btn-lg">
              Browse Categories
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <strong>4 Core Categories</strong>
              <span>Software to UI Kits</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <strong>Instant Access</strong>
              <span>Digital downloads &amp; keys</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <strong>Creator Friendly</strong>
              <span>Built for tech sellers</span>
            </div>
          </div>
        </div>

        {/* Right: Tech-themed visual showcase card */}
        <div className="hero-visual" aria-hidden="true">
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">nextech-market.config.js</span>
            </div>
            <div className="terminal-body">
              <pre>
                <code>
                  <span className="code-keyword">export const</span>{' '}
                  <span className="code-var">marketplace</span> = {'{\n'}
                  {'  '}name: <span className="code-string">&apos;NexTech Market&apos;</span>,{'\n'}
                  {'  '}focus: [<span className="code-string">&apos;Software&apos;</span>,{' '}
                  <span className="code-string">&apos;DevTools&apos;</span>,{' '}
                  <span className="code-string">&apos;Templates&apos;</span>],{'\n'}
                  {'  '}delivery: <span className="code-string">&apos;Instant Digital&apos;</span>,{'\n'}
                  {'  '}status: <span className="code-accent">&apos;Ready to Explore&apos;</span>,{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>
            <div className="terminal-footer">
              <div className="mini-stat">
                <span className="mini-label">Demo Preview</span>
                <span className="mini-value">v1.0 Frontend</span>
              </div>
              <div className="mini-pill">React + Vite</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
