import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import Reveal from './Reveal';
import { siteConfig } from '../data/siteConfig';
import '../styles/contact.css';

function ContactGraphic() {
  return (
    <svg className="contact-art" viewBox="0 0 320 170" role="img" aria-label="Illustration of chat messages and an envelope">
      <defs>
        <linearGradient id="ct-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a77a" />
          <stop offset="1" stopColor="#7d6141" />
        </linearGradient>  
      </defs>
      <rect x="20" y="30" width="170" height="54" rx="16" fill="rgba(255,255,255,0.14)" />
      <rect x="36" y="46" width="110" height="8" rx="4" fill="rgba(255,255,255,0.8)" />
      <rect x="36" y="62" width="76" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
      <rect x="120" y="96" width="170" height="54" rx="16" fill="#fff" />
      <rect x="136" y="112" width="120" height="8" rx="4" fill="url(#ct-g)" />
      <rect x="136" y="128" width="84" height="8" rx="4" fill="#e6dfd4" />
      <g transform="translate(222 10)">
        <rect width="78" height="56" rx="10" fill="url(#ct-g)" stroke="rgba(255,255,255,0.6)" />
        <path d="M6 8 L39 32 L72 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
export default function Contact({ showHeading = true }) {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        {showHeading && (
          <SectionHeading
            id="contact-title"
            kicker="Contact"
            title="Let's Talk About Your Business"
            subtitle="Tell us where you want to grow. We'll reply with clear next steps and a free audit."
          />
        )}
        <div className="contact__grid">
          <Reveal x={-30} y={0} className="contact__info">
            <ContactGraphic />
            <h3 className="contact__info-title">Reach us directly</h3>
            <p className="contact__info-text">Prefer a quick conversation? Call, WhatsApp or email us.</p>
            <ul className="contact__list">
              <li>
                <span className="contact__icon"><Phone size={18} aria-hidden="true" /></span>
                <span>
                  <small>Phone</small>
                  <a href={siteConfig.phoneLink}>{siteConfig.phone}</a>
                </span>
              </li>
              <li>
                <span className="contact__icon"><Mail size={18} aria-hidden="true" /></span>
                <span>
                  <small>Email</small>
                  <a href={siteConfig.emailLink}>{siteConfig.email}</a>
                </span>
              </li>
              <li>
                <span className="contact__icon"><MapPin size={18} aria-hidden="true" /></span>
                <span>
                  <small>Location</small>
                  <span>{siteConfig.location}</span>
                </span>
              </li>
            </ul>
            <div className="contact__social">
              <small>Follow us</small>
              <SocialLinks className="social-links--light" />
            </div>
          </Reveal>
          <Reveal x={30} y={0} className="contact__form-wrap">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
