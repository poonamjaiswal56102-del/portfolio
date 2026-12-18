import { portfolioData } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a href="#home" className="footer-name">
              {portfolioData.name}
            </a>
            <p className="footer-tagline">
              Designed with creativity &amp; passion by Poonam Jaiswal.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {portfolioData.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <SocialLinks className="footer-social-link" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} {portfolioData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
