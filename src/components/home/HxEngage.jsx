import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../ContactForm';
import SocialLinks from '../SocialLinks';
import { testimonials } from '../../data/testimonials';
import { faqs } from '../../data/faq';
import { siteConfig } from '../../data/siteConfig';
import { EASE, HxHeading, ArrowDR } from './shared';

/* ---------------- Testimonials ---------------- */
export function HxTestimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || n < 2) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, n]);

  const t = testimonials[i];
  return (
    <section className="hx-section hx-testi hx-light" aria-labelledby="hx-testi-title">
      <div className="hx-container hx-testi__wrap">
        <div className="hx-testi__side">
          <HxHeading id="hx-testi-title" title="Reviews" kicker="What our clients say" light />
          <p className="hx-testi__count" aria-hidden="true">
            <b>{String(i + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}
          </p>
        </div>

        <div
          className="hx-testi__card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <svg className="hx-testi__quote" viewBox="0 0 40 32" aria-hidden="true">
            <path d="M0 32V18L8 0h8l-5 16h5v16H0Zm22 0V18l8-18h8l-5 16h5v16H22Z" />
          </svg>
          <div className="hx-testi__stage" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <span className="hx-testi__avatar">{t.initials}</span>
                  <span>
                    <b>{t.name}</b>
                    <small>{t.company}</small>
                  </span>
                  <span className="hx-testi__stars" aria-label={`${t.rating} out of 5 stars`}>
                    {'★'.repeat(t.rating)}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="hx-testi__nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next review">
              <ChevronRight size={20} />
            </button>
            <Link to="/testimonials" className="hx-link">
              All reviews <ArrowDR size={16} />
            </Link>
          </div>
          <span key={`${i}-${paused}`} className={`hx-testi__progress ${paused ? 'is-paused' : ''}`} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function HxFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="hx-section hx-faq" aria-labelledby="hx-faq-title">
      <div className="hx-container hx-faq__wrap">
        <div className="hx-faq__side">
          <HxHeading id="hx-faq-title" title="FAQ" kicker="Have questions? Ask us anything" />
          <p className="hx-faq__note">
            Can&apos;t find what you&apos;re looking for? Our team replies within one working day.
          </p>
          <a href={siteConfig.whatsappLink} target="_blank" rel="noreferrer" className="hx-btn">
            Chat on WhatsApp
            <span className="hx-btn__circle"><ArrowDR size={14} /></span>
          </a>
        </div>
        <div className="hx-faq__list">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <div key={f.q} className={`hx-faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`hx-faq-b${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={`hx-faq-p${idx}`}
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                  >
                    <span className="hx-faq-item__num">({String(idx + 1).padStart(2, '0')})</span>
                    <span className="hx-faq-item__q">{f.q}</span>
                    <span className="hx-faq-item__icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`hx-faq-p${idx}`}
                      role="region"
                      aria-labelledby={`hx-faq-b${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="hx-faq-item__panel"
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function HxContact() {
  return (
    <section className="hx-section hx-contact" id="contact" aria-labelledby="hx-contact-title">
      <div className="hx-container">
        <motion.p
          className="hx-contact__big"
          aria-hidden="true"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE }}
        >
          Let&apos;s <em>grow</em> together
        </motion.p>
        <div className="hx-contact__grid">
          <div className="hx-contact__info">
            <p className="hx-kicker">· Contact</p>
            <h2 id="hx-contact-title" className="hx-h2">Tell us where you want to grow</h2>
            <p className="hx-contact__text">
              Share your goals and we&apos;ll reply with clear next steps and a free digital audit.
            </p>
            <ul className="hx-contact__list">
              <li>
                <Phone size={18} aria-hidden="true" />
                <span><small>Phone</small><a href={siteConfig.phoneLink}>{siteConfig.phoneDisplay}</a></span>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <span><small>Email</small><a href={siteConfig.emailLink}>{siteConfig.email}</a></span>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span><small>Location</small>{siteConfig.location}</span>
              </li>
            </ul>
            <SocialLinks className="social-links--light hx-contact__social" />
          </div>
          <motion.div
            className="hx-contact__form"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
