import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TbMail, TbPhone, TbMapPin, TbBrandGithub, TbBrandLinkedin, TbRobot, TbDownload } from 'react-icons/tb';
import data from '../data/portfolio';

const roles = ['AI / ML Engineer', 'Full Stack Developer', 'NLP & LLM Specialist', 'Research Engineer', 'Agentic AI Builder'];

function useTypewriter(texts, speed = 72, pause = 2400) {
  const [display, setDisplay] = useState('');
  const [ri, setRi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = texts[ri];
    const t = setTimeout(() => {
      if (!del) {
        setDisplay(cur.slice(0, ci + 1));
        if (ci + 1 === cur.length) setTimeout(() => setDel(true), pause);
        else setCi(c => c + 1);
      } else {
        setDisplay(cur.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setRi(r => (r + 1) % texts.length); setCi(0); }
        else setCi(c => c - 1);
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [ci, del, ri, texts, speed, pause]);
  return display;
}

const nameLetters = data.name.split('');
const cv = { hidden: {}, visible: { transition: { staggerChildren: 0.032, delayChildren: 0.25 } } };
const lv = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 280, damping: 22 } } };
const fu = { hidden: { opacity: 0, y: 16 }, visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.45 } }) };

function ContactChip({ icon, val, isCopyable }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    if (!isCopyable) return;
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <span
      onClick={handleCopy}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 7,
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        fontSize: '0.8rem',
        color: '#cbd5e1',
        fontWeight: 500,
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        cursor: isCopyable ? 'pointer' : 'default',
        position: 'relative',
        userSelect: 'none',
        transition: 'all 0.15s ease',
      }}
      onMouseEnter={e => {
        if (isCopyable) {
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.4)';
        }
      }}
      onMouseLeave={e => {
        if (isCopyable) {
          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        }
      }}
    >
      <span style={{ color: '#60a5fa', display: 'flex', alignItems: 'center' }}>{icon}</span>
      {val}
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.8, x: '-50%' }}
            animate={{ opacity: 1, y: -26, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.8, x: '-50%', transition: { duration: 0.15 } }}
            style={{
              position: 'absolute',
              left: '50%',
              background: '#22c55e',
              color: '#fff',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: 4,
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 10px rgba(34,197,94,0.3)',
            }}
          >
            Copied! ✓
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const role = useTypewriter(roles);
  return (
    <section id="home" style={{ paddingTop: '6rem', paddingBottom: '5rem', background: 'linear-gradient(160deg, #0b0f19 0%, #0f172a 60%, #1e1b4b 100%)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3.5rem', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* ── Left ───────────────────────────── */}
          <div style={{ flex: 1, minWidth: 280, maxWidth: 620, display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            {/* Status badge */}
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 14px', borderRadius: 99, background: 'rgba(14, 165, 233, 0.15)', color: '#38bdf8', fontSize: '0.82rem', fontWeight: 600, border: '1px solid rgba(14, 165, 233, 0.3)' }}>
                <TbRobot size={15} /> AI/ML Researcher &amp; Engineer
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={cv} initial="hidden" animate="visible"
              style={{ fontWeight: 900, lineHeight: 1.1, fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', letterSpacing: '-0.04em', display: 'flex', flexWrap: 'wrap' }}>
              {nameLetters.map((l, i) =>
                l === ' ' ? <span key={i} style={{ display: 'inline-block', width: '0.28em' }} /> :
                  <motion.span key={i} variants={lv} className="gradient-text" style={{ display: 'inline-block' }}>{l}</motion.span>
              )}
            </motion.h1>

            {/* Typewriter */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
              style={{ fontSize: '1.15rem', fontWeight: 700, color: '#60a5fa', letterSpacing: '-0.025em', height: '1.7rem', display: 'flex', alignItems: 'center' }}>
              {role}
              <span style={{ display: 'inline-block', width: 2, height: '0.9em', background: '#60a5fa', marginLeft: 3, animation: 'blink 0.85s step-end infinite', verticalAlign: 'middle' }} />
            </motion.div>

            {/* Title */}
            <motion.p custom={1.3} variants={fu} initial="hidden" animate="visible"
              style={{ fontSize: '0.975rem', color: '#cbd5e1', fontWeight: 500, lineHeight: 1.6 }}>
              {data.title}
            </motion.p>

            {/* Summary */}
            <motion.p custom={1.5} variants={fu} initial="hidden" animate="visible"
              style={{ color: '#94a3b8', lineHeight: 1.75, fontSize: '0.925rem', maxWidth: 560 }}>
              {data.summary}
            </motion.p>

            {/* Contact chips */}
            <motion.div custom={1.65} variants={fu} initial="hidden" animate="visible"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <ContactChip icon={<TbMail size={13} />} val={data.email} isCopyable />
              <ContactChip icon={<TbPhone size={13} />} val={data.phone} isCopyable />
              <ContactChip icon={<TbMapPin size={13} />} val={data.location} />
            </motion.div>

            {/* CTA buttons */}
            <motion.div custom={1.8} variants={fu} initial="hidden" animate="visible"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <motion.a href="#contact" className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <TbMail size={15} /> Hire Me
              </motion.a>
              <motion.a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }} whileHover={{ background: 'rgba(255,255,255,0.15)', scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <TbDownload size={15} /> Resume
              </motion.a>
              <motion.a href={data.github} target="_blank" rel="noopener noreferrer" className="btn-outline" whileHover={{ scale: 1.02 }}>
                <TbBrandGithub size={15} /> GitHub
              </motion.a>
              <motion.a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline" whileHover={{ scale: 1.02 }}>
                <TbBrandLinkedin size={15} /> LinkedIn
              </motion.a>
            </motion.div>
          </div>

          {/* ── Right: stats card ─────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6, type: 'spring', stiffness: 140 }}
            style={{ flexShrink: 0 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pro-card"
              style={{ width: 300, padding: '2rem 1.8rem', borderRadius: 24 }}
            >
              {/* Avatar */}
              <div style={{ width: 96, height: 96, borderRadius: '50%', overflow: 'hidden', border: '4px solid #1e293b', margin: '0 auto 1.2rem', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e293b' }}>
                <img src="/avatar.png" alt={data.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: '#f8fafc', letterSpacing: '-0.02em' }}>{data.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 3 }}>{data.education.degree}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>{data.education.university}</div>
              </div>

              {/* Stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: '1rem' }}>
                {[
                  { n: '9.15', l: 'CGPA' },
                  { n: '3', l: 'Internships' },
                  { n: '1', l: 'Paper' },
                ].map(s => (
                  <div key={s.l} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, padding: '10px 6px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#60a5fa', letterSpacing: '-0.03em' }}>{s.n}</div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center', padding: '7px', borderRadius: 8, background: 'rgba(37, 99, 235, 0.15)', color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                OPEN TO OPPORTUNITIES
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
