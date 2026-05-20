import { Link } from "react-router-dom";

export default function ProductCard({ product, onPreBook }) {
  const segmentLabel = {
    urban: "Urban",
    rural: "All-Terrain",
    premium: "Premium",
    budget: "Best Value",
  };

  return (
    <div className="product-card glass-card" id={`product-${product.id}`}>
      <div className="product-card-image">
        <span className="product-card-badge">
          {segmentLabel[product.segment] || product.segment}
        </span>
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-card-tagline">{product.tagline}</p>

        <div className="product-specs">
          <div className="spec">
            <strong>{product.range}</strong>
            <span>Range</span>
          </div>
          <div className="spec">
            <strong>{product.topSpeed}</strong>
            <span>Top Speed</span>
          </div>
          <div className="spec">
            <strong>{product.battery}</strong>
            <span>Battery</span>
          </div>
          <div className="spec">
            <strong>{product.chargingTime}</strong>
            <span>Charge Time</span>
          </div>
        </div>

        <div className="product-card-price">
          <span className="price">{product.price}</span>
          <span className="emi">EMI from {product.emi}</span>
        </div>
      </div>

      <div className="product-card-actions">
        <button className="btn btn-primary" onClick={onPreBook}>
          Pre-book →
        </button>
        <Link to="/contact" className="btn btn-outline">
          Test Ride
        </Link>
      </div>
    </div>
  );
}
