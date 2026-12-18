import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section" id="education">
      <div className="container">
        <motion.div
          className="section-header section-header-center"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Academic Journey</span>
          <h2 className="section-title">
            My <span className="pink-accent">Education</span>
          </h2>
        </motion.div>

        <div className="timeline">
          {portfolioData.education.map((edu, index) => (
            <motion.article
              key={edu.number}
              className="timeline-item"
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <GraduationCap size={16} strokeWidth={2} />
              </div>

              <div className="timeline-card">
                <span className="timeline-badge">Education {edu.number}</span>
                <h3 className="timeline-title">{edu.qualification}</h3>
                <p className="timeline-institute">{edu.institute}</p>
                <p className="timeline-meta">{edu.meta}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
