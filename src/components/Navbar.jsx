import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { TbDownload, TbMenu2, TbX } from 'react-icons/tb';
import data from '../data/portfolio';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Research',     href: '#research' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navLinks.map(l => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = href => { setMenuOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <motion.nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.2)' : 'none',
        transition: 'all 0.25s ease',
      }}
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
          transformOrigin: '0%',
        }}
      />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        {/* Logo */}
        <a 
          onClick={() => scrollTo('#home')} 
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: 8, 
            textDecoration: 'none' 
          }}
        >
          <span style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.03em', color: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
            Prerana
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="hidden md:flex">
          {navLinks.map(link => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 7,
                  border: 'none',
                  background: isActive ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                  color: isActive ? '#60a5fa' : '#94a3b8',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.01em',
                }}
                onMouseEnter={e => !isActive && (e.target.style.color = '#f1f5f9', e.target.style.background = 'rgba(255,255,255,0.05)')}
                onMouseLeave={e => !isActive && (e.target.style.color = '#94a3b8', e.target.style.background = 'transparent')}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Resume CTA */}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary hidden md:inline-flex" style={{ fontSize: '0.82rem', padding: '7px 16px', borderRadius: 8 }}>
          <TbDownload size={14} /> Resume
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f1f5f9', padding: 6 }}>
          {menuOpen ? <TbX size={20} /> : <TbMenu2 size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}
          >
            <div style={{ padding: '12px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {navLinks.map(link => (
                <button key={link.href} onClick={() => scrollTo(link.href)}
                  style={{
                    textAlign: 'left', padding: '8px 12px', borderRadius: 7, border: 'none',
                    background: active === link.href.slice(1) ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                    color: active === link.href.slice(1) ? '#60a5fa' : '#cbd5e1',
                    fontWeight: 500, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'Inter',
                  }}>
                  {link.label}
                </button>
              ))}
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: 8, justifyContent: 'center' }}>
                <TbDownload size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
