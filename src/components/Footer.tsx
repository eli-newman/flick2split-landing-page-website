import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

const pages = [
  ['/how-to-use', 'How to use'],
  ['/blog', 'Blog'],
  ['/privacy-policy', 'Privacy'],
  ['/terms-of-service', 'Terms'],
  ['/cookie-policy', 'Cookies'],
  ['/gdpr', 'GDPR'],
];

const socials = [
  ['https://www.instagram.com/flick2split', 'Instagram'],
  ['https://www.tiktok.com/@flick2split', 'TikTok'],
  ['https://x.com/flick2split', 'X'],
  ['https://www.linkedin.com/company/flick2split/', 'LinkedIn'],
];

const Footer = () => (
  <footer className="border-t border-ink/10 bg-paper px-5 py-12 text-sm text-ink/70">
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <nav className="flex flex-wrap gap-x-6 gap-y-3">
        {pages.map(([to, label]) => (
          <Link key={to} to={to} className="hover:text-ink" onClick={() => window.scrollTo(0, 0)}>{label}</Link>
        ))}
        {socials.map(([href, label]) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{label}</a>
        ))}
        <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-ink">Contact</a>
      </nav>
      <p>© {siteConfig.copyright.year} Flick2split</p>
    </div>
  </footer>
);

export default Footer;
