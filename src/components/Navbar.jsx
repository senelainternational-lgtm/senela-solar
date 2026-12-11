import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { navLinks } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';
import useScrolled from '../hooks/useScrolled';
import '../styles/navbar.css';

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const ref = useRef(null);
  const location = useLocation();
  const childPaths = item.children.map((c) => c.to.split(/[?#]/)[0]);
  const isActive = childPaths.includes(location.pathname);

  useEffect(() => {
    setOpen(false);
    setPinned(false);
  }, [location]);

  useEffect(() => {
    const close = () => {
      setOpen(false);
      setPinned(false);
    };
    const onKey = (e) => e.key === 'Escape' && close();
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  return (
    <li
      ref={ref}
      className={`nav__item nav__item--dropdown ${open ? 'is-open' : ''}`}
      onMouseEnter={() => !pinned && setOpen(true)}
      onMouseLeave={() => !pinned && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
          setPinned(false);
        }
      }}
    >
      <button
        type="button"
        className={`nav__link nav__trigger ${isActive ? 'is-active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          const nextPinned = !pinned;
          setPinned(nextPinned);
          setOpen(nextPinned);
        }}
      >
        {item.label}
        <ChevronDown size={15} className="nav__chevron" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="dropdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            {item.children.map((child) => (
              <li key={child.to}>
                <Link to={child.to} className="dropdown__link">
                  {child.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileGroup({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const id = `mobile-${item.label.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <li className="mnav__item">
      <button
        type="button"
        className="mnav__link mnav__trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ChevronDown size={18} className={`mnav__chevron ${open ? 'is-open' : ''}`} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={id}
            className="mnav__sub"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {item.children.map((child) => (
              <li key={child.to}>
                <Link to={child.to} onClick={onNavigate}>
                  {child.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navbar() {
  const scrolled = useScrolled(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname, location.search, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => window.innerWidth > 1100 && setMenuOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <motion.nav
        className="navbar"
        aria-label="Main navigation"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="navbar__inner">
          <Logo showText={false} onClick={close} />

          <ul className="nav">
            {navLinks.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <li key={item.label} className="nav__item">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          <div className="navbar__actions">
            <SocialLinks className="social-links--navbar" size={14} />
            <Link to="/contact" className="btn btn--primary btn--lg navbar__cta">
              Free Audit
            </Link>
            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {menuOpen && (
        <>
            <motion.div
              className="mnav__backdrop"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <motion.div
              id="mobile-menu"
              className="mnav"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mnav__head">
                <Logo showText={false} onClick={close} />
                <button type="button" className="navbar__toggle" aria-label="Close menu" onClick={close}>
                  <X size={24} />
                </button>
              </div>
              <ul className="mnav__list">
                {navLinks.map((item) =>
                  item.children ? (
                    <MobileGroup key={item.label} item={item} onNavigate={close} />
                  ) : (
                    <li key={item.label} className="mnav__item">
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={close}
                        className={({ isActive }) => `mnav__link ${isActive ? 'is-active' : ''}`}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  )
                )}
              </ul>
              <div className="mnav__foot">
                <Link to="/contact" className="btn btn--primary btn--block" onClick={close}>
                  Get Free Digital Audit
                </Link>
                <a href={siteConfig.phoneLink} className="mnav__contact">
                  <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
                </a>
                <a href={siteConfig.emailLink} className="mnav__contact">
                  <Mail size={16} aria-hidden="true" /> {siteConfig.email}
                </a>
                <SocialLinks className="social-links--mnav" />
              </div>
            </motion.div>
        </>
      )}
    </header>
  );
}
