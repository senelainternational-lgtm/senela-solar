import { useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import ServiceIcon from '../components/ServiceIcon';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';
import NotFound from './NotFound';
import FlipCrmPage from './FlipCrmPage';
import DigitalMarketingPage from './DigitalMarketingPage';
import { getServiceBySlug, serviceCategories } from '../data/services';
import '../styles/services.css';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <NotFound />;
  if (service.slug === 'crm-management') return <FlipCrmPage />;
  if (service.slug === 'digital-marketing-agency') return <DigitalMarketingPage />;

  const category = serviceCategories.find((c) => c.id === service.category);

  return (
    <>
      <Seo title={service.title} description={service.short} />
      <PageHero image={banner(service.slug)} title={service.title} crumb={service.title} subtitle={service.short} />

      <section className="section" aria-labelledby="service-overview">
        <div className="container sdetail">
          <Reveal className="sdetail__main">
            <span className="service-card__icon sdetail__icon"><ServiceIcon name={service.icon} size={30} /></span>
            <h2 id="service-overview" className="sdetail__title">How we help with {service.title}</h2>
            <p className="sdetail__text">{service.description}</p>
            <h3 className="sdetail__sub">
              {[
                'web-development',
                'software-development',
                'ecommerce-development',
                'ai-video-generation',
              ].includes(service.slug)
                ? 'Key Features'
                : "What's included"}
            </h3>
            <ul className="sd-card__benefits sdetail__benefits">
              {service.benefits.map((b) => (
                <li key={b}><CheckCircle2 size={18} aria-hidden="true" /> {b}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section service-spotlight" aria-labelledby="service-spotlight-title">
        <div className="container service-spotlight__layout">
          <Reveal className="service-spotlight__image">
            <img src={service.image} alt={`${service.title} service visual`} loading="lazy" />
          </Reveal>
          <Reveal className="service-spotlight__copy" delay={0.1}>
            <span className="service-spotlight__eyebrow">{category?.label}</span>
            <h2 id="service-spotlight-title">{service.benefits[0]}</h2>
            <p>{service.short}</p>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
