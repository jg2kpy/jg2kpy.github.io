type TechIcon = { name: string; brand?: boolean };

const brands: Record<string, string> = {
  Java: 'java',
  'Spring Boot': 'spring',
  Oracle: 'oracle',
  'Oracle Database': 'oracle',
  AWS: 'aws',
  Linux: 'linux',
  Docker: 'docker',
  Git: 'git',
  Python: 'python',
  C: 'c',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  Angular: 'angular',
  Django: 'django',
  'Claude Code': 'claude',
  NumPy: 'numpy',
  Pandas: 'pandas',
  Flutter: 'flutter',
  PostgreSQL: 'postgresql',
  Godot: 'godot',
};

const concepts: Record<string, string> = {
  'REST APIs': 'code-xml',
  Microservices: 'network',
  SQL: 'database',
  'Machine Learning': 'brain-circuit',
  'Deep Learning': 'brain-circuit',
  'Generative AI': 'brain-circuit',
  'Recommender Systems': 'chart-no-axes-combined',
  'Evolutionary Algorithms': 'git-branch',
  Pymoo: 'chart-no-axes-combined',
  LLMs: 'bot',
  RAG: 'database',
  MCP: 'network',
  'Agentic Coding': 'terminal',
  'Agent Orchestration': 'network',
  'Design Patterns': 'code-xml',
  'Distributed Systems': 'network',
  'Software Testing': 'shield-check',
  Cybersecurity: 'shield-check',
  Teaching: 'book-open',
  'IT Support': 'cpu',
  Dashboard: 'chart-no-axes-combined',
  'Game development': 'gamepad-2',
};

export const techIcons: Record<string, TechIcon> = {
  ...Object.fromEntries(Object.entries(brands).map(([key, name]) => [key, { name, brand: true }])),
  ...Object.fromEntries(Object.entries(concepts).map(([key, name]) => [key, { name }])),
};
