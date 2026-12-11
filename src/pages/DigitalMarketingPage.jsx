import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import ServiceIcon from '../components/ServiceIcon';
import { services } from '../data/services';
import '../styles/digital-marketing.css';

const featuredSlugs = [
  'google-ads',
  'social-media-ads',
  'seo-optimization',
  'performance-marketing',
];

const featuredServices = featuredSlugs.map((slug) =>
  services.find((service) => service.slug === slug)
);

export default function DigitalMarketingPage() {
  return (
    <>
      <Seo
        title="Digital Marketing"
        description="Explore Senela Digital's Google Ads, Meta Ads, SEO and performance marketing services, built around measurable business goals."
      />
      <PageHero
        image={banner('digital-marketing-agency')}
        title="Digital Marketing"
        crumb="Digital Marketing"
        subtitle="Reach the right people, improve your visibility, and grow with marketing campaigns built around your business goals."
      />

      <section className="section dm-services" aria-labelledby="dm-services-title">
        <div className="container">
          <SectionHeading
            id="dm-services-title"
            align="left"
            kicker="Digital marketing services"
            title="The right channels, working toward one goal."
            subtitle="Explore the services that help you reach customers, bring in relevant traffic, and measure campaign performance."
          />
          <div className="dm-services__grid">
            {featuredServices.map((service, index) => (
              <Reveal
                key={service.slug}
                className="dm-service"
                delay={index * 0.06}
              >
                <div className="dm-service__top">
                  <span className="dm-service__icon">
                    <ServiceIcon name={service.icon} size={26} />
                  </span>
                  <span className="dm-service__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2>{service.title}</h2>
                <p className="dm-service__short">{service.short}</p>
                <p className="dm-service__description">{service.description}</p>
                <h3>What we focus on</h3>
                <ul>
                  {service.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <Link
                  to={`/services/${service.slug}`}
                  className="dm-service__link"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
