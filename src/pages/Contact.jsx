import { useState, useRef } from "react";
import { contact, dealershipFormFields } from "../data";
import useReveal from "../hooks/useReveal";

// ── GA4 helper ────────────────────────────────────────────────
const gaEvent = (eventName, params = {}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params);
  }
};

// ── Google Sheets webhook URL (Apps Script Web App) ───────────
// Paste your deployed Apps Script URL here after setup (Step 3 in docs)
const SHEETS_WEBHOOK_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL";

// ── Web3Forms Access Key ──────────────────────────────────────
const WEB3FORMS_KEY = "aa1e4041-bd0c-4664-a7c5-05c672f29035";

export default function Contact() {
  useReveal();
  const [activeTab, setActiveTab] = useState("contact");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const contactFormRef = useRef(null);
  const dealerFormRef = useRef(null);

  // ── Send to both Web3Forms + Google Sheets ────────────────
  const submitToAll = async (formData, formType) => {
    setStatus("loading");

    // 1️⃣ Fire GA4 "form_start" event
    gaEvent("form_submit_attempt", {
      event_category: "Contact Form",
      event_label: formType === "contact" ? "Contact Us" : "Dealership Application",
    });

    try {
      // 2️⃣ Submit to Web3Forms (sends email to contact@trevonev.com)
      const web3Payload = {
        access_key: WEB3FORMS_KEY,
        subject: formType === "contact"
          ? "New Contact Inquiry — Trevon EV Website"
          : "New Dealership Application — Trevon EV Website",
        from_name: "Trevon EV Website",
        ...Object.fromEntries(formData),
      };

      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(web3Payload),
      });

      const web3Data = await web3Res.json();

      if (!web3Data.success) {
        throw new Error("Web3Forms submission failed");
      }

      // 3️⃣ Submit to Google Sheets
      // Using navigator.sendBeacon + hidden form fallback
      // This bypasses ALL CORS issues that fetch has with Google Apps Script
      if (SHEETS_WEBHOOK_URL !== "YOUR_APPS_SCRIPT_WEB_APP_URL") {
        const sheetsPayload = {
          formType,
          timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
          ...Object.fromEntries(formData),
        };
        const jsonStr = JSON.stringify(sheetsPayload);

        // Method: sendBeacon (most reliable for fire-and-forget)
        const sent = navigator.sendBeacon?.(SHEETS_WEBHOOK_URL, new Blob([jsonStr], { type: "text/plain" }));

        // Fallback: hidden form POST if sendBeacon fails
        if (!sent) {
          try {
            const iframe = document.createElement("iframe");
            iframe.name = "sheets_submit_frame";
            iframe.style.display = "none";
            document.body.appendChild(iframe);

            const form = document.createElement("form");
            form.method = "POST";
            form.action = SHEETS_WEBHOOK_URL;
            form.target = "sheets_submit_frame";

            const input = document.createElement("input");
            input.type = "hidden";
            input.name = "payload";
            input.value = jsonStr;
            form.appendChild(input);

            document.body.appendChild(form);
            form.submit();

            // Cleanup after 5 seconds
            setTimeout(() => {
              form.remove();
              iframe.remove();
            }, 5000);
          } catch (e) {
            // Silently fail — email via Web3Forms already succeeded
          }
        }
      }

      // 4️⃣ Fire GA4 "form_success" event
      gaEvent("form_submit_success", {
        event_category: "Contact Form",
        event_label: formType === "contact" ? "Contact Us" : "Dealership Application",
      });

      setStatus("success");

      // Reset the correct form
      if (formType === "contact" && contactFormRef.current) contactFormRef.current.reset();
      if (formType === "dealership" && dealerFormRef.current) dealerFormRef.current.reset();

      // Auto-reset success banner after 5s
      setTimeout(() => setStatus("idle"), 5000);

    } catch (err) {
      console.error("Form submission error:", err);

      // Fire GA4 error event
      gaEvent("form_submit_error", {
        event_category: "Contact Form",
        event_label: formType === "contact" ? "Contact Us" : "Dealership Application",
        error_message: err.message,
      });

      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    submitToAll(formData, "contact");
  };

  const handleDealershipSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    submitToAll(formData, "dealership");
  };

  // ── Status Banner ─────────────────────────────────────────
  const StatusBanner = () => {
    if (status === "success") {
      return (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--accent-soft)", border: "1px solid var(--accent-border)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "var(--accent)", fontSize: "1.5rem" }}>✓</div>
          <h3>Submitted Successfully!</h3>
          <p>Our team will get back to you within 24 hours.</p>
        </div>
      );
    }
    if (status === "error") {
      return (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(214, 69, 69, 0.12)", border: "1px solid rgba(214, 69, 69, 0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "#D64545", fontSize: "1.2rem" }}>✕</div>
          <h3>Submission Failed</h3>
          <p>Something went wrong. Please try again or WhatsApp us directly.</p>
        </div>
      );
    }
    return null;
  };

  const isLoading = status === "loading";

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      <section className="section" id="contact-page">
        <div className="container">
          <div className="section-header reveal">
            <h2>Get in Touch</h2>
            <p>Have a question, want a test ride, or interested in a dealership? We'd love to hear from you.</p>
          </div>

          {/* Tab Switcher */}
          <div className="reveal" style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48 }}>
            <button
              className={`btn ${activeTab === "contact" ? "btn-primary" : "btn-outline"}`}
              onClick={() => { setActiveTab("contact"); setStatus("idle"); }}
            >
              Contact Us
            </button>
            <button
              className={`btn ${activeTab === "dealership" ? "btn-primary" : "btn-outline"}`}
              onClick={() => { setActiveTab("dealership"); setStatus("idle"); }}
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
                  <p>
                    <a
                      href={contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => gaEvent("whatsapp_click", { event_category: "Contact", event_label: "WhatsApp Chat" })}
                    >
                      Chat with us
                    </a>
                  </p>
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
            <div className="card" style={{ padding: 36 }}>

              {/* Show status banners when not idle */}
              {(status === "success" || status === "error") ? (
                <StatusBanner />
              ) : activeTab === "contact" ? (

                /* ── Contact Form ── */
                <form ref={contactFormRef} onSubmit={handleContactSubmit}>
                  <h3 style={{ marginBottom: 24 }}>Send us a Message</h3>

                  <div className="form-group">
                    <label htmlFor="c-name">Full Name *</label>
                    <input type="text" id="c-name" name="name" placeholder="Your full name" required disabled={isLoading} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-phone">Phone *</label>
                    <input type="tel" id="c-phone" name="phone" placeholder="+91 98765 43210" required disabled={isLoading} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-email">Email</label>
                    <input type="email" id="c-email" name="email" placeholder="you@example.com" disabled={isLoading} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-message">Message *</label>
                    <textarea id="c-message" name="message" placeholder="How can we help you?" required disabled={isLoading}></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "100%", justifyContent: "center", opacity: isLoading ? 0.7 : 1 }}
                    disabled={isLoading}
                  >
                    {isLoading ? "Sending…" : "Send Message →"}
                  </button>
                </form>

              ) : (

                /* ── Dealership Form ── */
                <form ref={dealerFormRef} onSubmit={handleDealershipSubmit}>
                  <h3 style={{ marginBottom: 24 }}>Apply for Dealership</h3>
                  {dealershipFormFields.map((field) => (
                    <div className="form-group" key={field.name}>
                      <label htmlFor={`d-${field.name}`}>
                        {field.label}{field.required ? " *" : ""}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          id={`d-${field.name}`}
                          name={field.name}
                          placeholder={field.label}
                          required={field.required}
                          disabled={isLoading}
                        ></textarea>
                      ) : field.type === "select" ? (
                        <select id={`d-${field.name}`} name={field.name} required={field.required} disabled={isLoading}>
                          {field.options.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          id={`d-${field.name}`}
                          name={field.name}
                          placeholder={field.label}
                          required={field.required}
                          disabled={isLoading}
                        />
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "100%", justifyContent: "center", opacity: isLoading ? 0.7 : 1 }}
                    disabled={isLoading}
                  >
                    {isLoading ? "Submitting…" : "Submit Application →"}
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
