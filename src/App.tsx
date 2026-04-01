import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Starfield } from './components/ui/starfield-1';
import { 
  Code2, 
  Terminal, 
  Cpu, 
  BrainCircuit, 
  Layers, 
  GitBranch, 
  Github, 
  Linkedin, 
  Mail,
  Menu,
  X,
  Rocket
} from 'lucide-react';

// --- Components ---

const Nebula = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 5000], [0, 500]);
  
  const colors = [
    'rgba(138, 43, 226, 0.3)', // Purple
    'rgba(0, 0, 255, 0.2)',    // Blue
    'rgba(255, 0, 255, 0.2)',  // Magenta
    'rgba(0, 255, 255, 0.15)'  // Cyan
  ];

  return (
    <motion.div className="nebula-container" style={{ y }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const size = 300 + Math.random() * 400;
        return (
          <div
            key={i}
            className="nebula-cloud"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle, ${colors[i % colors.length]} 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${20 + Math.random() * 20}s`,
              animationDelay: `${-Math.random() * 20}s`
            }}
          />
        );
      })}
    </motion.div>
  );
};

const TypingEffect = () => {
  const phrases = ["Web Developer", "UI/UX Specialist", "Machine Learning Enthusiast"];
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        setText(currentPhrase.substring(0, text.length - 1));
        setSpeed(50);
      } else {
        setText(currentPhrase.substring(0, text.length + 1));
        setSpeed(100);
      }

      if (!isDeleting && text === currentPhrase) {
        setIsDeleting(true);
        setSpeed(2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setSpeed(500);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, speed]);

  return <span className="typing-text">{text}</span>;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="logo"></div>
      
      <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.id}>
            <a 
              href={link.href} 
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      <div className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </div>
    </nav>
  );
};

interface CircularProgressProps {
  percentage: number;
  icon: React.ReactNode;
  name: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ percentage, icon, name }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div 
      className="skill-item-container"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      <div className="relative w-32 h-32 flex items-center justify-center group">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="64"
            cy="64"
            r={radius}
            stroke="url(#skill-gradient)"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="skill-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-blue)" />
              <stop offset="100%" stopColor="var(--accent-purple)" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Icon and Percentage Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="skill-icon text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <span className="text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {percentage}%
          </span>
        </div>
      </div>
      <h3 className="mt-4 text-sm font-medium text-center text-secondary">{name}</h3>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="app-container">
      <div className="background-container">
        <Starfield quantity={1000} speed={0.5} />
        <Nebula />
      </div>
      <Navbar />

      <main>
        {/* Hero */}
        <section id="home" className="hero">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hero-content"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="greeting-text"
            >
              Hello, I'm
            </motion.span>
            <h1>PREM KUMAR</h1>
            <p>I am a <TypingEffect /></p>
            <motion.a 
              href="#about" 
              className="btn-explore"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Universe
            </motion.a>
          </motion.div>
        </section>

        {/* About */}
        <section id="about">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <motion.div 
            className="about-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p>I'm a Computer Science Engineering student with a deep passion for building digital experiences. My core interests lie in Web Development and UI/UX Designing, where I blend technical logic with creative aesthetics.</p>
            <p>Beyond the web, I'm actively exploring the frontiers of Machine Learning and Artificial Intelligence. As a creative problem solver, I thrive on tackling complex challenges and turning ideas into functional, user-centric solutions.</p>
          </motion.div>
        </section>

        {/* Skills */}
        <section id="skills">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            My Arsenal
          </motion.h2>
          <div className="skills-grid">
            {[
              { icon: <Code2 />, name: 'HTML & CSS', progress: 80 },
              { icon: <Terminal />, name: 'Python', progress: 80 },
              { icon: <Cpu />, name: 'C / C++', progress: 80 },
              { icon: <BrainCircuit />, name: 'Machine Learning', progress: 20 },
              { icon: <Layers />, name: 'UI/UX Design', progress: 75 },
              { icon: <GitBranch />, name: 'Git & GitHub', progress: 60 },
            ].map((skill, i) => (
              <CircularProgress 
                key={i}
                icon={skill.icon}
                name={skill.name}
                percentage={skill.progress}
              />
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            My Projects
          </motion.h2>
          <div className="projects-grid">
            {[
              { title: 'Project 1', desc: 'Yet to arrive', tech: ['Coming Soon'] },
              { title: 'Project 2', desc: 'Yet to arrive', tech: ['Coming Soon'] },
            ].map((p, i) => (
              <motion.div 
                key={i}
                className="project-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
              >
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Get In Touch
          </motion.h2>
          <div className="contact-container">
            {[
              { icon: <Github />, name: 'GitHub', link: 'https://github.com/premkumar74645-max' },
              { icon: <Linkedin />, name: 'LinkedIn', link: 'https://www.linkedin.com/in/prem-kumar-38a210383' },
              { icon: <Mail />, name: 'Email', link: 'mailto:premkumar63534@gmail.com' },
            ].map((c, i) => (
              <motion.a 
                key={i}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1, backgroundColor: '#fff', color: '#000' }}
                viewport={{ once: true }}
              >
                {c.icon}
                {c.name}
              </motion.a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Prem Kumar's Portfolio. Built with React & Motion.</p>
      </footer>
    </div>
  );
}
