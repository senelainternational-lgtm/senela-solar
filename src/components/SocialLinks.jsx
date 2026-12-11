import SocialIcon from '../assets/icons/SocialIcons';
import { siteConfig } from '../data/siteConfig';

export default function SocialLinks({ className = '', size = 18 }) {
  return (
    <ul className={`social-links ${className}`}>
      {siteConfig.social.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.name} on ${s.name}`}
          >
            <SocialIcon name={s.icon} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
