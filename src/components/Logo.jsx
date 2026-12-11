import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
export default function Logo({ light = false, showText = true, onClick }) {
  return (
    <Link
      to="/"
      className={`logo ${light ? 'logo--light' : ''} ${!showText ? 'logo--mark-only' : ''}`}
      aria-label={`${siteConfig.name} home`}
      onClick={onClick}
    >
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        className="logo__mark"
        width={showText ? 48 : 184}
        height={showText ? 48 : 52}
      />
      {showText && (
        <span className="logo__text">
          <span className="logo__name">Senela</span>
          <span className="logo__sub">Digital</span>
        </span>
      )}
    </Link>
  );
}
