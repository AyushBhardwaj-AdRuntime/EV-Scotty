import { services } from "../data";
import useReveal from "../hooks/useReveal";

export default function Services() {
  useReveal();

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="services-page">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>{services.headline}</h2>
            <p>{services.intro}</p>
          </div>

          <div className="services-grid">
            {services.items.map((item, i) => (
              <div className="service-card glass-card reveal" key={i}>
                <span className="icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
