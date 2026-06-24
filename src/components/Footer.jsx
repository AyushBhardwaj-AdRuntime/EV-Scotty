import { Link } from "react-router-dom";
import { brand, navLinks, contact } from "../data";
import { icons } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={brand.logo} alt={brand.name} style={{ height: 36, mixBlendMode: "lighten" }} />
            <p>{brand.description}</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/contact">Apply Dealership</Link>
            <a href="#">Careers</a>
            <a href="#">Press & Media</a>
            <a href="#">Privacy Policy</a>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
              {contact.address}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <div className="footer-socials">
            <a href={contact.socialLinks.instagram} aria-label="Instagram">{icons.instagram}</a>
            <a href={contact.socialLinks.facebook} aria-label="Facebook">{icons.facebook}</a>
            <a href={contact.socialLinks.twitter} aria-label="Twitter">{icons.twitter}</a>
            <a href={contact.socialLinks.youtube} aria-label="YouTube">{icons.youtube}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
