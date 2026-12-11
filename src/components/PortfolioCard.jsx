import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import PortfolioThumb from './PortfolioThumb';
import { portfolioCategories } from '../data/portfolio';

const categoryLabel = (id) => portfolioCategories.find((c) => c.id === id)?.label || id;

export default function PortfolioCard({ item }) {
  return (
    <motion.article
      layout
      className="portfolio-card"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
    >
      <div className="portfolio-card__media">
        <PortfolioThumb item={item} />
      </div>
      <div className="portfolio-card__body">
        <span className="portfolio-card__cat">{categoryLabel(item.category)}</span>
        <h3 className="portfolio-card__title">{item.title}</h3>
        <p className="portfolio-card__text">{item.description}</p>
        <a
          href={item.link}
          className="portfolio-card__link"
          aria-label={`View project: ${item.title}`}
          onClick={(e) => item.link === '#' && e.preventDefault()}
        >
          View Project <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
