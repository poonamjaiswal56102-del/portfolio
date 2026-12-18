import { motion, useReducedMotion } from 'framer-motion';
import {
  Lightbulb,
  Brain,
  MessageSquare,
  Users,
  Sparkles,
  RefreshCw,
  Clock,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './SoftSkills.css';

const softSkillIcons = {
  'Problem Solving': Lightbulb,
  'Logical Thinking': Brain,
  Communication: MessageSquare,
  Teamwork: Users,
  'Quick Learner': Sparkles,
  Adaptability: RefreshCw,
  Punctuality: Clock,
};

export default function SoftSkills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section section-blush" id="soft-skills">
      <div className="container">
        <motion.div
          className="section-header section-header-center"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Strengths</span>
          <h2 className="section-title">
            What Makes Me <span className="pink-accent">Different</span>
          </h2>
        </motion.div>

        <div className="soft-skills-grid">
          {portfolioData.softSkills.map((skill, index) => {
            const Icon = softSkillIcons[skill] || Sparkles;
            return (
              <motion.div
                key={skill}
                className="soft-skill-pill"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              >
                <span className="soft-skill-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <span className="soft-skill-label">{skill}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
