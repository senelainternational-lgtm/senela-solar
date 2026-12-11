import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CountUp, EASE, WordReveal, ArrowDR, ArrowUR } from './shared';

const WORD = 'SENELA'.split('');
const FOCUS = ['Google Ads', 'SEO & Content', 'Web Development', 'Social Media'];
const BARS = [38, 54, 46, 70, 62, 88, 100];

export default function HxHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);

  return (
    <section ref={ref} className="hx-hero" aria-labelledby="hx-hero-title">
      <motion.div className="hx-hero__bg" style={{ y: bgY }} aria-hidden="true">
        <div className="hx-hero__img" />
        <div className="hx-hero__grid" />
        <div className="hx-hero__glow" />
        <svg className="hx-hero__ring" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="190" />
          <circle cx="200" cy="200" r="140" />
          <circle cx="200" cy="200" r="90" />
        </svg>
      </motion.div>

      <div className="hx-container hx-hero__content">
        <div className="hx-hero__top">
          <div>
            <motion.p
              className="hx-hero__since"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Senela Digital — Chennai, India
            </motion.p>
            <motion.div className="hx-hero__big" style={{ y: wordY }} aria-hidden="true">
              {WORD.map((l, i) => (
                <span className="hx-hero__mask" key={i}>
                  <motion.span
                    className="hx-hero__letter"
                    initial={{ y: '120%', rotate: 8 }}
                    animate={{ y: '0%', rotate: 0 }}
                    transition={{ duration: 1.1, delay: 0.15 + i * 0.07, ease: EASE }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
              <motion.sup
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                DIGITAL
              </motion.sup>
            </motion.div>
          </div>

          <ul className="hx-hero__list">
            {FOCUS.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 + i * 0.1, ease: EASE }}
              >
                <span>({String(i + 1).padStart(2, '0')})</span> {f}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="hx-hero__bottom">
          <div className="hx-hero__copy">
            <WordReveal
              as="h1"
              id="hx-hero-title"
              className="hx-hero__lead"
              text="Empowering businesses with creative, data-driven digital growth."
              delay={0.7}
              inView={false}
            />
            <motion.div
              className="hx-hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3, ease: EASE }}
            >
              <Link to="/contact" className="hx-btn">
                Get Free Digital Audit
                <span className="hx-btn__circle"><ArrowUR size={14} /></span>
              </Link>
              <Link to="/services" className="hx-link">
                Services We Provide <ArrowDR size={16} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="hx-stat"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1, ease: EASE }}
          >
            <div className="hx-stat__chart" aria-hidden="true">
              {BARS.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8, delay: 1.3 + i * 0.08, ease: EASE }}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div>
              <b className="hx-stat__num">
                <CountUp to={100} suffix="+" />
              </b>
              <p>Businesses growing with Senela Digital</p>
            </div>
          </motion.div>
        </div>
      </div>

      <a href="#hx-about" className="hx-hero__scroll" aria-label="Scroll to about section">
        <span />
      </a>
    </section>
  );
}
