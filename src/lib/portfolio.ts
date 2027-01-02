export const PERSON = {
  name: 'Dr. SK',
  title: 'Sr. AI Engineer',
  summary:
    'I build AI agents, RAG pipelines and the integrations that connect them to real systems. Software engineer since 2019, with a Doctor of Business Administration in information systems.',
};

export type Job = { role: string; org: string; place: string; dates: string };
/** Both lists run from the latest start to the oldest. */
export const JOBS: Job[] = [
  { role: 'Sr. AI Engineer', org: 'Global leading AI software company', place: 'USA, on-site', dates: 'Oct 2026 – Present' },
  { role: 'Founder & Principal AI Engineer', org: 'SK Creation, personal project', place: 'USA, remote', dates: 'Jan 2024 – Oct 2026' },
  { role: 'Software Engineer', org: 'Fortune Top 25, Fortune Global 50 company', place: 'USA, on-site', dates: 'May 2019 – Oct 2026' },
];
export const EARLIER: Job[] = [
  { role: 'IT Support Specialist', org: 'Experimax', place: 'USA', dates: 'Feb 2016 – Jan 2019' },
  { role: 'Guest Lecturer', org: 'Gyan Deep College', place: 'Nepal', dates: 'Mar 2012 – Sep 2013' },
  { role: 'Section Officer', org: 'Government of Nepal', place: 'Nepal', dates: 'May 2011 – Jun 2014' },
  { role: 'Lead Trainer and Motivational Speaker', org: 'Self-employed', place: 'Nepal', dates: 'Jul 2009 – May 2014' },
  { role: 'Mathematics Teacher', org: 'Janata Higher Secondary School', place: 'Nepal', dates: 'Aug 2008 – Mar 2011' },
];
export const EARLIER_NOTE = 'Leadership roles in education, including the supervision of 100+ schools in Nepal.';

export const CODE = [
  { name: 'talenovi-ai-coworker-v1', what: 'Local-first video studio: Claude Code directs, a Python pipeline handles generation, quality checks and budget' },
  { name: 'rag-pipeline-demo', what: 'RAG course in notebooks: hybrid search, access control, PII redaction and citations' },
  { name: 'sk-beta2.0', what: 'Hybrid RAG on Google Cloud with data loss prevention, Model Armor and adaptive routing' },
  { name: 'pilotmycareer-ai-backend', what: 'Multi-agent backend of Pilot My Career, with FastAPI and LangGraph' },
  { name: 'get-auction-list-api', what: 'AI assistant of Get Auction List, now AuctionPing: LangGraph chat, RAG and MCP tools' },
  { name: 'tech-ocean', what: 'AI learning studio in Streamlit, with a tutor and progress tracking' },
];

export const SKILLS: [string, string[]][] = [
  ['Languages and frameworks', ['Python', 'TypeScript', 'FastAPI', 'React', 'Next.js']],
  ['Models', ['Claude', 'Gemini', 'GPT', 'Grok']],
  ['Agents and data', ['LangGraph', 'LangChain', 'MCP', 'RAG', 'Postgres', 'Redis', 'Streamlit']],
  ['Azure', ['Azure OpenAI', 'AI Foundry', 'AI Search', 'Container Apps', 'AKS', 'Functions', 'Cosmos DB', 'Key Vault', 'Entra ID', 'Azure DevOps', 'Monitor']],
  ['Google Cloud', ['Vertex AI', 'ADK', 'Cloud Run', 'Vertex AI Search', 'Vector Search', 'Model Armor', 'Document AI', 'BigQuery', 'Cloud Trace', 'IAM and VPC-SC']],
  ['Delivery', ['Docker', 'Kubernetes', 'Streaming', 'Tool use']],
];

export const DEGREES = [
  { degree: 'Doctor of Business Administration', field: 'Information Systems and Enterprise Resource Management', school: 'California Intercontinental University' },
  { degree: 'Master’s', field: 'Management', school: 'Tribhuvan University, Nepal' },
  { degree: 'Bachelor’s', field: 'Mathematics', school: 'Tribhuvan University, Nepal' },
  { degree: 'Associate of Science', field: 'Computer Science', school: 'Houston Community College, Texas' },
];

export const CERTIFICATES: { name: string; by: string; image: string; href?: string }[] = [
  { name: 'Certified AI Scientist', by: 'USAII', image: '/CAIS.png', href: 'https://www.dgbadge.com/certified/member/5674936678' },
  { name: 'Professional Cloud Architect', by: 'Google Cloud', image: '/googleIcon.png' },
  { name: 'Azure Developer', by: 'Microsoft', image: '/developerIcon.png' },
  { name: 'Azure DevOps Engineer', by: 'Microsoft', image: '/devOpsIcon.jpg' },
  { name: 'Security+', by: 'CompTIA', image: '/securityIcon.png' },
  { name: 'Cybersecurity Analyst+', by: 'CompTIA', image: '/cysaIcon.png' },
  { name: 'Security Analytics Professional', by: 'CompTIA', image: '/csapIcon.png' },
  { name: 'Mental Health First Aid', by: 'National Council for Mental Wellbeing', image: '/MHFA.png' },
];

/** `short` goes on the spine when the title is too long for it. */
export type Book = { title: string; short?: string; hook: string; image: string; spine: string; onSpine: string; href: string };

/** AI engineering and security. */
export const BOOKS: Book[] = [
  { title: 'AI Forward Deployed Engineering', hook: 'The demo works. Now make it work for a real customer.', image: '/covers/ai-forward-deployed-engineering.webp', spine: '#c9dde1', onSpine: '#12151b', href: 'https://www.amazon.com/dp/B0HFDRCFGW' },
  { title: 'Load-Bearing AI Agents', hook: 'Agents are easy to demo. Hard to trust in production.', image: '/covers/load-bearing-ai-agents.webp', spine: '#04070f', onSpine: '#ffffff', href: 'https://www.amazon.com/dp/B0HX4MN6CJ' },
  { title: 'The AI-Powered Software Engineer', hook: 'AI writes the code. You still own it.', image: '/covers/ai-powered-software-engineer.webp', spine: '#e4e7ec', onSpine: '#12151b', href: 'https://www.amazon.com/dp/B0F5NSJJBH' },
  { title: 'Cybersecurity Interview Handbook', hook: 'Know your answer before they ask.', image: '/covers/cybersecurity-interview-handbook.webp', spine: '#0f1a2e', onSpine: '#ffffff', href: 'https://www.amazon.com/dp/B0F4NS4LK6' },
];

/** Emotions, midlife and self-compassion, below the four books above. */
export const LIFE_BOOKS: Book[] = [
  { title: 'Inside Midlife', hook: 'Rarely a crisis. A time of real change you can understand.', image: '/covers/inside-midlife.webp', spine: '#2e3955', onSpine: '#f1eadd', href: 'https://www.amazon.com/dp/B0HWQB29DW' },
  { title: 'Emotional Balance', hook: 'Pause. Understand what you feel. Then respond.', image: '/covers/emotional-balance.webp', spine: '#0b2326', onSpine: '#e6c684', href: 'https://www.amazon.com/dp/B0FW3FM8ZY' },
  { title: 'You Can Be Honest With Yourself Without Being Hard on Yourself', short: 'You Can Be Honest With Yourself', hook: 'Stop being your own harshest critic.', image: '/covers/you-can-be-honest-with-yourself.webp', spine: '#d8dccd', onSpine: '#6b4526', href: 'https://www.amazon.com/dp/B0HXHTSNQ4' },
];
