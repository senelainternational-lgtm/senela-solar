import { Star } from 'lucide-react';
import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import Testimonials from '../components/Testimonials';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';
import { testimonials } from '../data/testimonials';
import '../styles/testimonials.css';

export default function TestimonialsPage() {
  return (
    <>
      <Seo title="Testimonials" description="What clients say about working with Senela Digital." />
      <PageHero image={banner('testimonials')} title="What Our Clients Say" crumb="Testimonials" subtitle="Real feedback from businesses we have helped grow." />
      <Testimonials showHeading={false} />
      <section className="section section--tint" aria-label="All testimonials">
        <div className="container twall">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08} className="twall__card">
              <div className="tcard__stars" aria-label={`Rated ${t.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, n) => (
                  <Star key={n} size={16} className={n < t.rating ? 'is-filled' : ''} aria-hidden="true" />
                ))}
              </div>
              <p className="twall__text">&ldquo;{t.text}&rdquo;</p>
              <p className="twall__author">
                <span className="tcard__avatar tcard__avatar--sm" aria-hidden="true">{t.initials}</span>
                <span><strong>{t.name}</strong><small>{t.company}</small></span>
              </p>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
