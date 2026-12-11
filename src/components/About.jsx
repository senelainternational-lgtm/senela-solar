import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import AboutIllustration from './AboutIllustration';
import '../styles/about.css';

const highlights = [
  'Result-Oriented Strategies',
  'Creative Digital Solutions',
  'Data-Driven Marketing',
  'Long-Term Growth',
];

export default function About({ showButtons = true, headingLevel = 'h2' }) {
  const Heading = headingLevel;
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal x={-40} y={0} className="about__media">
          <AboutIllustration />
        </Reveal>

        <Reveal x={40} y={0} className="about__content">
          <span className="section-heading__kicker">About Senela Digital</span>
          <Heading id="about-title" className="about__title">Who We Are</Heading>
          <p className="about__text">
            Senela Digital is creative digital marketing and technology agency helping businesses establish,
            strengthen and grow their online presence. We combine strategy, technology, creativity and data-driven
            marketing to create digital solutions that deliver meaningful business outcomes.
          </p>
          <ul className="about__highlights">
            {highlights.map((h) => (
              <li key={h}>
                <span className="about__check"><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
                {h}
              </li>
            ))}
          </ul>
          {showButtons && (
            <div className="about__actions">
              <Link to="/about" className="btn btn--primary btn--sm">
                Learn More About Us <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--outline btn--sm">
                Let&apos;s Talk
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
