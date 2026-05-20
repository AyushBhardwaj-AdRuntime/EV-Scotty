import { models } from "../data";
import ProductCard from "../components/ProductCard";
import useReveal from "../hooks/useReveal";

export default function Models({ onPreBook }) {
  useReveal();

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="models-page">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>Our Models</h2>
            <p>
              From daily commuters to weekend warriors — explore the Trevon
              lineup and find the perfect ride for your life.
            </p>
          </div>

          <div className="models-grid">
            {models.map((m) => (
              <div className="reveal" key={m.id}>
                <ProductCard product={m} onPreBook={onPreBook} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
