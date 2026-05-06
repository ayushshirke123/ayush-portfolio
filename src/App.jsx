import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ExternalLink, Code2, Database, Terminal, BookOpen, Award, Briefcase, ArrowRight, MapPin, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

// Enhanced Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
  exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } }
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};

// Project Data
const projects = [
  {
    title: "CodeRunner Pro",
    desc: "Browser-based execution environment supported by a highly secure backend API. Engineered to compile and execute multi-language code blocks safely.",
    tags: ["Node.js", "Express", "REST APIs", "Judge0 API"],
    link: "https://github.com/ayushshirke123/coderunner"
  },
  {
    title: "GoFood",
    desc: "A comprehensive food delivery solution featuring user authentication, state-managed cart functionality, and secure order processing workflows.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://github.com/ayushshirke123/GoFood"
  },
  {
    title: "AI Resume Builder",
    desc: "Intelligent resume creation platform using modern web technologies. containerized with Docker for seamless deployment.",
    tags: ["React", "Vite", "TypeScript", "Docker"],
    link: "https://github.com/ayushshirke123/ai-resume"
  },
  {
    title: "QuizRush (AptiBattle)",
    desc: "Interactive aptitude assessment platform with real-time scoring. Built with a scalable frontend architecture.",
    tags: ["Angular", "TypeScript", "Node.js"],
    link: "https://github.com/ayushshirke123/QuizRush"
  },
  {
    title: "Health Compass",
    desc: "Healthcare management and tracking application designed to provide users with intuitive health insights and monitoring.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/ayushshirke123/health-compass"
  }
];

