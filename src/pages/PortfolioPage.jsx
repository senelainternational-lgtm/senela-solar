import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { banner } from '../data/banners';
import PageHero from '../components/PageHero';
import Portfolio from '../components/Portfolio';
import CTA from '../components/CTA';
import { portfolioCategories } from '../data/portfolio';

export default function PortfolioPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('category');
  const initial = portfolioCategories.some((c) => c.id === requested) ? requested : 'all';

  return (
    <>
      <Seo title="Portfolio" description="Websites, AI video editing and ad creatives designed and built by Senela Digital." />
      <PageHero
        image={banner('portfolio')}
        title="Our Work"
        crumb="Portfolio"
        subtitle="Creative ideas transformed into digital experiences."
      />
      {/* key forces the filter to reset when the dropdown link changes the category */}
      <Portfolio
        key={initial}
        initialCategory={initial}
        showHeading={false}
        showAllButton={false}
        onCategoryChange={(id) =>
          setParams(id === 'all' ? {} : { category: id }, { replace: true, preventScrollReset: true })
        }
      />
      <CTA />
    </>
  );
}
