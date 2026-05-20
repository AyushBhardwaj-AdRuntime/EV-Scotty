import { Link } from "react-router-dom";
import { hero, models, whyEV, brand } from "../data";
import useReveal from "../hooks/useReveal";

export default function Home({ onPreBook }) {
  useReveal();

  return (
    <div className="page-enter">
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="hero cinematic-hero-section">
        <div className="container hero-container cinematic-hero">
          <div className="hero-logo-wrapper">
            <div className="logo-glow-behind"></div>
            <img src={brand.logo} alt="Trevon EV Logo" className="hero-massive-logo" />
          </div>
          <div className="hero-content cinematic-content">
            <h1 className="hero-title">
              Ride Electric. <span className="text-gradient">Ride India.</span>
            </h1>
            <p className="hero-subtitle cinematic-subtitle">
              {brand.description}
            </p>
            <div className="hero-buttons cinematic-buttons">
              <button className="btn btn-primary btn-glow" onClick={onPreBook}>
                Pre-book Now →
              </button>
              <Link to="/models" className="btn btn-outline">
                Explore Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────── */}
      <section className="stats-bar" id="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {whyEV.stats.map((stat, i) => (
              <div className="stat-item reveal" key={i}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why EV Highlights ────────────────────────── */}
      <section className="section" id="home-why-ev">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>Why Go Electric?</h2>
            <p>Save money, save the planet, and ride smarter — every single day.</p>
          </div>
          <div className="benefits-grid">
            {whyEV.benefits.slice(0, 3).map((b, i) => (
              <div className="benefit-card glass-card reveal" key={i}>
                <span className="icon">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link to="/why-ev" className="btn btn-outline">
              Learn More About EVs →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Models ──────────────────────────── */}
      <section className="section" style={{ background: "var(--bg-secondary)" }} id="home-models">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>Our Lineup</h2>
            <p>From budget-friendly commuters to high-performance machines — there's a Trevon for everyone.</p>
          </div>
          <div className="models-grid">
            {models.slice(0, 2).map((m) => (
              <div className="product-card glass-card reveal" key={m.id}>
                <div className="product-card-image">
                  <img src={m.image} alt={m.name} />
                </div>
                <div className="product-card-body">
                  <h3>{m.name}</h3>
                  <p className="product-card-tagline">{m.tagline}</p>
                  <div className="product-card-price">
                    <span className="price">{m.price}</span>
                    <span className="emi">EMI from {m.emi}</span>
                  </div>
                </div>
                <div className="product-card-actions">
                  <button className="btn btn-primary" onClick={onPreBook}>Pre-book →</button>
                  <Link to="/models" className="btn btn-outline">View All</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
