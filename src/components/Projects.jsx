import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Globe, ExternalLink, Github, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const projectIcons = {
  'library-management-system': BookOpen,
  'personal-portfolio-website': Globe,
};

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.offsetWidth + 16;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(index, 0), portfolioData.projects.length - 1));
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
    <section className="section section-blush" id="projects">
      <div className="container">
        <motion.div
          className="section-header section-header-center"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="pink-accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Some projects I&apos;ve worked on during my learning journey.
          </p>
        </motion.div>

        <div
          className="projects-grid"
          ref={sliderRef}
          onScroll={handleSliderScroll}
        >
          {portfolioData.projects.map((project, index) => {
            const Icon = projectIcons[project.id] || Globe;
            const hasActions = Boolean(project.liveUrl || project.githubUrl);

            return (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              >
                {/* Project Preview Placeholder */}
                <div className="project-preview">
                  <span className="project-number">PROJECT {project.number}</span>
                  <div className="project-preview-inner">
                    <div className="project-preview-icon" aria-hidden="true">
                      <Icon size={32} strokeWidth={1.6} />
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <ul className="project-features">
                    {project.features.map((feat) => (
                      <li key={feat} className="project-feature-item">
                        <Check size={15} className="feature-check" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {project.technologies.length > 0 ? (
                    <div className="project-tech-list" aria-label="Technologies used">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : (
                    project.techNote && (
                      <p className="project-tech-note">{project.techNote}</p>
                    )
                  )}

                  {hasActions && (
                    <div className="project-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="projects-slider-dots" role="tablist" aria-label="Project slides">
          {portfolioData.projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={`projects-dot ${activeSlide === idx ? 'is-active' : ''}`}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Show ${project.title}`}
              aria-selected={activeSlide === idx}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
