import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TbBrandGithub } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const categories = ['All', 'AI & Agents', 'Full Stack', 'NLP & Chatbots'];

const projectMapping = {
  '01': ['Full Stack', 'AI & Agents'], 
  '02': ['AI & Agents', 'Full Stack'], 
  '03': ['AI & Agents', 'NLP & Chatbots'], 
};

export default function Projects() {
  const [selected, setSelected] = useState('All');

  const filteredProjects = data.projects.filter(proj => {
    if (selected === 'All') return true;
    const mapped = projectMapping[proj.num] || [];
    return mapped.includes(selected);
  });

  return (
    <section id="projects" style={{ padding: '5rem 0', background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <motion.h2 className="section-heading" variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
          Featured Projects
        </motion.h2>

        {/* Categories Tab Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
          {categories.map(cat => {
            const isActive = selected === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '9px',
                  border: isActive ? '1px solid rgba(37, 99, 235, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)',
                  background: isActive ? 'rgba(37, 99, 235, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  color: isActive ? '#60a5fa' : '#cbd5e1',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = '#fff';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.color = '#cbd5e1';
                  }
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div 
          layout 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.num}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="pro-card"
                style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
              >
                {/* Top accent bar */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #2563eb, #7c3aed)', borderRadius: '16px 16px 0 0', opacity: 0, transition: 'opacity 0.2s' }}
                  className="project-top-bar" />

                {/* Number + github */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.12em', color: '#60a5fa', textTransform: 'uppercase' }}>
                    {project.num} / PROJECT
                  </span>
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30, borderRadius: 7, background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.12)', color: '#e2e8f0', transition: 'all 0.15s', textDecoration: 'none' }}>
                    <TbBrandGithub size={15} />
                  </a>
                </div>

                {/* Title */}
                <h3 style={{ fontWeight: 700, fontSize: '0.975rem', color: '#f8fafc', lineHeight: 1.45, marginBottom: '0.9rem', letterSpacing: '-0.015em' }}>
                  {project.name}
                </h3>

                {/* Tech chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: '1rem' }}>
                  {project.tech.map(t => (
                    <span key={t} className="skill-chip">{t}</span>
                  ))}
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.855rem', color: '#cbd5e1', lineHeight: 1.7, flex: 1 }}>
                  {project.desc}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
