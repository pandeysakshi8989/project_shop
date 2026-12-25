import './WhyChooseUs.css';

function WhyChooseUs({ benefits }) {
  return (
    <section id="about" className="section benefits-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Why Choose NexTech Market</span>
          <h2 className="section-title">
            Designed for Modern Software Buyers &amp; Creators
          </h2>
          <p className="section-subtitle">
            Everything you need to discover reliable tools or share your own
            digital products with a growing developer community.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={benefit.id} className="benefit-card">
              <span className="benefit-number">0{index + 1}</span>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