function App() {
  const [imgError, setImgError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app-container">
      <div className="ambient-glow"></div>

      {/* Contact Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="modal-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              className="modal-content"
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
              
              <h2 className="heading-2" style={{ marginBottom: '0.5rem' }}>Let's Connect</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                Fill out the form below and I'll get back to you directly.
              </p>

              <form action="https://formsubmit.co/ayushshirke123@gmail.com" method="POST">
                {/* Honey pot and config for formsubmit.co */}
                <input type="hidden" name="_captcha" value="false" />
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <input type="hidden" name="_subject" value="New message from your Portfolio!" />
                <input type="hidden" name="_template" value="box" />
                
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" className="form-input" placeholder="Your Name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" className="form-input" placeholder="you@example.com" required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" className="form-input" placeholder="+91 XXXXX XXXXX" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" className="form-input" placeholder="I'd like to connect regarding a work opportunity..." required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                  Send Message
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ padding: '2rem 0', position: 'absolute', width: '100%', top: 0, zIndex: 10 }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="mono" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>ayush_shirke<span style={{color: 'var(--primary)'}}>.dev</span></div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <motion.a whileHover={{ scale: 1.1, color: '#fff' }} href="https://www.linkedin.com/in/ayush-shirke-b06366298/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></motion.a>
            <motion.a whileHover={{ scale: 1.1, color: '#fff' }} href="https://github.com/ayushshirke123" target="_blank" rel="noopener noreferrer"><FaGithub size={20} /></motion.a>
            <motion.a whileHover={{ scale: 1.1, color: '#FFA116' }} href="https://leetcode.com/u/ayushshirke123/" target="_blank" rel="noopener noreferrer"><SiLeetcode size={20} /></motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="section" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', paddingTop: '120px', borderBottom: 'none' }}>
        <div className="container">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            style={{ maxWidth: '800px' }}
          >
            <motion.div variants={fadeUp} style={{ marginBottom: '2rem' }}>
              <motion.div 
                className="avatar-container"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {!imgError ? (
                  <img 
                    src="/profile.jpg" 
                    alt="Ayush Shirke" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span className="avatar-initials">AS</span>
                )}
              </motion.div>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="heading-1 text-gradient">
              Full-Stack Developer.
            </motion.h1>
            
            <motion.p variants={fadeUp} style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
              I am Ayush Shirke, building scalable web applications and high-performance backends. I focus on writing robust code and solving complex algorithmic challenges.
            </motion.p>
            
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                onClick={() => setIsModalOpen(true)} 
                className="btn btn-primary"
              >
                Get in touch <ArrowRight size={16} />
              </motion.button>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#projects" className="btn btn-secondary">
                View Work
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* DSA & Problem Solving */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={scaleUp}
            className="card"
            style={{ background: 'linear-gradient(145deg, #111 0%, #0a0a0a 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}
          >
            <div>
              <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><SiLeetcode color="#FFA116" /> Problem Solving Focus</h3>
              <p style={{ color: 'var(--text-muted)' }}>Solved over 250+ Data Structures & Algorithms challenges on LeetCode.</p>
            </div>
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: '#1a1a1a' }} whileTap={{ scale: 0.95 }}
              href="https://leetcode.com/u/ayushshirke123/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ borderColor: '#333' }}
            >
              View Profile <ExternalLink size={16} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="heading-2"
          >
            <Code2 size={24} color="var(--text-muted)" /> Selected Projects
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-2"
          >
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                variants={fadeUp}
                whileHover={{ y: -8, borderColor: '#555', transition: { duration: 0.2 } }}
                className="card" style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ flex: 1 }}>
                  <h3 className="heading-3" style={{ marginBottom: '1rem' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                    {project.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                    {project.tags.map((tag, i) => (
                      <span key={i} className="badge">{tag}</span>
                    ))}
                  </div>
                </div>
                <motion.a 
                  whileHover={{ backgroundColor: 'var(--bg-subtle)' }}
                  href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ width: 'fit-content' }}
                >
                  <FaGithub size={16} /> Repository
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="heading-2"
          >
            <Briefcase size={24} color="var(--text-muted)" /> Experience
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <motion.div variants={fadeUp} whileHover={{ x: 5 }} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 className="heading-3">Web Application Development Intern</h3>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>EdTech Society, IIT Bombay (Remote)</div>
                </div>
                <div className="mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Dec 2024 — Jan 2025</div>
              </div>
              <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>Engineered 'AptiBattle' utilizing Angular and Node.js with scalable RESTful API architecture.</li>
                <li>Architected the MongoDB database schema and integrated Firebase Authentication for secure access control.</li>
                <li>Optimized backend performance and improved UI responsiveness across devices.</li>
                <li>Operated within an Agile team environment, maintaining version control via Git and deploying CI/CD via Render.</li>
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} whileHover={{ x: 5 }} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 className="heading-3">Freelance Full-Stack Developer</h3>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Self-Employed</div>
                </div>
                <div className="mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>2023 — Present</div>
              </div>
              <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>Designed and developed bespoke web solutions for local businesses using React and Node.js.</li>
                <li>Implemented SEO best practices and performance optimizations, resulting in faster load times.</li>
                <li>Translated complex client requirements into intuitive, user-friendly digital interfaces.</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills & Education Grid */}
      <section className="section">
        <div className="container grid grid-cols-2">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-2"><Terminal size={24} color="var(--text-muted)" /> Tech Stack</h2>
            <motion.div whileHover={{ y: -5 }} className="card" style={{ height: 'calc(100% - 4rem)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>// LANGUAGES</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge">JavaScript (ES6+)</span>
                  <span className="badge">TypeScript</span>
                  <span className="badge">Java</span>
                  <span className="badge">C/C++</span>
                  <span className="badge">Python</span>
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>// FRONTEND</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge">React.js</span>
                  <span className="badge">Angular</span>
                  <span className="badge">Redux</span>
                  <span className="badge">HTML5/CSS3</span>
                  <span className="badge">TailwindCSS</span>
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>// BACKEND & DB</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge">Node.js</span>
                  <span className="badge">Express.js</span>
                  <span className="badge">REST APIs</span>
                  <span className="badge">MongoDB</span>
                  <span className="badge">MySQL</span>
                  <span className="badge">Firebase</span>
                </div>
              </div>
              <div>
                <div className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>// TOOLS & DEVOPS</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge">Git & GitHub</span>
                  <span className="badge">Docker</span>
                  <span className="badge">Postman</span>
                  <span className="badge">Vercel</span>
                  <span className="badge">Render</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-2"><BookOpen size={24} color="var(--text-muted)" /> Background</h2>
            <motion.div whileHover={{ y: -5 }} className="card" style={{ height: 'calc(100% - 4rem)' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 className="heading-3" style={{ fontSize: '1.1rem' }}>B.Tech in Electronics & Telecommunication</h3>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>D. Y. Patil College of Engineering, Kolhapur</div>
                <div className="mono" style={{ fontSize: '0.8rem', color: '#666' }}>2022 — 2026 • 7.5 CGPA</div>
              </div>
              
              <div>
                <div className="mono" style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.85rem' }}>// KEY ACHIEVEMENTS</div>
                <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem' }}>
                  <li>Secured <strong>2nd Prize</strong> in Web Application Development Competition.</li>
                  <li>Achieved <strong>2nd Rank</strong> in Capstone Project Evaluation.</li>
                  <li>Published research paper on <strong>5G Network Security</strong> mechanisms.</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section" style={{ borderBottom: 'none', paddingBottom: '4rem' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
            className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}
          >
            <h2 className="heading-1" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Let's build something.</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2rem' }}>
              I'm actively looking for a Software Developer role where I can contribute my problem-solving skills and full-stack expertise to a dynamic team.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                onClick={() => setIsModalOpen(true)} 
                className="btn btn-primary"
              >
                <Mail size={16} /> Email Me
              </motion.button>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://www.linkedin.com/in/ayush-shirke-b06366298/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <FaLinkedin size={16} /> LinkedIn
              </motion.a>
            </div>
            
            <div style={{ marginTop: '3rem', color: '#555', fontSize: '0.85rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} /> Kolhapur, Maharashtra • Available Worldwide
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
