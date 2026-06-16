import React from 'react';
import { motion } from 'framer-motion';
import { TbBriefcase, TbCalendar, TbMapPin } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '5rem 0', background: '#0b0f19', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <motion.h2 className="section-heading" variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
          Work Experience
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {data.experience.map((exp, i) => (
            <motion.div
              key={i}
              className="pro-card"
              style={{ padding: '1.8rem' }}
              variants={fu}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <TbBriefcase size={18} style={{ color: '#60a5fa' }} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc', letterSpacing: '-0.02em' }}>{exp.title}</h3>
                    <p style={{ fontSize: '0.825rem', fontWeight: 600, color: '#60a5fa', marginTop: 2 }}>{exp.company}</p>
                  </div>
                </div>
                <span className="badge" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>{exp.badge}</span>
              </div>

              {/* Meta */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="meta-row"><TbCalendar size={12} /> {exp.period}</div>
                <div className="meta-row"><TbMapPin size={12} /> {exp.location}</div>
              </div>

              {/* Bullet points */}
              <ul style={{ paddingLeft: '1.1rem' }}>
                {exp.points.map((pt, j) => (
                  <li key={j} style={{ fontSize: '0.86rem', color: '#94a3b8', marginBottom: j < exp.points.length - 1 ? '0.6rem' : 0, lineHeight: 1.65, listStyleType: 'disc' }}>
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
