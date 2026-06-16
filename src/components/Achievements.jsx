import React from 'react';
import { motion } from 'framer-motion';
import { TbTrophy, TbCertificate, TbMicrophone2 } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: '5rem 0', background: '#0b0f19', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

          {/* Achievements column */}
          <motion.div variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
            <h2 className="section-heading">Achievements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.achievements.map((ach, i) => (
                <motion.div
                  key={i}
                  variants={fu}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="pro-card"
                  style={{ padding: '1.1rem 1.3rem', display: 'flex', alignItems: 'flex-start', gap: 12 }}
                >
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(217, 119, 6, 0.15)', border: '1px solid rgba(217, 119, 6, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <TbTrophy size={17} style={{ color: '#fbbf24' }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#f8fafc', lineHeight: 1.4 }}>{ach.title}</p>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: 3, lineHeight: 1.5 }}>{ach.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications column */}
          <motion.div variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} transition={{ delay: 0.1 }}>
            <h2 className="section-heading">Certifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {data.certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  variants={fu}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="pro-card"
                  style={{ padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: 12 }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(37, 99, 235, 0.15)', border: '1px solid rgba(37, 99, 235, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <TbCertificate size={16} style={{ color: '#60a5fa' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: '0.85rem', color: '#f8fafc', letterSpacing: '-0.01em' }}>{cert.name}</p>
                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 2 }}>{cert.issuer}</p>
                  </div>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
                </motion.div>
              ))}
            </div>

            {/* Presentation badge */}
            <motion.div
              variants={fu}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="pro-card"
              style={{ padding: '1.1rem 1.3rem', display: 'flex', alignItems: 'flex-start', gap: 12, borderLeft: '3px solid #7c3aed' }}
            >
              <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(124, 58, 237, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <TbMicrophone2 size={17} style={{ color: '#a78bfa' }} />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#f8fafc' }}>Research Presentation</p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: 3 }}>
                  ICCSAI 2025 — Galgotias University, Greater Noida
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
