import { motion } from 'framer-motion';

export default function SectionHeading({ id, kicker, title, subtitle, align = 'center', light = false, as = 'h2' }) {
  const Tag = as;
  return (
    <motion.header
      className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {kicker && <span className="section-heading__kicker">{kicker}</span>}
      <Tag id={id} className="section-heading__title">{title}</Tag>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </motion.header>
  );
}
