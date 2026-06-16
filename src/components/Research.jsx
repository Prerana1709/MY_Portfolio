import React from 'react';
import { motion } from 'framer-motion';
import { TbCertificate, TbExternalLink } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Research() {
  const r = data.research;
  return (
    <section id="research" style={{ padding: '5rem 0', background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <motion.h2 className="section-heading" variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>
          Research Publication
        </motion.h2>

        <motion.div
          variants={fu}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ maxWidth: 900 }}
        >
          <div className="pro-card" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Colour header band */}
            <div style={{ background: 'linear-gradient(135deg, #2563eb 0%, #6366f1 50%, #7c3aed 100%)', padding: '1.4rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {r.tags.map(tag => (
                  <span key={tag} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.03em', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <TbCertificate size={12} />{tag}
                  </span>
                ))}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: 500 }}>{r.year}</span>
            </div>

            {/* Body */}
            <div style={{ padding: '2rem' }}>
              <h3 style={{ fontWeight: 800, fontSize: '1.15rem', color: '#f8fafc', lineHeight: 1.45, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>
                {r.title}
              </h3>

              <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem' }}>
                <strong style={{ color: '#60a5fa' }}>Prerana Suryawanshi</strong> et al.
              </p>

              <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 720 }}>
                {r.abstract}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Venue</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc' }}>{r.venue}</div>
                </div>
                <a
                  href="/research-paper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ marginLeft: 'auto' }}
                >
                  <TbExternalLink size={14} /> View Paper
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
