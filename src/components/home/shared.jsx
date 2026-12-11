import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE = [0.22, 0.8, 0.24, 1];

/* Section heading: short accent bar, big title ending in an accent dot, spaced kicker. */
export function HxHeading({ id, title, kicker, align = 'left', as = 'h2', light = false }) {
  const Tag = as;
  return (
    <motion.header
      className={`hx-head hx-head--${align} ${light ? 'hx-head--light' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <motion.span
        className="hx-head__bar"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
      />
      <Tag id={id} className="hx-head__title">
        {title}
        <span className="hx-dot">.</span>
      </Tag>
      {kicker && <p className="hx-head__kicker">{kicker}</p>}
    </motion.header>
  );
}

/* Number that counts up from 0 the first time it scrolls into view. */
export function CountUp({ to, suffix = '', duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* Splits text into words that slide up from a mask, one after another. */
export function WordReveal({ text, className = '', delay = 0, as = 'p', id, inView = true }) {
  const Tag = motion[as] || motion.p;
  const words = text.split(' ');
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hidden', animate: 'show' };
  return (
    <Tag
      id={id}
      className={`hx-words ${className}`}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      {...trigger}
    >
      {words.map((w, i) => (
        <span className="hx-words__mask" key={`${w}-${i}`} aria-hidden="true">
          <motion.span
            className="hx-words__word"
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/* Small arrow icons used across the home page. */
export function ArrowDR({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M6 6l12 12M18 8v10H8" />
    </svg>
  );
}

export function ArrowUR({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
