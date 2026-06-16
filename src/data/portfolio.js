// Central portfolio data — single source of truth
const portfolioData = {
  name: 'Prerana Suryawanshi',
  logo: 'Prerana',
  title: 'AI/ML Engineering Student | Researcher | Full Stack Developer',
  summary:
    'Dedicated AI/ML engineering student with a published research paper at ICCSAI 2025 and an internship at IIT Bombay. Proficient in Python, TensorFlow, Flask, and ReactJS with a CGPA of 9.15.',
  email: 'suryawanshiprerana107@gmail.com',
  phone: '+91-9325148929',
  location: 'Sangli, Maharashtra',
  linkedin: 'https://linkedin.com/in/prerana-suryawanshi-63276025a',
  github: 'https://github.com/Prerana1709',

  education: {
    degree: 'B.Tech in Computer Science (AI & ML)',
    college: 'D.Y. Patil College of Engineering and Technology, Kolhapur',
    university: 'Shivaji University, Kolhapur',
    period: '2022 – May 2026',
    cgpa: '9.15',
    coursework: [
      'Data Structures and Algorithms',
      'Cloud Computing',
      'Computer Networking',
      'Operating System',
      'Database Management',
    ],
  },

  skills: {
    'Programming': ['Python', 'C', 'C++', 'Java', 'SQL'],
    'Web & Frameworks': ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'NodeJS', 'Flask', 'Next.js', 'FastAPI'],
    'ML / AI & Data': ['Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'NLP', 'LLM', 'Agentic AI', 'Data Preprocessing'],
    'Databases': ['MySQL', 'MongoDB'],
    'DevOps & Tools': ['Git', 'GitHub', 'Power BI', 'n8n', 'Docker'],
  },

  experience: [
    {
      title: 'MERN Full Stack Intern',
      company: 'Orelse Private Limited',
      location: 'Remote',
      period: 'Jan 2026 – Present',
      badge: 'Current',
      points: [
        'Developed modules for Swastik Hospital Management System using React, Node.js, Express, MongoDB.',
        'Integrated AI-powered agents with n8n for task automation, notifications, and workflow orchestration.',
      ],
    },
    {
      title: 'Full Stack Developer Intern',
      company: 'IIT Bombay',
      location: 'Remote',
      period: 'Aug – Oct 2025',
      badge: 'IIT Bombay',
      points: [
        'Developed Pathfinder, an AI-based career guidance platform integrating student data for personalised recommendations.',
        'Built scalable backend APIs with Python (Flask), MongoDB, and NodeJS to improve data reliability.',
      ],
    },
    {
      title: 'Python Intern',
      company: 'Utkarsh Minds',
      location: 'Remote',
      period: 'Jul – Sept 2024',
      badge: 'Python',
      points: [
        'Developed and optimised Python-based solutions, improving efficiency and performance.',
      ],
    },
  ],

  projects: [
    {
      num: '01',
      name: 'Pathfinder — AI Career Guidance for Rural Students',
      tech: ['Python', 'Scikit-learn', 'Google API', 'ReactJS', 'NodeJS', 'MongoDB'],
      desc: 'Bilingual full-stack career guidance platform providing personalised recommendations, courses, and scholarships. Integrated ML models and REST APIs; improved user reach in rural Maharashtra.',
      github: 'https://github.com/Prerana1709',
    },
    {
      num: '02',
      name: 'Agentic AI HR Assistant',
      tech: ['Python', 'LangGraph', 'Google API', 'React', 'Flask'],
      desc: 'Agentic AI-powered HR Assistant handling employee queries, onboarding support, and document retrieval via multi-agent workflows. Integrated LangGraph and Google APIs with a React frontend.',
      github: 'https://github.com/Prerana1709',
    },
    {
      num: '03',
      name: 'Bhagavad-AI',
      tech: ['Python', 'HTML', 'CSS', 'Flask', 'Dialogflow'],
      desc: 'AI chatbot for translating Bhagavad Gita verses from Sanskrit to English. QA system for insights, NLP-based response generation using Dialogflow. Built with Django backend integration.',
      github: 'https://github.com/Prerana1709',
    },
  ],

  research: {
    title: 'Unveiling the Bhagavad Gita: AI-Powered Sanskrit Translation and Interactive Insights',
    authors: 'Prerana Suryawanshi et al.',
    year: '2025',
    venue: 'ICCSAI 2025 — Galgotias University, Greater Noida',
    abstract:
      'Presents an AI-powered system for translating Sanskrit verses from the Bhagavad Gita into English with contextual insights. Employs NLP techniques and Dialogflow for interactive Q&A, enabling broader accessibility of ancient scripture through modern AI.',
    tags: ['Published Paper', 'International Conference', 'Peer Reviewed'],
  },

  achievements: [
    {
      title: 'Research Paper — ICCSAI 2025',
      desc: '"Unveiling the Bhagavad Gita: AI-Powered Sanskrit Translation and Interactive Insights" accepted at ICCSAI 2025, Galgotias University.',
    },
    {
      title: 'Best Project Team Award',
      desc: 'Recognised for outstanding contribution in the Sanskrit Translation Project at D.Y. Patil College of Engineering and Technology.',
    },
    {
      title: 'Academic Excellence — 9.15 CGPA',
      desc: 'Maintaining top academic standing with 9.15 CGPA throughout B.Tech AI & ML programme.',
    },
  ],

  certifications: [
    { name: 'Machine Learning with Python',       issuer: 'Coursera' },
    { name: 'Python Essentials 1 & 2',            issuer: 'Cisco Networking Academy' },
    { name: 'Microsoft Gen-AI',                   issuer: 'LinkedIn Learning' },
    { name: 'Introduction to Cyber Security',     issuer: 'Cisco' },
  ],
};

export default portfolioData;
