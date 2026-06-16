import React from 'react';
import { motion } from 'framer-motion';
import {
  SiPython, SiJavascript, SiReact, SiNodedotjs, SiFlask,
  SiNextdotjs, SiHtml5, SiTensorflow, SiMysql, SiMongodb,
  SiGit, SiGithub, SiDocker, SiFastapi, SiPandas, SiNumpy,
  SiC, SiCplusplus,
} from 'react-icons/si';
import {
  TbCode, TbBrain, TbDatabase, TbSettings,
  TbRobot, TbChartDots, TbBolt,
} from 'react-icons/tb';
import { MdBarChart } from 'react-icons/md';

// ── Category accent colours (left border only — not headers) ──
const categories = [
  {
    label: 'Programming',
    accent: '#2563eb',
    skills: [
      { name: 'Python',     icon: SiPython,    hex: '#3776AB', level: 'Expert'       },
      { name: 'C',          icon: SiC,         hex: '#5C6BC0', level: 'Intermediate' },
      { name: 'C++',        icon: SiCplusplus, hex: '#00599C', level: 'Intermediate' },
      { name: 'Java',       icon: TbCode,      hex: '#c0392b', level: 'Advanced'     },
      { name: 'SQL',        icon: TbDatabase,  hex: '#2563eb', level: 'Advanced'     },
    ],
  },
  {
    label: 'Web & Frameworks',
    accent: '#16a34a',
    skills: [
      { name: 'HTML',        icon: SiHtml5,      hex: '#E34F26', level: 'Expert'   },
      { name: 'CSS',         icon: TbCode,       hex: '#1572B6', level: 'Expert'   },
      { name: 'JavaScript',  icon: SiJavascript, hex: '#ca8a04', level: 'Expert'   },
      { name: 'ReactJS',     icon: SiReact,      hex: '#0ea5e9', level: 'Expert'   },
      { name: 'NodeJS',      icon: SiNodedotjs,  hex: '#339933', level: 'Advanced' },
      { name: 'Flask',       icon: SiFlask,      hex: '#475569', level: 'Advanced' },
      { name: 'Next.js',     icon: SiNextdotjs,  hex: '#475569', level: 'Advanced' },
      { name: 'FastAPI',     icon: SiFastapi,    hex: '#009688', level: 'Advanced' },
    ],
  },
  {
    label: 'ML / AI & Data',
    accent: '#7c3aed',
    skills: [
      { name: 'Machine Learning',    icon: TbBrain,      hex: '#7c3aed', level: 'Advanced'      },
      { name: 'TensorFlow',          icon: SiTensorflow, hex: '#FF6F00', level: 'Advanced'      },
      { name: 'Pandas',              icon: SiPandas,     hex: '#150458', level: 'Advanced'      },
      { name: 'NumPy',               icon: SiNumpy,      hex: '#4DABCF', level: 'Advanced'      },
      { name: 'NLP',                 icon: TbBolt,       hex: '#7c3aed', level: 'Advanced'      },
      { name: 'LLM',                 icon: TbRobot,      hex: '#7c3aed', level: 'Advanced'      },
      { name: 'Agentic AI',          icon: TbChartDots,  hex: '#7c3aed', level: 'Intermediate'  },
      { name: 'Data Preprocessing',  icon: TbSettings,   hex: '#7c3aed', level: 'Advanced'      },
    ],
  },
  {
    label: 'Databases',
    accent: '#ea580c',
    skills: [
      { name: 'MySQL',   icon: SiMysql,   hex: '#4479A1', level: 'Advanced' },
      { name: 'MongoDB', icon: SiMongodb, hex: '#47A248', level: 'Advanced' },
    ],
  },
  {
    label: 'DevOps & Tools',
    accent: '#0284c7',
    skills: [
      { name: 'Git',      icon: SiGit,      hex: '#F05032', level: 'Expert'        },
      { name: 'GitHub',   icon: SiGithub,   hex: '#24292e', level: 'Expert'        },
      { name: 'Power BI', icon: MdBarChart, hex: '#ca8a04', level: 'Intermediate'  },
      { name: 'n8n',      icon: TbSettings, hex: '#ef6c00', level: 'Intermediate'  },
      { name: 'Docker',   icon: SiDocker,   hex: '#2496ED', level: 'Intermediate'  },
    ],
  },
];

// Level → badge style
const levelStyle = {
  Expert:       { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' },
  Advanced:     { bg: 'rgba(37, 99, 235, 0.15)', color: '#60a5fa' },
  Intermediate: { bg: 'rgba(255, 255, 255, 0.05)', color: '#cbd5e1' },
  Beginner:     { bg: 'rgba(255, 255, 255, 0.03)', color: '#94a3b8' },
};

const containerV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const cardV = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ padding: '5rem 0', background: '#0b0f19', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <h2 className="section-heading">Technical Skills</h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerV}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {categories.map(cat => (
            <motion.div
              key={cat.label}
              variants={cardV}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: 14,
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderLeft: `3px solid ${cat.accent}`,
                boxShadow: '0 1px 3px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.3)',
                overflow: 'hidden',
                transition: 'box-shadow 0.22s ease, transform 0.22s ease',
              }}
              whileHover={{
                y: -3,
                boxShadow: '0 6px 20px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.2)',
              }}
            >
              {/* Category header — clean, no gradient */}
              <div
                style={{
                  padding: '1rem 1.25rem 0.75rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: '#f8fafc',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {cat.label}
                </h3>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: cat.accent,
                    background: `${cat.accent}14`,
                    padding: '2px 8px',
                    borderRadius: 99,
                    letterSpacing: '0.03em',
                  }}
                >
                  {cat.skills.length} skills
                </span>
              </div>

              {/* Skill rows */}
              <div style={{ padding: '0.5rem 1rem 0.75rem' }}>
                {cat.skills.map((skill, i) => {
                  const Icon = skill.icon;
                  const ls   = levelStyle[skill.level] || levelStyle.Intermediate;
                  return (
                    <div
                      key={skill.name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '7px 8px',
                        borderRadius: 8,
                        marginBottom: i < cat.skills.length - 1 ? 2 : 0,
                        transition: 'background 0.14s',
                        cursor: 'default',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {/* Brand icon */}
                      <span style={{ fontSize: '1.1rem', color: skill.hex, flexShrink: 0, lineHeight: 1 }}>
                        <Icon />
                      </span>

                      {/* Skill name */}
                      <span style={{ flex: 1, fontSize: '0.855rem', fontWeight: 500, color: '#cbd5e1', letterSpacing: '-0.005em' }}>
                        {skill.name}
                      </span>

                      {/* Level badge */}
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 5,
                          background: ls.bg,
                          color: ls.color,
                          flexShrink: 0,
                          letterSpacing: '0.01em',
                        }}
                      >
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
