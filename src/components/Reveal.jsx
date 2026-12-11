import { motion } from 'framer-motion';

// Wrap any content to fade/slide it in when it enters the viewport.
export default function Reveal({ children, delay = 0, y = 28, x = 0, className = '', as = 'div', amount = 0.25 }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
