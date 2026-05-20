import { whyEV } from "../data";
import useReveal from "../hooks/useReveal";

export default function About() {
  useReveal();

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      {/* ── Intro ─────────────────────────────────────── */}
      <section className="section" id="why-ev-intro">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>{whyEV.headline}</h2>
            <p>{whyEV.intro}</p>
          </div>

          {/* Stats */}
          <div className="stats-grid reveal" style={{ marginBottom: 64 }}>
            {whyEV.stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="benefits-grid">
            {whyEV.benefits.map((b, i) => (
              <div className="benefit-card glass-card reveal" key={i}>
                <span className="icon">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EV vs Petrol Comparison ───────────────────── */}
      <section className="section" style={{ background: "var(--bg-secondary)" }} id="ev-vs-petrol">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>EV vs Petrol — The Numbers</h2>
            <p>See how much you save every year by switching to electric.</p>
          </div>

          <div className="reveal" style={{ maxWidth: 700, margin: "0 auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.95rem"
            }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--border-accent)" }}>
                  <th style={thStyle}></th>
                  <th style={{ ...thStyle, color: "var(--accent)" }}>Trevon EV</th>
                  <th style={thStyle}>Petrol Scooter</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={tdStyle}>{row.label}</td>
                    <td style={{ ...tdStyle, color: "var(--accent)", fontWeight: 600 }}>{row.ev}</td>
                    <td style={tdStyle}>{row.petrol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "14px 16px",
  fontFamily: "var(--font-heading)",
  fontSize: "0.9rem",
  color: "var(--text-secondary)",
};

const tdStyle = {
  padding: "14px 16px",
  color: "var(--text-secondary)",
};

const comparisonRows = [
  { label: "Fuel/Charge Cost per km", ev: "₹0.15", petrol: "₹2.50" },
  { label: "Monthly Fuel Cost (30km/day)", ev: "₹135", petrol: "₹2,250" },
  { label: "Annual Servicing Cost", ev: "₹500–1,000", petrol: "₹3,000–5,000" },
  { label: "Engine Oil Changes", ev: "None", petrol: "Every 3,000 km" },
  { label: "Noise Level", ev: "Near silent", petrol: "60–80 dB" },
  { label: "Emissions", ev: "Zero", petrol: "~50g CO₂/km" },
  { label: "Govt. Subsidy Available", ev: "✅ Up to ₹25,000", petrol: "❌ None" },
];
