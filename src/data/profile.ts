export const profile = {
  name: 'Junior Gutiérrez',
  fullName: 'José Luis Junior Gutiérrez Agüero',
  role: 'Software Engineer',
  location: 'Asunción, Paraguay',
  email: 'juniorgutierrez2000py@gmail.com',
  github: 'https://github.com/jg2kpy',
  linkedin: 'https://www.linkedin.com/in/jose-luis-junior-gutierrez-aguero/',
  x: 'https://twitter.com/jg2kpy',
  course: 'https://www.youtube.com/playlist?list=PLK-8Y1zDePRk',
  thesis: 'https://github.com/jg2kpy/tfg',
} as const;

export const experience = [
  {
    date: '2024 — Present', title: 'Backend Engineer · Semi-Senior', organization: 'eTica S.A. / Eko',
    description: 'Developing and maintaining backend services for Banco Familiar’s digital banking application.',
    details: [
      'Java and Spring Boot REST APIs, scheduled processes and core banking integrations.',
      'Oracle SQL optimization, transactional consistency and production support.',
      'Integration with Bancard debit card services and AWS S3.',
    ], tags: ['Java', 'Spring Boot', 'Oracle', 'AWS'],
  },
  {
    date: 'Jul 2026', title: 'Java Backend Development Instructor', organization: 'Facultad Politécnica · UNA',
    description: 'Designed and delivered a 10-class introductory course on Java, backend development and REST APIs, combining theory and hands-on practice.',
    details: [], tags: ['Teaching', 'Java', 'REST APIs'], link: profile.course,
  },
  {
    date: 'Summer 2016–17', title: 'IT Intern', organization: 'ITAIPU Paraguay',
    description: 'IT internship during technical high school, gaining experience in computer maintenance, technical support and an office environment.',
    details: [], tags: ['IT Support'],
  },
];

export const education = [
  {
    date: 'Oct — Dec 2026', title: 'Diploma in Applied Artificial Intelligence and Data Science', organization: 'Universidad Nacional de Asunción',
    description: 'Intensive coursework in supervised and unsupervised learning, deep learning, and data science.',
  },
  {
    date: '2019 — 2025', title: 'Ingeniería en Informática', organization: 'Facultad Politécnica · Universidad Nacional de Asunción',
    description: 'University degree in computing and software engineering. GPA: 4.49/5. Graduated in December 2025; formal commencement in September 2026.',
  },
  {
    date: 'Aug — Dec 2023', title: 'International Academic Exchange', organization: 'Wichita State University · Kansas, USA',
    description: 'Scholarship-supported semester through BECAL, the Paraguay–Kansas Committee and Wichita State University. Coursework in cybersecurity, entrepreneurship and agile software development.',
  },
];

export const projects = [
  {
    title: 'Hybrid Recommender System', status: 'Undergraduate research', description: 'A hybrid approach combining collaborative filtering, content-based techniques and multi-objective evolutionary optimization.',
    tags: ['Python', 'NumPy', 'Pandas', 'Pymoo'], href: profile.thesis, link: 'Source code',
  },
  {
    title: 'BankSim', status: 'Concept', description: 'Full-stack banking simulator concept, exploring financial operations and backend architecture, with planned LLM/RAG integration.',
    tags: ['Java', 'Angular', 'Flutter', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Monitoring The Situation', status: 'Personal project', description: 'News aggregation and event monitoring dashboard with AI-powered summaries.',
    tags: ['Dashboard', 'Generative AI'],
  },
  {
    title: 'Arena Shooter Multiplayer', status: 'In development', description: 'Multiplayer arena shooter with multiple character classes, built with the Godot game engine.',
    tags: ['Godot', 'Game development'],
  },
];

export const events = [
  {date: 'Nov 2026', title: 'IBERAMIA 2026', place: 'Universidad Nacional de Asunción · Paraguay', description: 'Presented the recommender-system research at a workshop on evolutionary algorithms.', type: 'Research talk'},
  {date: 'Oct 2026', title: 'Latinoware 2026', place: 'Foz do Iguaçu · Brazil', description: 'Participated in the open-source software conference and exchanged experiences with the free software community.', type: 'Conference'},
  {date: 'Sep 2026', title: 'AI Tinkerers Hackathon', place: 'FP-UNA · Paraguay', description: 'Participated in a hackathon focused on applied artificial intelligence.', type: 'Hackathon'},
  {date: 'Aug 2026', title: '55 JAIIO · Argentine Symposium on Artificial Intelligence', place: 'UTN La Plata · Argentina', description: 'Presented the undergraduate research to the scientific community.', type: 'Research talk'},
  {date: 'Dec 2025', title: 'Undergraduate thesis defense', place: 'FP-UNA · Paraguay', description: 'Defended the thesis under the supervision of D.Sc. Christian von Lücken.', type: 'Research'},
];

export const skills = [
  {title: 'Backend & languages', items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Python', 'C', 'JavaScript', 'TypeScript']},
  {title: 'Data & infrastructure', items: ['Oracle Database', 'SQL', 'AWS', 'Linux', 'Docker', 'Git']},
  {title: 'AI & research', items: ['Machine Learning', 'Deep Learning', 'Recommender Systems', 'Evolutionary Algorithms', 'Claude Code', 'LLMs', 'RAG', 'MCP', 'Agentic Coding', 'Agent Orchestration']},
  {title: 'Web & engineering', items: ['Angular', 'Django', 'Design Patterns', 'Distributed Systems', 'Software Testing', 'Cybersecurity']},
];
