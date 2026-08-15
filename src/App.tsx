import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  Terminal,
  X,
  Linkedin,
} from 'lucide-react';
import { aboutHighlights, certifications, education, navigation, profile, projects, skills, terminalCommands } from './data/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [activeSkill, setActiveSkill] = useState<'All' | 'Languages' | 'AI & Data Science' | 'Tools'>('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandInput, setCommandInput] = useState('help');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'kartik@portfolio:~$ help',
    'Available commands:',
    'help',
    'whoami',
    'skills',
    'projects',
    'education',
    'contact',
    'github',
    'linkedin',
  ]);

  const filteredSkills = useMemo(() => {
    if (activeSkill === 'All') return skills;
    return skills.filter((skill) => skill.category === activeSkill);
  }, [activeSkill]);

  const runTerminalCommand = (command: string) => {
    const key = command.trim().toLowerCase();
    const output = terminalCommands[key as keyof typeof terminalCommands] ?? 'Command not found. Try: help, whoami, skills, projects, education, contact, github, linkedin';

    setTerminalOutput((prev) => [
      ...prev,
      `kartik@portfolio:~$ ${command}`,
      ...(Array.isArray(output) ? output : [output]),
    ]);
    setCommandInput('');
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <nav className="nav container">
          <a href="#home" className="brand" aria-label="Kartik home">
            <span className="brand-mark">&lt;</span>
            <span>Kartik</span>
            <span className="brand-mark">/&gt;</span>
          </a>

          <div className="nav-links desktop-only">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions desktop-only">
            <a href={profile.github} target="_blank" rel="noreferrer" className="soft-button">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="primary-button small-button">
              LinkedIn
            </a>
          </div>

          <button className="menu-button mobile-only" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-menu container mobile-only">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="hero container">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.5 }}>
            <span className="eyebrow">
              <Sparkles size={14} /> Data Scientist & AI Developer
            </span>
            <h1>
              Hi, I’m <span>{profile.name}</span>
            </h1>
            <h2>Building data, intelligence, and product experiences.</h2>
            <p>{profile.intro}</p>

            <div className="cta-row">
              <a href="#projects" className="primary-button">
                View Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="soft-button">
                Contact Me
              </a>
            </div>

            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} /> Email
              </a>
            </div>
          </motion.div>

          <motion.div className="hero-panel" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
            <div className="panel-head">
              <span className="dot green" />
              <span className="dot amber" />
              <span className="dot red" />
              <span className="window-title">kartik-saxena.py</span>
            </div>
            <pre>
{`class KartikSaxena:
    def __init__(self):
        self.name = "Kartik Saxena"
        self.role = "Data Scientist & AI Developer"
        self.focus = ["Machine Learning", "Data Science", "Product Thinking"]
    def build(self):
        return "Problem solving with data and code."

profile = KartikSaxena()
print(profile.build())`}
            </pre>
            <div className="status-row">
              <span><span className="status-dot" /> Available for projects</span>
              <span>Python • ML • Data • Software</span>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Get to know me</span>
            <h3>About me</h3>
          </div>

          <div className="about-grid">
            <div className="about-intro card">
              <h4>Curiosity, consistency, and practical problem solving.</h4>
              <p>
                I’m Kartik Saxena, a developer and aspiring data science professional focused on building useful systems through machine learning, data analysis, and clean software engineering.
              </p>
              <p>
                My work revolves around understanding real-world problems, collecting meaningful signals from data, and delivering thoughtful solutions that can be used beyond a notebook or prototype.
              </p>
            </div>

            <div className="support-card-grid">
              {aboutHighlights.map((item) => (
                <div key={item.title} className="support-card card">
                  <div className="card-icon">
                    {item.title === 'Machine Learning' ? 'ML' : item.title === 'Data Science' ? 'DS' : 'DEV'}
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">My toolkit</span>
            <h3>Skills</h3>
          </div>

          <div className="filter-row">
            {(['All', 'Languages', 'AI & Data Science', 'Tools'] as const).map((category) => (
              <button
                key={category}
                className={activeSkill === category ? 'chip active' : 'chip'}
                onClick={() => setActiveSkill(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="skills-grid">
            {filteredSkills.map((skill) => (
              <motion.div key={skill.name} layout className="skill-card card" whileHover={{ y: -6 }}>
                <div className="skill-icon">{skill.icon}</div>
                <div>
                  <h4>{skill.name}</h4>
                  <p>{skill.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="certifications" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Verified credentials</span>
            <h3>Certifications</h3>
          </div>

          <div className="cert-grid">
            {certifications.map((certificate, index) => (
              <div key={`${certificate.name}-${index}`} className="certificate-card card">
                <div className="certificate-image placeholder">
                  {certificate.image ? <img src={certificate.image} alt={certificate.name} /> : 'Certificate'}
                </div>
                <div className="certificate-body">
                  <h4>{certificate.name}</h4>
                  <p><strong>Issuer:</strong> {certificate.issuer}</p>
                  <p><strong>Date:</strong> {certificate.date}</p>
                  {certificate.credentialId && <p><strong>Credential ID:</strong> {certificate.credentialId}</p>}
                  {certificate.credentialUrl ? (
                    <a href={certificate.credentialUrl} target="_blank" rel="noreferrer">
                      View credential <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="pending-note">Public LinkedIn certificate details are required to verify this entry.</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Academic background</span>
            <h3>Education</h3>
          </div>

          <div className="timeline">
            {education.map((item) => (
              <div key={item.degree} className="timeline-item card">
                <div className="timeline-badge">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.degree}</h4>
                  <p className="timeline-school">{item.school}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Selected work</span>
            <h3>Projects</h3>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card card">
                <div className="project-header">
                  <span className="project-tag">{project.category}</span>
                  <Code2 size={18} />
                </div>
                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="primary-button small-button">
                    GitHub
                  </a>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="soft-button small-button">
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Developer workflow</span>
            <h3>Terminal</h3>
          </div>

          <div className="terminal card">
            <div className="terminal-bar">
              <span className="dot green" />
              <span className="dot amber" />
              <span className="dot red" />
              <span className="terminal-title">kartik@portfolio</span>
            </div>
            <div className="terminal-body">
              {terminalOutput.map((line, index) => (
                <div key={`${line}-${index}`} className={line.startsWith('kartik@portfolio:~$') ? 'terminal-line command' : 'terminal-line'}>
                  {line}
                </div>
              ))}
              <div className="terminal-input-row">
                <span>kartik@portfolio:~$</span>
                <input
                  value={commandInput}
                  onChange={(event) => setCommandInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') runTerminalCommand(commandInput);
                  }}
                  placeholder="help"
                  aria-label="Terminal command"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section container">
          <div className="section-heading">
            <span className="eyebrow muted">Let’s connect</span>
            <h3>Contact</h3>
          </div>

          <div className="contact-card card">
            <div>
              <h4>{profile.name}</h4>
              <p>{profile.title}</p>
            </div>
            <div className="contact-list">
              <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noreferrer"><Briefcase size={16} /> Resume</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 {profile.name}. Built with React and TypeScript.</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
