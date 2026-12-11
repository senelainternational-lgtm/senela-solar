import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ServiceIcon from './ServiceIcon';
import { reasons } from '../data/whyChooseUs';
import '../styles/whychoose.css';

export default function WhyChooseUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container why__layout">
        <div className="why__intro">
          <SectionHeading
            id="why-title"
            align="left"
            kicker="Why us"
            title="Why Choose Senela Digital?"
            subtitle="We treat your growth like our own. Here is what working with us looks like."
          />
        </div>
        <div className="why__grid">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              className="why-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
            >
              <span className="why-card__icon">
                <ServiceIcon name={r.icon} size={22} />
              </span>
              <div>
                <h3 className="why-card__title">{r.title}</h3>
                <p className="why-card__text">{r.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
