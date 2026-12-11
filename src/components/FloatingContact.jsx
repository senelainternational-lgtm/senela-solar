import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Phone } from 'lucide-react';
import SocialIcon from '../assets/icons/SocialIcons';
import { siteConfig } from '../data/siteConfig';
import '../styles/floating.css';

export default function FloatingContact() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-actions">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="floating-btn floating-btn--top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <a className="floating-btn floating-btn--call" href={siteConfig.phoneLink} aria-label={`Call ${siteConfig.phone}`}>
        <Phone size={20} />
      </a>
      <a
        className="floating-btn floating-btn--whatsapp"
        href={siteConfig.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <SocialIcon name="whatsapp" size={26} />
        <span className="floating-btn__pulse" aria-hidden="true" />
      </a>
    </div>
  );
}
