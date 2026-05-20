import { useState } from "react";

export default function PreBookModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose} id="prebook-modal">
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <span style={{ fontSize: "3rem", display: "block", marginBottom: 16 }}>✅</span>
            <h2>Thank You!</h2>
            <p>We've received your interest. Our team will contact you within 24 hours.</p>
          </div>
        ) : (
          <>
            <h2>Pre-book Your Trevon</h2>
            <p>Register your interest and be among the first to ride the future. No payment required.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="pb-name">Full Name *</label>
                <input type="text" id="pb-name" placeholder="Enter your full name" required />
              </div>
              <div className="form-group">
                <label htmlFor="pb-phone">Phone Number *</label>
                <input type="tel" id="pb-phone" placeholder="+91 98765 43210" required />
              </div>
              <div className="form-group">
                <label htmlFor="pb-email">Email Address</label>
                <input type="email" id="pb-email" placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="pb-city">City / Village</label>
                <input type="text" id="pb-city" placeholder="Where are you from?" />
              </div>
              <div className="form-group">
                <label htmlFor="pb-model">Interested Model</label>
                <select id="pb-model">
                  <option>Not sure yet</option>
                  <option>Trevon Lite — ₹49,999</option>
                  <option>Trevon City Glide — ₹64,999</option>
                  <option>Trevon Terra Max — ₹84,999</option>
                  <option>Trevon Aero Pro — ₹1,09,999</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Submit Interest →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
