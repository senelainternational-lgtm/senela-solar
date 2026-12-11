import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import PortfolioCard from './PortfolioCard';
import Reveal from './Reveal';
import { portfolioCategories, portfolioItems } from '../data/portfolio';
import '../styles/portfolio.css';

// `limit` shows only N items per tab (home page). `showHeading` / `showAllButton` for page reuse.
export default function Portfolio({
  initialCategory = 'all',
  limit,
  showHeading = true,
  showAllButton = true,
  onCategoryChange,
}) {
  const [active, setActive] = useState(initialCategory);

  const filtered = useMemo(() => {
    const list = active === 'all' ? portfolioItems : portfolioItems.filter((p) => p.category === active);
    return limit ? list.slice(0, limit) : list;
  }, [active, limit]);

  const select = (id) => {
    setActive(id);
    onCategoryChange?.(id);
  };

  return (
    <section className="section portfolio" id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        {showHeading && (
          <SectionHeading
            id="portfolio-title"
            kicker="Portfolio"
            title="Our Work"
            subtitle="Creative ideas transformed into digital experiences."
          />
        )}

        <div className="portfolio__tabs" role="tablist" aria-label="Filter portfolio by category">
          <LayoutGroup id="portfolio-tabs">
            {portfolioCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active === c.id}
                className={`portfolio__tab ${active === c.id ? 'is-active' : ''}`}
                onClick={() => select(c.id)}
              >
                {active === c.id && (
                  <motion.span layoutId="tab-pill" className="portfolio__tab-pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="portfolio__tab-label">{c.label}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>

        <motion.div layout className="portfolio__grid" role="tabpanel" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="portfolio__empty">New projects in this category are coming soon. <Link to="/contact">Start yours with us.</Link></p>
        )}

        {showAllButton && (
          <Reveal className="section-cta">
            <Link to="/portfolio" className="btn btn--primary">
              View All Portfolio <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
