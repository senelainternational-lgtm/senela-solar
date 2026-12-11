import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../data/stats';
import SectionHeading from './SectionHeading';
import '../styles/stats.css';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="stat__value" aria-label={`${value}${suffix}`}>
      {display}
      <span className="stat__suffix">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section stats" aria-labelledby="stats-title">
      <div className="stats__bg" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          id="stats-title"
          kicker="Our numbers"
          title="Growth That Speaks for Itself"
          light
        />
        <div className="stats__grid">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
            >
              <Counter value={s.value} suffix={s.suffix} />
              <span className="stat__label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
