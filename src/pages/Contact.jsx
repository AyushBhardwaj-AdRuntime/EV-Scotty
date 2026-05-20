import { useState } from "react";
import { contact, dealershipFormFields } from "../data";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  useReveal();
  const [activeTab, setActiveTab] = useState("contact");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="contact-page">
        <div className="container">
          <div className="section-header reveal">
            <div className="accent-line"></div>
            <h2>Get in Touch</h2>
            <p>Have a question, want a test ride, or interested in a dealership? We'd love to hear from you.</p>
          </div>

          {/* Tab Switcher */}
          <div className="reveal" style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48 }}>
            <button
              className={`btn ${activeTab === "contact" ? "btn-primary" : "btn-outline"}`}
              onClick={() => { setActiveTab("contact"); setSubmitted(false); }}
            >
              Contact Us
            </button>
            <button
              className={`btn ${activeTab === "dealership" ? "btn-primary" : "btn-outline"}`}
              onClick={() => { setActiveTab("dealership"); setSubmitted(false); }}
            >
              Apply for Dealership
            </button>
          </div>

          <div className="contact-grid reveal">
            {/* Left: Contact Info */}
            <div className="contact-info">
              <div className="contact-info-item">
                <div className="icon-box">📍</div>
                <div>
                  <h4>Office Address</h4>
                  <p>{contact.address}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="icon-box">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p><a href={`tel:${contact.phone}`}>{contact.phone}</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="icon-box">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="icon-box">💬</div>
                <div>
                  <h4>WhatsApp</h4>
                  <p><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Chat with us</a></p>
                </div>
              </div>

              {/* Map */}
              <div style={{
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                border: "1px solid var(--border)",
                marginTop: 8,
              }}>
                <iframe
                  src={contact.mapEmbedUrl}
                  width="100%"
                  height="220"
                  style={{ border: 0, display: "block", filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Trevon EV Location"
                ></iframe>
              </div>
            </div>

            {/* Right: Form */}
            <div className="glass-card" style={{ padding: 36 }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <span style={{ fontSize: "3rem", display: "block", marginBottom: 16 }}>✅</span>
                  <h3>Submitted Successfully!</h3>
                  <p>Our team will get back to you within 24 hours.</p>
                </div>
              ) : activeTab === "contact" ? (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ marginBottom: 24 }}>Send us a Message</h3>
                  <div className="form-group">
                    <label htmlFor="c-name">Full Name *</label>
                    <input type="text" id="c-name" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-phone">Phone *</label>
                    <input type="tel" id="c-phone" placeholder="+91 98765 43210" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-email">Email</label>
                    <input type="email" id="c-email" placeholder="you@example.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-message">Message *</label>
                    <textarea id="c-message" placeholder="How can we help you?" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Message →
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ marginBottom: 24 }}>Apply for Dealership</h3>
                  {dealershipFormFields.map((field) => (
                    <div className="form-group" key={field.name}>
                      <label htmlFor={`d-${field.name}`}>
                        {field.label}{field.required ? " *" : ""}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea id={`d-${field.name}`} placeholder={field.label} required={field.required}></textarea>
                      ) : field.type === "select" ? (
                        <select id={`d-${field.name}`} required={field.required}>
                          {field.options.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : (
                        <input type={field.type} id={`d-${field.name}`} placeholder={field.label} required={field.required} />
                      )}
                    </div>
                  ))}
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Submit Application →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
