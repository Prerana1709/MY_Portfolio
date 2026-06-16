import React from 'react';
import { motion } from 'framer-motion';
import { TbSchool, TbAward, TbBuilding, TbStar, TbCalendar, TbMicroscope } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const infoRows = [
  { label: 'University', value: data.education.university },
  { label: 'Institution', value: data.education.college },
  { label: 'Degree', value: data.education.degree },
  { label: 'Batch', value: data.education.period },
  { label: 'CGPA', value: `${data.education.cgpa} / 10`, accent: true },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '5rem 0', background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <motion.h2 className="section-heading" variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
          About Me
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

          {/* Education card */}
          <motion.div className="pro-card" style={{ padding: '1.8rem' }}
            variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.2rem' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TbSchool size={20} style={{ color: '#60a5fa' }} />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#f8fafc', letterSpacing: '-0.02em' }}>Education</h3>
            </div>

            {/* Info table */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {infoRows.map((row, i) => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: i < infoRows.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', gap: 12 }}>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500, flexShrink: 0, paddingTop: 1 }}>{row.label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: row.accent ? 700 : 600, color: row.accent ? '#60a5fa' : '#e2e8f0', textAlign: 'right', lineHeight: 1.4 }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Coursework */}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', letterSpacing: '0.06em', marginBottom: 8, textTransform: 'uppercase' }}>Key Coursework</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {data.education.coursework.map(c => (
                  <span key={c} className="skill-chip">{c}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Research & Recognition card */}
          <motion.div className="pro-card" style={{ padding: '1.8rem' }}
            variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.2rem' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TbAward size={20} style={{ color: '#c084fc' }} />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#f8fafc', letterSpacing: '-0.02em' }}>Research &amp; Recognition</h3>
            </div>

            {/* Research paper */}
            <div style={{ padding: '1rem', borderRadius: 10, background: 'rgba(37, 99, 235, 0.04)', border: '1px solid rgba(37, 99, 235, 0.15)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <TbMicroscope size={15} style={{ color: '#60a5fa', flexShrink: 0 }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.07em' }}>ICCSAI 2025</span>
              </div>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f8fafc', lineHeight: 1.5 }}>
                "{data.research.title}"
              </p>
              <p style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: 6 }}>
                {data.research.venue}
              </p>
            </div>

            {/* Awards */}
            {[
              { icon: <TbAward size={15} />, color: '#fbbf24', label: 'Best Project Team Award', sub: 'D.Y. Patil College of Engineering and Technology' },
              { icon: <TbStar size={15} />,  color: '#60a5fa', label: '9.15 CGPA — Top Academic Performer', sub: 'B.Tech Computer Science (AI & ML)' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ color: item.color, flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#f8fafc', lineHeight: 1.4 }}>{item.label}</p>
                  <p style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: 2 }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
