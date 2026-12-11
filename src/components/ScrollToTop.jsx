import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to top on page change, or to an element when the URL has a #hash.
export default function ScrollToTop() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      // wait for the new page to render
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 80);
      return () => clearTimeout(t);
    }
    // jump instantly (bypass CSS smooth scrolling) when changing page
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
    return undefined;
  }, [pathname, hash, search]);

  return null;
}
