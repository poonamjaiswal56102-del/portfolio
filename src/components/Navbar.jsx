import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = portfolioData.navLinks.map((l) => l.href.slice(1));
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <div className="container">
        <div className={`navbar-pill ${scrolled ? 'is-scrolled' : ''}`}>
          {/* Left: Monogram + Name */}
          <a href="#home" className="nav-brand" aria-label="Poonam A. Jaiswal Home">
            <span className="nav-monogram">PJ</span>
            <span className="nav-brand-text">
              Poonam <span className="brand-accent">Jaiswal</span>
            </span>
          </a>

          {/* Center: Sliding Pill Navigation */}
          <nav className="nav-center-track" aria-label="Primary navigation">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-pill-link ${isActive ? 'is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="nav-pill-label">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: CTA + Mobile Toggle */}
          <div className="nav-right">
            <a href="#contact" className="btn btn-primary btn-sm nav-talk-btn">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="nav-hamburger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav-menu"
              className="nav-mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {portfolioData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-mobile-link ${
                    activeSection === link.href.slice(1) ? 'is-active' : ''
                  }`}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="btn btn-primary btn-sm nav-mobile-cta"
                onClick={handleLinkClick}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
