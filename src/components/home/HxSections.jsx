import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import ServiceIcon from '../ServiceIcon';
import { getServiceBySlug, homeServiceSlugs, homeTitleOverrides } from '../../data/services';
import { stats } from '../../data/stats';
import { processSteps } from '../../data/process';
import { reasons } from '../../data/whyChooseUs';
import RotatingText from '../reactbits/RotatingText';
import ScrollReveal from '../reactbits/ScrollReveal';
import TiltedCard, { TiltedCardLayer } from '../reactbits/TiltedCard';
import aboutTeam from '../../assets/images/about-team.webp';
import { CountUp, EASE, HxHeading, WordReveal, ArrowDR, ArrowUR } from './shared';

/* ---------------- Marquee ---------------- */
const TICKER = ['Google Ads', 'SEO', 'Web Development', 'Social Media', 'E-Commerce', 'AI Chatbots', 'Branding', 'YouTube Ads'];

export function HxMarquee() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="hx-marquee" aria-hidden="true">
      <div className="hx-marquee__track">
        {row.map((t, i) => (
          <span key={i} className={i % 2 ? 'is-outline' : ''}>
            {t}
            <svg viewBox="0 0 24 24" className="hx-marquee__star">
              <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */
const HIGHLIGHTS = ['Result-oriented strategies', 'Creative digital solutions', 'Data-driven marketing', 'Long-term growth'];
const ROTATING = ['growth', 'leads', 'brands', 'results'];

export function HxAbout() {
  const bigRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: bigRef, offset: ['start 90%', 'end 40%'] });
  // negative top/bottom insets keep descenders (the g) inside the clip, so no outline arc is left behind
  const fill = useTransform(scrollYProgress, [0, 1], ['inset(-25% 100% -35% 0)', 'inset(-25% 0% -35% 0)']);
  const years = stats.find((s) => /year/i.test(s.label)) || { value: 5, suffix: '+' };
  const clients = stats.find((s) => /client/i.test(s.label)) || { value: 100, suffix: '+' };

  return (
    <section className="hx-section hx-about hx-light" id="hx-about" aria-labelledby="hx-about-title">
      <div className="hx-container">
        {/* Outline is drawn by ::before from data-text, so the words exist only once in the DOM */}
        <div ref={bigRef} className="hx-outline" aria-hidden="true" data-text="senela digital">
          <motion.span className="hx-outline__fill" style={{ clipPath: fill }}>
            senela digital
          </motion.span>
        </div>

        <div className="hx-about__grid">
          {/* React Bits TiltedCard: 3D tilt + glare, with floating depth layers */}
          <motion.div
            className="hx-about__media"
            initial={{ opacity: 0, y: 60, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <span className="hx-about__frame" aria-hidden="true" />
            <TiltedCard
              imageSrc={aboutTeam}
              altText="The Senela Digital team reviewing a project together"
              containerWidth="100%"
              containerHeight="var(--hx-card-h)"
              imageWidth="100%"
              imageHeight="var(--hx-card-h)"
              rotateAmplitude={9}
              scaleOnHover={1.03}
              radius={24}
              glare={0.35}
              glareColor="#e3cba4"
              shadow={0.45}
              showTooltip={false}
              gyroscope={false}
              flipOnClick={false}
              intro={false}
            >
              <TiltedCardLayer depth={46} className="hx-about__chip hx-about__chip--years">
                <b>
                  <CountUp to={years.value} suffix={years.suffix} />
                </b>
                <span>Years of digital craft</span>
              </TiltedCardLayer>
              <TiltedCardLayer depth={60} className="hx-about__chip hx-about__chip--clients">
                <span className="hx-about__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>
                  <b>
                    <CountUp to={clients.value} suffix={clients.suffix} />
                  </b>{' '}
                  happy clients
                </span>
              </TiltedCardLayer>
            </TiltedCard>
          </motion.div>

          <div className="hx-about__content">
            <motion.p
              className="hx-kicker"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              · About Senela Digital
            </motion.p>
            <motion.h2
              id="hx-about-title"
              className="hx-h2 hx-about__title"
              aria-label="A creative digital and technology agency built for growth, leads, brands and results"
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              A creative digital &amp; technology agency built for{' '}
              {/* React Bits RotatingText */}
              <RotatingText
                aria-hidden="true"
                srText={false}
                texts={ROTATING}
                mainClassName="hx-rotate"
                splitLevelClassName="hx-rotate__split"
                staggerFrom="last"
                staggerDuration={0.025}
                rotationInterval={2400}
                highlight
                highlightColor="#a5835a"
              />
            </motion.h2>

            {/* React Bits ScrollReveal: words sharpen and brighten as you scroll */}
            <ScrollReveal
              as="p"
              containerClassName="hx-about__reveal"
              textClassName="hx-about__strong"
              baseOpacity={0.12}
              baseRotation={0}
              blurStrength={6}
              rotationEnd="center center"
              wordAnimationEnd="center center"
            >
              We help businesses establish, strengthen and grow their online presence — combining strategy, technology,
              creativity and data-driven marketing.
            </ScrollReveal>

            <motion.p
              className="hx-about__text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              From high-performing websites and powerful ad campaigns to SEO, social media and AI-powered tools, every
              project runs through one accountable team, so your brand speaks with one clear voice and every rupee is
              measured against real business outcomes.
            </motion.p>
            <motion.ul
              className="hx-about__list"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            >
              {HIGHLIGHTS.map((h) => (
                <motion.li
                  key={h}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                >
                  <motion.span
                    className="hx-check"
                    aria-hidden="true"
                    variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 400, damping: 15 } } }}
                  >
                    ✓
                  </motion.span>
                  {h}
                </motion.li>
              ))}
            </motion.ul>
            <Link to="/about" className="hx-link hx-link--dark">
              More about Senela <ArrowDR size={16} />
            </Link>
          </div>
        </div>

        <ul className="hx-stats">
          {stats.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
            >
              <b>
                <CountUp to={s.value} suffix={s.suffix} />
              </b>
              <span>{s.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function HxServices() {
  const items = homeServiceSlugs.map(getServiceBySlug).filter(Boolean);
  return (
    <section className="hx-section hx-services" aria-labelledby="hx-services-title">
      <div className="hx-container">
        <div className="hx-split-head">
          <HxHeading id="hx-services-title" title="Services" kicker="Excellence delivered" />
          <motion.div
            className="hx-split-head__aside"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            <p>Smart strategies, creative execution and measurable growth — everything your brand needs online, under one roof.</p>
            <Link to="/services" className="hx-link">
              Explore all services <ArrowDR size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="hx-services__grid">
          {items.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
            >
              <Link to={`/services/${s.slug}`} className="hx-service">
                <span className="hx-service__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="hx-service__icon">
                  <ServiceIcon name={s.icon} size={26} />
                </span>
                <h3 className="hx-service__title">{homeTitleOverrides[s.slug] || s.title}</h3>
                <p className="hx-service__text">{s.short}</p>
                <span className="hx-service__arrow">
                  <ArrowUR size={18} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function HxProcess() {
  return (
    <section className="hx-section hx-process hx-light" aria-labelledby="hx-process-title">
      <div className="hx-container">
        <div className="hx-split-head">
          <HxHeading id="hx-process-title" title="Process" kicker="How every project moves" light />
          <WordReveal
            className="hx-process__intro"
            text="A simple, transparent process that turns ideas into measurable digital growth."
          />
        </div>
        <ol className="hx-process__track">
          {processSteps.map((p, i) => (
            <motion.li
              key={p.step}
              className="hx-step"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
            >
              <div className="hx-step__top">
                <span className="hx-step__num">{p.step}</span>
                <span className="hx-step__label">{p.step} step</span>
              </div>
              <h3 className="hx-step__title">{p.title}</h3>
              <p className="hx-step__text">{p.text}</p>
              <span className="hx-step__icon" aria-hidden="true">
                <ServiceIcon name={p.icon} size={22} />
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Why choose us ---------------- */
export function HxWhy() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <section className="hx-section hx-why" aria-labelledby="hx-why-title">
      <div className="hx-container">
        <HxHeading id="hx-why-title" title="Why Senela" kicker="We treat your growth like our own" align="center" />
        <div className="hx-why__grid">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              className="hx-why-card"
              onMouseMove={onMove}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
            >
              <span className="hx-why-card__icon">
                <ServiceIcon name={r.icon} size={24} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <span className="hx-why-card__idx" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
