import { motion, useReducedMotion } from 'framer-motion';
import { MousePointerClick, Search, TrendingUp, Globe } from 'lucide-react';
import SocialIcon from '../assets/icons/SocialIcons';

const float = (delay = 0, distance = 10) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 5, delay, repeat: Infinity, ease: 'easeInOut' },
});

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const f = (d, dist) => (reduce ? {} : float(d, dist));

  return (
    <div className="hero-visual" aria-hidden="true">
      {/* Laptop */}
      <motion.div
        className="laptop"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="laptop__screen">
          <img
            className="laptop__screen-image"
            src="https://www.graphicsmerlin.com/wp-content/uploads/2023/05/map-lying-wooden-table.jpg"
            alt=""
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="laptop__base" />
      </motion.div>

      {/* Floating stat cards */}
      <motion.div
        className="float-card float-card--growth"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <motion.div className="float-card__inner" {...f(0, 10)}>
          <span className="float-card__icon"><TrendingUp size={18} /></span>
          <div>
            <strong>+150%</strong>
            <small>Campaign Growth</small>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="float-card float-card--reach"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        <motion.div className="float-card__inner" {...f(1.2, 12)}>
          <span className="float-card__icon float-card__icon--alt"><Globe size={18} /></span>
          <div>
            <strong>+85%</strong>
            <small>Organic Reach</small>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="float-card float-card--always"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div className="float-card__inner" {...f(2.2, 8)}>
          <span className="float-card__live" />
          <div>
            <strong>24/7</strong>
            <small>Digital Presence</small>
          </div>
        </motion.div>
      </motion.div>

      {/* Google Ads search card */}
      <motion.div
        className="search-chip"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.6 }}
      >
        <motion.div className="search-chip__inner" {...f(0.6, 7)}>
          <Search size={14} />
          <span>best digital agency near me</span>
          <b>Ad</b>
          <MousePointerClick size={14} className="search-chip__cursor" />
        </motion.div>
      </motion.div>

      {/* Social bubbles */}
      <motion.div className="social-orbit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
        <motion.span className="social-bubble social-bubble--ig" {...f(0.4, 9)}>
          <SocialIcon name="instagram" size={18} />
        </motion.span>
        <motion.span className="social-bubble social-bubble--fb" {...f(1.6, 11)}>
          <SocialIcon name="facebook" size={18} />
        </motion.span>
        <motion.span className="social-bubble social-bubble--in" {...f(2.6, 8)}>
          <SocialIcon name="linkedin" size={16} />
        </motion.span>
      </motion.div>
    </div>
  );
}
