import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layout, Server, Database, Code2, Monitor, Layers, GitBranch, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const categoryIcons = {
  'Frontend Development': Layout,
  'Backend Development': Server,
  Database: Database,
  'Programming Languages': Code2,
  'Operating Systems': Monitor,
};

function SkillBrandIcon({ name }) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.3 5.9H8.7l.2 2.4h8.2l-.6 6.8-4.5 1.2-4.5-1.2-.3-3.4h2.4l.2 1.7 2.2.6 2.2-.6.2-2.6H6.7L6.1 5.5h11.8l-.6 2.4z" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.1 5.9l-.3 2.4h-7l.2 2.2h6.6l-.5 5.4-4.1 1.1-4.1-1.1-.3-3h2.3l.1 1.5 2 .5 2-.5.2-2.4H7.6L7 5.5h10.7l-.6 2.4z" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#F7DF1E" />
          <path fill="#242424" d="M10.7 16.8c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.2h1.5v4.1zm2.1.4c.4.6 1 .9 1.8.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.2-1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.2 0-1.2 1-2.1 2.5-2.1 1.1 0 1.9.4 2.4 1.3l-1.2.8c-.3-.5-.7-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.1 1.2 2.1 2.4 0 1.4-1.1 2.2-2.7 2.2-1.5 0-2.4-.7-2.9-1.6l1.4-.9z" />
        </svg>
      );
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4.5" fill="#7952B3" />
          <text x="12" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFF" fontFamily="sans-serif">B</text>
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#06B6D4" />
          <g fill="none" stroke="#06B6D4" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'Responsive Web Design':
      return <Layout size={15} className="skill-lucide-icon" aria-hidden="true" />;
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#339933" d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.8v7.8L12 19.7l-6.5-3.8V8.1L12 4.3z" />
          <text x="12" y="15" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#339933" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case '.NET':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="3.5" fill="#512BD4" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#FFF" fontFamily="sans-serif">.NET</text>
        </svg>
      );
    case 'PHP (Basic)':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777BB4" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF" fontFamily="sans-serif">php</text>
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" />
          <path fill="#00758F" d="M4.5 9.2v3.3c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V9.2c-1.7 1.2-4.5 1.8-7.5 1.8s-5.8-.6-7.5-1.8zm0 5.3v3.3c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-3.3c-1.7 1.2-4.5 1.8-7.5 1.8s-5.8-.6-7.5-1.8z" />
          <circle cx="16.5" cy="11.5" r="1.2" fill="#F29111" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#47A248" d="M12 2.2c-.4 1.8-4.8 5.2-4.8 10.6 0 3.7 2.4 6.7 4.4 7.8v1.6h.8v-1.6c2-1.1 4.4-4.1 4.4-7.8 0-5.4-4.4-8.8-4.8-10.6z" />
          <path fill="#B8E994" opacity=".6" d="M12 3.5v16.5c1.7-1 3.7-3.6 3.7-7 0-4.3-3-7.4-3.7-9.5z" />
        </svg>
      );
    case 'SQL Queries':
    case 'Database Design':
    case 'Normalization':
      return <Database size={14} className="skill-lucide-icon" aria-hidden="true" />;
    case 'ER Diagrams':
      return <GitBranch size={14} className="skill-lucide-icon" aria-hidden="true" />;
    case 'C':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#A8B9CC" d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" />
          <path fill="#283593" opacity=".88" d="M12 3.2L4.5 7.5v9L12 20.8l7.5-4.3v-9L12 3.2z" />
          <text x="12" y="15.2" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF" fontFamily="sans-serif">C</text>
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#00599C" d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" />
          <text x="12" y="15" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFF" fontFamily="sans-serif">C++</text>
        </svg>
      );
    case 'Java (Basic)':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#EA2D2E" d="M10.2 3.2c1.2 1.2-1.2 2.4.2 3.8.8.8 2 1.2 1.1 2.4-.9-1-1.9-1.5-2-2.6-.1-1.1.8-2.2.7-3.6zm3.3 1.3c1 1.1-.8 2.1.3 3.2.6.6 1.5 1 .8 2-.7-.8-1.5-1.2-1.6-2.1-.1-.9.6-1.9.5-3.1z" />
          <path fill="#5382A1" d="M6.5 11.5h9.2v3.2a4.6 4.6 0 0 1-9.2 0v-3.2zm9.2.6h1.6a1.7 1.7 0 0 1 0 3.4h-1.6v-1h1.5a.7.7 0 0 0 0-1.4h-1.5v-1zM5.5 19.6h11.2c.4 0 .8.3.8.7s-.4.7-.8.7H5.5c-.4 0-.8-.3-.8-.7s.4-.7.8-.7z" />
        </svg>
      );
    case 'Python (Basic)':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#3776AB" d="M11.9 2.5c-4.3 0-4 1.9-4 1.9v2h4.1v.6H6.3s-2.8-.3-2.8 4.1 2.4 4.2 2.4 4.2h1.4v-2s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.8s.3-2.3-4.2-2.3zm-2.3 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z" />
          <path fill="#FFD43B" d="M12.1 21.5c4.3 0 4-1.9 4-1.9v-2H12v-.6h5.7s2.8.3 2.8-4.1-2.4-4.2-2.4-4.2h-1.4v2s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v3.9s-.3 2.3 4.2 2.3zm2.3-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" />
        </svg>
      );
    case 'Windows':
      return (
        <svg viewBox="0 0 24 24" className="skill-brand-svg" aria-hidden="true">
          <path fill="#0078D6" d="M3 5.4l7.8-1.1v7.2H3V5.4zm8.8-1.2L21 2.8v8.7h-9.2V4.2zM3 12.5h7.8v7.2L3 18.6v-6.1zm8.8 0H21v8.7l-9.2-1.4v-7.3z" />
        </svg>
      );
    case 'Linux (Basic Commands)':
      return <Terminal size={14} className="skill-lucide-icon" aria-hidden="true" />;
    default:
      return <Layers size={14} className="skill-lucide-icon" aria-hidden="true" />;
  }
}

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.offsetWidth + 16;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(index, 0), portfolioData.skills.length - 1));
  };

  const scrollToSlide = (index) => {
    const el = sliderRef.current;
    if (!el || !el.children[index]) return;
    el.children[index].scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    setActiveSlide(index);
  };

  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.div
          className="section-header section-header-center"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">
            My Technical <span className="pink-accent">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies, databases, and programming languages from my academic and hands-on learning.
          </p>
        </motion.div>

        <div
          className="skills-grid"
          ref={sliderRef}
          onScroll={handleSliderScroll}
        >
          {portfolioData.skills.map((group, index) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.article
                key={group.category}
                className="skill-card"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="skill-category-title">{group.category}</h3>
                </div>

                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-pill">
                      <SkillBrandIcon name={item} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="skills-slider-dots" role="tablist" aria-label="Skill category slides">
          {portfolioData.skills.map((group, idx) => (
            <button
              key={group.category}
              type="button"
              className={`skills-dot ${activeSlide === idx ? 'is-active' : ''}`}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Show ${group.category}`}
              aria-selected={activeSlide === idx}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
