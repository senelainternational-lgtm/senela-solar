import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ServiceIcon from './ServiceIcon';
import { processSteps } from '../data/process';
import '../styles/process.css';

export default function Process() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          id="process-title"
          kicker="How we work"
          title="Our Process"
          subtitle="A simple, transparent process designed to turn ideas into measurable digital growth."
        />

        <ol className="process__track">
          {/* animated connector line (horizontal on desktop, vertical on mobile) */}
          <motion.span
            className="process__line"
            aria-hidden="true"
            initial={{ scaleX: 0, scaleY: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.step}
              className="process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.25 + i * 0.3, duration: 0.55 }}
            >
              <div className="process-step__marker">
                <span className="process-step__icon">
                  <ServiceIcon name={step.icon} size={24} />
                </span>
                <span className="process-step__num">Step {step.step}</span>
              </div>
              <div className="process-step__body">
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
