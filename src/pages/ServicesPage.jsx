import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import ServiceIcon from '../components/ServiceIcon';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';
import { serviceCategories, getServicesByCategory } from '../data/services';
import '../styles/services.css';

function ServiceDetailCard({ service, index }) {
  return (
    <motion.article
      className="sd-card"
      id={service.slug}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
    >
      <div className="sd-card__image-wrapper">
        <img
          src={service.image}
          alt={service.title}
          className="sd-card__image"
          loading="lazy"
        />
      </div>
      <div className="sd-card__content">
        <span className="service-card__icon sd-card__icon">
          <ServiceIcon name={service.icon} size={26} />
        </span>
        <h3 className="sd-card__title">{service.title}</h3>
        <p className="sd-card__text">{service.description}</p>
        <ul className="sd-card__benefits" aria-label={`${service.title} key benefits`}>
          {service.benefits.map((b) => (
            <li key={b}><CheckCircle2 size={17} aria-hidden="true" /> {b}</li>
          ))}
        </ul>
        <div className="sd-card__actions">
          <Link to={`/services/${service.slug}`} className="btn btn--outline btn--sm">
            Learn More <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn btn--text btn--sm">
            <MessageCircle size={16} aria-hidden="true" /> Enquire now
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Seo title="Services" description="Google Ads, SEO, social media ads, web development, e-commerce, WordPress and graphic design services from Senela Digital." />
      <PageHero
        image={banner('services')}
        title="Digital Solutions Designed for Growth"
        crumb="Services"
        subtitle="Marketing that brings customers in, and technology that turns them into business."
      />
      {serviceCategories.map((cat) => (
        <section key={cat.id} id={cat.id} className={`section services-cat ${cat.id === 'web-services' ? 'section--tint' : ''}`} aria-labelledby={`${cat.id}-title`}>
          <div className="container">
            <SectionHeading
              id={`${cat.id}-title`}
              align="left"
              kicker={cat.id === 'digital-marketing' ? 'Get found and get chosen' : 'Build a strong digital foundation'}
              title={cat.label}
            />
            <div className="sd-grid">
              {getServicesByCategory(cat.id).map((s, i) => (
                <ServiceDetailCard key={s.slug} service={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTA />
    </>
  );
}
