import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import '../styles/cta.css';

export default function CTA() {
  const reduce = useReducedMotion();
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container">
        <motion.div
          className="cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cta__bg" aria-hidden="true">
            <motion.span
              className="cta__ring cta__ring--one"
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="cta__ring cta__ring--two"
              animate={reduce ? {} : { rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="cta__orb"
              animate={reduce ? {} : { x: [0, 40, 0], y: [0, -30, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="cta__content">
            <p className="cta__sub">Start Your Digital Growth Journey</p>
            <h2 id="cta-title" className="cta__title">Let&apos;s Work Together</h2>
            <p className="cta__text">
              Whether you need a new website, stronger search visibility, better advertising performance or a
              complete digital marketing strategy, we&apos;re ready to help your business grow.
            </p>
            <div className="cta__actions">
              <Link to="/contact" className="btn btn--white btn--lg">
                Get Free Digital Audit <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={siteConfig.phoneLink} className="btn btn--glass btn--lg">
                <Phone size={18} aria-hidden="true" /> Call {siteConfig.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
