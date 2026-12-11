import { banner } from '../data/banners';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';
import '../styles/pages.css';

export default function NotFound() {
  return (
    <section className="notfound" style={{ '--hero-image': `url(${banner('notfound')})` }}>
      <Seo title="Page not found" />
      <div className="container notfound__inner">
        <p className="notfound__code">404</p>
        <h1>This page doesn&apos;t exist</h1>
        <p>The link may be broken or the page may have moved. Head back home to keep exploring.</p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={18} aria-hidden="true" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
