import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const highlightIcons = [GraduationCap, MapPin, Briefcase];

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const { headingLead, headingAccent, paragraphs, highlights } = portfolioData.about;

  return (
    <section className="section section-blush" id="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            {headingLead}
            <span className="pink-accent">{headingAccent}</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-prose"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {paragraphs.map((text, idx) => (
              <p key={idx} className="about-paragraph">
                {text}
              </p>
            ))}
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {highlights.map((item, idx) => {
              const Icon = highlightIcons[idx] || Briefcase;
              return (
                <div key={item.label} className="about-highlight-row">
                  <div className="about-highlight-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="about-highlight-label">{item.label}</span>
                    <p className="about-highlight-value">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
