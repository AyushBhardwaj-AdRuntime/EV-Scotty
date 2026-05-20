import { howToBuy } from "../data";
import useReveal from "../hooks/useReveal";

export default function HowToBuy({ onPreBook }) {
  useReveal();

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="how-to-buy-page">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>{howToBuy.headline}</h2>
            <p>{howToBuy.intro}</p>
          </div>

          <div className="steps-container">
            {howToBuy.steps.map((s, i) => (
              <div className="step-card glass-card reveal" key={i}>
                <span className="step-number">{s.step}</span>
                <span className="icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>

          <div className="subsidy-note reveal">
            <p>
              <strong>💡 Government Subsidies: </strong>
              {howToBuy.subsidyNote}
            </p>
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }} className="reveal">
            <button className="btn btn-primary" onClick={onPreBook} style={{ fontSize: "1.05rem", padding: "16px 40px" }}>
              Pre-book Your Trevon Now →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
