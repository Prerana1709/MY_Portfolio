import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TbMail, TbBrandLinkedin, TbBrandGithub, TbPhone, TbMapPin, TbSend, TbArrowUpRight } from 'react-icons/tb';
import data from '../data/portfolio';

const fu = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const contactCards = [
  { icon: <TbMail size={20} />,           label: 'Email',    value: data.email,    href: `mailto:${data.email}`,   bg: '#eff6ff', color: '#2563eb' },
  { icon: <TbPhone size={20} />,          label: 'Phone',    value: data.phone,    href: `tel:${data.phone}`,      bg: '#f0fdf4', color: '#16a34a' },
  { icon: <TbMapPin size={20} />,         label: 'Location', value: data.location, href: null,                     bg: '#fff7ed', color: '#c2410c' },
  { icon: <TbBrandLinkedin size={20} />,  label: 'LinkedIn', value: 'prerana-suryawanshi', href: data.linkedin,   bg: '#eff6ff', color: '#0077b5' },
  { icon: <TbBrandGithub size={20} />,    label: 'GitHub',   value: 'Prerana1709', href: data.github,              bg: '#f8fafc', color: '#0f172a' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async e => {
    e.preventDefault();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const resData = await response.json();
      if (response.ok && resData.success) {
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert(resData.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('[Contact] Error submitting message:', err);
      alert('Could not connect to the backend server. Please check if it is running.');
    }
  };

  return (
    <section id="contact" style={{ padding: '5rem 0', background: '#0f172a' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        {/* Header */}
        <motion.div variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 6, background: 'rgba(37,99,235,0.2)', color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Get In Touch
          </div>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f8fafc', letterSpacing: '-0.04em', lineHeight: 1.15, marginBottom: '0.75rem' }}>
            Let's Connect &amp;<br />
            <span style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Build Together
            </span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: 480, lineHeight: 1.75, fontSize: '0.9rem' }}>
            Open to AI/ML engineering roles, full-stack opportunities, research collaborations, and interesting projects.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>

          {/* Contact info */}
          <motion.div variants={fu} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {contactCards.map(card => {
                const cardStyle = { display: 'flex', alignItems: 'center', gap: 12, padding: '0.9rem 1.1rem', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', transition: 'background 0.15s', textDecoration: 'none' };
                const inner = (
                  <>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ color: card.color }}>{card.icon}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 2 }}>{card.label}</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0' }}>{card.value}</div>
                    </div>
                    {card.href && <TbArrowUpRight size={14} style={{ color: '#475569', flexShrink: 0 }} />}
                  </>
                );
                return card.href ? (
                  <motion.a key={card.label} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={cardStyle} whileHover={{ background: 'rgba(255,255,255,0.1)', x: 3 }}>
                    {inner}
                  </motion.a>
                ) : (
                  <motion.div key={card.label} style={cardStyle} whileHover={{ background: 'rgba(255,255,255,0.08)' }}>
                    {inner}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fu}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={onSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>Send a Message</h3>

            {['name', 'email'].map(field => (
              <div key={field}>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: '#64748b', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6 }}>{field}</label>
                <input
                  type={field === 'email' ? 'email' : 'text'}
                  name={field}
                  value={form[field]}
                  onChange={onChange}
                  required
                  placeholder={field === 'name' ? 'Your Name' : 'your@email.com'}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 9, border: '1.5px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)', color: '#f1f5f9', fontSize: '0.875rem', fontFamily: 'Inter, sans-serif', outline: 'none', transition: 'border-color 0.18s' }}
                  onFocus={e => e.target.style.borderColor = '#2563eb'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: '#64748b', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6 }}>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                required
                rows={4}
                placeholder="Tell me about your opportunity or project..."
                style={{ width: '100%', padding: '10px 14px', borderRadius: 9, border: '1.5px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)', color: '#f1f5f9', fontSize: '0.875rem', fontFamily: 'Inter, sans-serif', outline: 'none', resize: 'none', transition: 'border-color 0.18s' }}
                onFocus={e => e.target.style.borderColor = '#2563eb'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>
            <motion.button
              type="submit"
              className="btn-primary"
              style={sent ? { background: '#16a34a', justifyContent: 'center' } : { background: '#2563eb', justifyContent: 'center' }}
              whileHover={sent ? {} : { background: '#1d4ed8' }}
              whileTap={{ scale: 0.97 }}
            >
              {sent ? 'Message Sent ✓' : <><TbSend size={15} /> Send Message</>}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
