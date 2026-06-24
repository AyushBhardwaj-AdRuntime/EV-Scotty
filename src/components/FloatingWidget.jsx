import { useState } from "react";
import { contact } from "../data";

export default function FloatingWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fab-widget" id="fab-widget">
      <div className={`fab-actions${open ? " open" : ""}`}>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="fab-action whatsapp"
          aria-label="WhatsApp"
          title="Chat on WhatsApp"
        >
          💬
        </a>
        <a
          href={`tel:${contact.phone}`}
          className="fab-action phone"
          aria-label="Call us"
          title="Call us"
        >
          📞
        </a>
        <a
          href={`mailto:${contact.email}`}
          className="fab-action email"
          aria-label="Email us"
          title="Email us"
        >
          ✉️
        </a>
      </div>

      <button
        className={`fab-toggle${open ? " open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Contact options"
      >
        {open ? "✕" : "💬"}
      </button>
    </div>
  );
}
