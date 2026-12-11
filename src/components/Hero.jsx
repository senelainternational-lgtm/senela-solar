import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import '../styles/hero.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
          <motion.p className="hero__badge" variants={item}>
            <span className="hero__badge-dot" /> Digital marketing &amp; web agency in India
          </motion.p>
          <motion.h1 id="hero-title" className="hero__title" variants={item}>
            Grow Your Business in the <span className="text-gradient">Digital World</span>
          </motion.h1>
          <motion.p className="hero__text" variants={item}>
            From high-performing websites and powerful advertising campaigns to SEO, social media and creative
            content, Senela Digital helps businesses build a stronger digital presence and achieve measurable growth.
          </motion.p>
          <motion.div className="hero__actions" variants={item}>
            <Link to="/contact" className="btn btn--primary btn--sm">
              Get Free Digital Audit <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--ghost btn--sm">
              <MessageCircle size={18} aria-hidden="true" /> Let&apos;s Talk
            </Link>
          </motion.div>
          <motion.ul className="hero__trust" variants={item}>
            <li><CheckCircle2 size={16} aria-hidden="true" /> Free strategy call</li>
            <li><CheckCircle2 size={16} aria-hidden="true" /> Transparent reporting</li>
            <li><CheckCircle2 size={16} aria-hidden="true" /> No long lock-ins</li>
          </motion.ul>
        </motion.div>

      </div>
    </section>
  );
}
