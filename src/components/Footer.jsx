import React from 'react';
import { motion } from 'framer-motion';
import { TbBrandGithub, TbBrandLinkedin, TbMail } from 'react-icons/tb';
import data from '../data/portfolio';

export default function Footer() {
  return (
    <footer style={{ background: '#020617', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '1.75rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        {/* Logo + tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #2563eb, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.8rem', color: '#fff', letterSpacing: '-0.02em' }}>PS</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9', letterSpacing: '-0.02em' }}>{data.name}</div>
            <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: 1 }}>AI/ML Engineer</div>
          </div>
        </div>

        {/* Copyright */}
        <p style={{ color: '#475569', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Prerana Suryawanshi — Built with React &amp; Framer Motion
        </p>

        {/* Socials */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { icon: <TbBrandGithub size={17} />,  href: data.github,   label: 'GitHub' },
            { icon: <TbBrandLinkedin size={17} />, href: data.linkedin, label: 'LinkedIn' },
            { icon: <TbMail size={17} />,           href: `mailto:${data.email}`, label: 'Email' },
          ].map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              title={s.label}
              style={{ width: 34, height: 34, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none', transition: 'all 0.15s' }}
              whileHover={{ color: '#f1f5f9', background: 'rgba(255,255,255,0.1)', scale: 1.1 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
