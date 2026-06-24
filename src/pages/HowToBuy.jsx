import { howToBuy } from "../data";
import Icon from "../components/Icons";
import useReveal from "../hooks/useReveal";

export default function HowToBuy() {
  useReveal();

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="how-to-buy-page">
        <div className="container">
          <div className="section-header reveal">
            <h2>{howToBuy.headline}</h2>
            <p>{howToBuy.intro}</p>
          </div>

          <div className="steps-container">
            {howToBuy.steps.map((s, i) => (
              <div className="step-card card reveal" key={i}>
                <span className="step-number">{s.step}</span>
                <span className="icon"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>

          <div className="subsidy-note reveal">
            <p>
              <strong>Government Subsidies: </strong>
              {howToBuy.subsidyNote}
            </p>
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }} className="reveal">
            {/* Pre-book button removed */}
          </div>
        </div>
      </section>
    </div>
  );
}
