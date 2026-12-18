import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Download } from 'lucide-react';
import portraitImg from '../assets/portrait.png';
import { portfolioData } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import './Hero.css';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, roles, description } = portfolioData.hero;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(roles[0]);
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = displayedText.length + (isDeleting ? -1 : 1);
      timeout = setTimeout(
        () => setDisplayedText(currentRole.slice(0, nextLength)),
        isDeleting ? 42 : 75
      );
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles, prefersReducedMotion]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const headlineWords = [
    { text: 'Building', pink: false },
    { text: 'Digital', pink: true },
    { text: 'Experiences', pink: true },
    { text: 'With', pink: false },
    { text: 'Creativity', pink: true },
    { text: '&', pink: false },
    { text: 'Code.', pink: false },
  ];

  return (
    <section className="hero section" id="home">
      {/* Static Editorial Background Design (Hero Only) */}
      <div className="hero-bg-decor" aria-hidden="true">
        <div className="hero-bg-glow hero-bg-glow-right" />
        <div className="hero-bg-glow hero-bg-glow-left" />
        <div className="hero-bg-dots" />
        <svg
          className="hero-bg-arcs"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-80 600 C 320 390, 720 690, 1520 150"
            stroke="rgba(231, 84, 128, 0.24)"
            strokeWidth="2"
          />
          <path
            d="M-60 675 C 380 480, 780 740, 1520 245"
            stroke="rgba(231, 84, 128, 0.16)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle cx="1170" cy="180" r="210" stroke="rgba(231, 84, 128, 0.18)" strokeWidth="1.5" />
          <circle cx="1170" cy="180" r="270" stroke="rgba(231, 84, 128, 0.11)" strokeWidth="1.2" strokeDasharray="5 7" />
        </svg>
        <svg
          className="hero-bg-mobile"
          viewBox="0 0 400 780"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="340" cy="90" r="110" fill="rgba(252, 228, 236, 0.55)" />
          <circle cx="340" cy="90" r="135" stroke="rgba(231, 84, 128, 0.16)" strokeWidth="1.2" strokeDasharray="4 6" />
          <path
            d="M-20 470 Q 200 390 420 480"
            stroke="rgba(231, 84, 128, 0.2)"
            strokeWidth="1.5"
          />
          <path
            d="M-20 500 Q 200 420 420 510"
            stroke="rgba(231, 84, 128, 0.12)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
          />
          <circle cx="200" cy="610" r="165" fill="rgba(252, 228, 236, 0.45)" />
        </svg>
      </div>

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-eyebrow" variants={itemVariants}>
            {eyebrow}
          </motion.p>

          <motion.h1 className="hero-title" variants={itemVariants}>
            {headlineWords.map((word, idx) => (
              <span key={idx} className="hero-word-mask">
                <motion.span
                  className={`hero-word ${word.pink ? 'pink-highlight pink-shimmer' : ''}`}
                  initial={{
                    y: prefersReducedMotion ? 0 : '105%',
                    opacity: prefersReducedMotion ? 1 : 0,
                  }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word.text}
                </motion.span>
                {idx < headlineWords.length - 1 ? ' ' : ''}
              </span>
            ))}
          </motion.h1>

          <motion.div className="hero-role-row" variants={itemVariants}>
            <span className="hero-role-text">{displayedText}</span>
            <span className="hero-cursor" aria-hidden="true">
              |
            </span>
          </motion.div>

          <motion.p className="hero-description" variants={itemVariants}>
            {description}
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="./Poonam_Jaiswal_Resume.pdf"
              download="Poonam_A_Jaiswal_Resume.pdf"
              className="btn btn-outline"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div className="hero-socials" variants={itemVariants}>
            <SocialLinks className="social-circle" />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            <div className="portrait-frame">
              <div className="portrait-blush-bg" aria-hidden="true" />
              <img
                src={portraitImg}
                alt="Portrait of Poonam A. Jaiswal"
                className="portrait-image"
                loading="eager"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll down to About section"
        animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span>Scroll</span>
        <ArrowDown size={15} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
