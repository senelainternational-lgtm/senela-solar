
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ServiceCard from './ServiceCard';
import Reveal from './Reveal';
import {
  getServiceBySlug,
  homeServiceSlugs,
  homeTitleOverrides,
} from '../data/services';
import '../styles/services.css';

export default function Services() {
  const items = homeServiceSlugs
    .map(getServiceBySlug)
    .filter(Boolean);

  return (
    <section
      className="section services"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container">

        <SectionHeading
          id="services-heading"
          kicker="What we do"
          title="Our Unique Marketing Ideas"
          subtitle="Smart strategies. Creative execution. Measurable growth."
        />

        <div className="services__grid">
          {items.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              title={homeTitleOverrides[service.slug]}
              index={index}
            />
          ))}
        </div>

        <Reveal className="section-cta">
          <Link
            to="/services"
            className="btn btn--primary"
          >
            View All Services
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>

      </div>
    </section>
  );
}
