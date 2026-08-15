import forageCertImage from '../assets/certs/forage-1.png';
import azureCertImage from '../assets/certs/azure-1.png';

export type SkillCategory = 'All' | 'Languages' | 'AI & Data Science' | 'Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  detail: string;
  icon: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  category: 'AI & Data Science' | 'Machine Learning' | 'Data Analysis';
}

export interface CertificateItem {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
}

export const profile = {
  name: 'Kartik Saxena',
  title: 'Data Scientist & AI Developer',
  intro:
    'I build practical data-driven products, machine learning workflows, and software experiences that turn ideas into real-world solutions.',
  email: 'kartik.saxena.175@gmail.com',
  github: 'https://github.com/KART-GIT175',
  linkedin: 'https://www.linkedin.com/in/kartik-saxena-365b2b29a/',
  resume: '#',
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const aboutHighlights = [
  {
    title: 'Machine Learning',
    description: 'Model-building, feature engineering, and predictive analytics workflows.',
  },
  {
    title: 'Data Science',
    description: 'Exploratory analysis, visualization, and turning raw datasets into insights.',
  },
  {
    title: 'Development',
    description: 'Problem solving through clean code, product thinking, and practical implementation.',
  },
];

export const skills: SkillItem[] = [
  { name: 'Python', category: 'Languages', detail: 'Core language', icon: 'PY' },
  { name: 'Java', category: 'Languages', detail: 'Application logic', icon: 'JA' },
  { name: 'C', category: 'Languages', detail: 'Systems & algorithms', icon: 'C' },
  { name: 'JavaScript', category: 'Languages', detail: 'Frontend logic', icon: 'JS' },
  { name: 'SQL', category: 'Languages', detail: 'Data querying', icon: 'SQL' },
  { name: 'Machine Learning', category: 'AI & Data Science', detail: 'Modeling', icon: 'ML' },
  { name: 'Data Analysis', category: 'AI & Data Science', detail: 'Insight generation', icon: 'DA' },
  { name: 'Data Visualization', category: 'AI & Data Science', detail: 'Charts & reporting', icon: 'DV' },
  { name: 'Pandas', category: 'AI & Data Science', detail: 'Data wrangling', icon: 'PD' },
  { name: 'NumPy', category: 'AI & Data Science', detail: 'Numerical computing', icon: 'NP' },
  { name: 'Matplotlib', category: 'AI & Data Science', detail: 'Plots', icon: 'MP' },
  { name: 'Scikit-learn', category: 'AI & Data Science', detail: 'Predictive models', icon: 'SK' },
  { name: 'Git & GitHub', category: 'Tools', detail: 'Version control', icon: 'GH' },
  { name: 'VS Code', category: 'Tools', detail: 'Development', icon: 'VS' },
  { name: 'Jupyter', category: 'Tools', detail: 'Notebook workflows', icon: 'JP' },
  { name: 'Streamlit', category: 'Tools', detail: 'Interactive apps', icon: 'ST' },
];

export const projects: ProjectItem[] = [
  {
    name: 'AI-TUTOR',
    description:
      'An AI-powered tutor built with Python and a Groq-backed API flow to answer questions and explain concepts through a lightweight app interface.',
    tech: ['Python', 'Groq API', 'dotenv', 'Jupyter'],
    features: [
      'Question answering and concept explanation',
      'Simple app entry point for local execution',
      'Environment-based API configuration',
      'Practical AI application workflow',
    ],
    githubUrl: 'https://github.com/KART-GIT175/AI-TUTOR',
    category: 'AI & Data Science',
  },
  {
    name: 'Heart-Stroke-Prediction',
    description:
      'A machine learning project that loads a trained classifier and health metrics to predict cardiovascular risk using a structured data pipeline.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Jupyter'],
    features: [
      'Input-based risk prediction interface',
      'Preprocessing and feature normalization',
      'Saved model and scaler pipeline',
      'Clinical decision support workflow',
    ],
    githubUrl: 'https://github.com/KART-GIT175/Heart-Stroke-Prediction',
    category: 'Machine Learning',
  },
];

export const certifications: CertificateItem[] = [
  {
    name: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'May 23rd, 2026',
    credentialId: 'b8k4Jvzy77JcuA3Qq',
    credentialUrl: 'https://www.theforage.com/',
    image: forageCertImage,
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'May 19, 2026',
    credentialId: 'w6Sua-48EN',
    credentialUrl: 'https://verify.certiport.com/',
    image: azureCertImage,
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'GLA University, Mathura',
    period: 'Currently pursuing',
    description: 'Focus on computer science fundamentals, AI, and data-driven problem solving.',
  },
];

export const terminalCommands = {
  help: 'Available commands: help, whoami, skills, projects, education, contact, github, linkedin',
  whoami: 'Kartik Saxena — Data Scientist & AI Developer building practical machine learning and software solutions.',
  skills: 'Python, Java, C, JavaScript, SQL, Machine Learning, Data Analysis, Visualization, Git, Jupyter, Streamlit',
  projects: 'AI-TUTOR | Heart-Stroke-Prediction',
  education: 'B.Tech in Computer Science and Engineering — GLA University, Mathura',
  contact: 'Email: kartik.saxena.175@gmail.com | GitHub: https://github.com/KART-GIT175 | LinkedIn: https://www.linkedin.com/in/kartik-saxena-365b2b29a/',
  github: 'https://github.com/KART-GIT175',
  linkedin: 'https://www.linkedin.com/in/kartik-saxena-365b2b29a/',
};
