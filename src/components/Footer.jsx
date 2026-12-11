import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { siteConfig } from '../data/siteConfig';
import { getServiceBySlug } from '../data/services';
import '../styles/footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

const serviceSlugs = [
  'web-development',
  'software-development',
  'ecommerce-development',
  'crm-management',
  'digital-marketing-agency',
  'ai-video-generation',
  'whatsapp-api-integration',
  'ai-calling',
  'ai-chatbot',
];

const toLinks = (slugs) =>
  slugs.map(getServiceBySlug).filter(Boolean).map((s) => ({ label: s.title, to: `/services/${s.slug}` }));

function Column({ title, links }) {
  return (
    <nav className="footer__col" aria-label={title}>
      <h3 className="footer__heading">{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label={`${siteConfig.name} home`}>
            <img src={siteConfig.logo} alt={siteConfig.name} width="200" height="57" loading="lazy" />
          </Link>
          <p>{siteConfig.description}</p>
          <div className="footer__address">
            <MapPin size={16} aria-hidden="true" />
            <address>
              K&amp;T Business Tower, No. 3, 3A, 3rd Floor, Gowriammal First Street,
              Rajagopal Nagar, Porur, Chennai - 600116. Tamil Nadu.
            </address>
          </div>
          <ul className="footer__contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={siteConfig.phoneLink}>{siteConfig.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={siteConfig.emailLink}>{siteConfig.email}</a>
            </li>
          </ul>
          <SocialLinks className="social-links--footer" />
        </div>
        <Column title="Quick Links" links={quickLinks} />
        <Column title="Our Services" links={toLinks(serviceSlugs)} />
        <div className="footer__cta">
          <h3 className="footer__heading">Ready to grow?</h3>
          <p>Get a free digital audit of your website, ads and social presence — with clear next steps.</p>
          <Link to="/contact" className="footer__cta-btn">
            Get Free Audit <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="footer__cta-link">
            <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {siteConfig.year} {siteConfig.name}. All Rights Reserved.</p>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
