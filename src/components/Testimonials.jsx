import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { testimonials } from '../data/testimonials';
import '../styles/testimonials.css';

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

export default function Testimonials({ showHeading = true }) {
  const [[index, dir], setState] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + count) % count, step]),
    [count]
  );

  useEffect(() => {
    if (paused || count < 2) return undefined;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, go, count]);

  const t = testimonials[index];

  return (
    <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        {showHeading && (
          <SectionHeading
            id="testimonials-title"
            kicker="Testimonials"
            title="What Our Clients Say"
            subtitle="Businesses that trusted us with their digital growth."
          />
        )}

        <div
          className="tslider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <Quote className="tslider__quote" size={80} aria-hidden="true" />
          <div className="tslider__viewport" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={t.id}
                className="tcard"
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
              >
                <div className="tcard__stars" aria-label={`Rated ${t.rating} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={20} className={i < t.rating ? 'is-filled' : ''} aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="tcard__text">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="tcard__author">
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.name} className="tcard__avatar" />
                  ) : (
                    <span className="tcard__avatar" aria-hidden="true">{t.initials}</span>
                  )}
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.company}</small>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="tslider__controls">
            <button type="button" className="tslider__btn" onClick={() => go(-1)} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <div className="tslider__dots">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tslider__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
            <button type="button" className="tslider__btn" onClick={() => go(1)} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
