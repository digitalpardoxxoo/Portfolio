import React, { useEffect, useState } from 'react';
import { Terminal, Shield, BookOpen, ExternalLink, Github, Linkedin, Mail, Code, Zap, Target } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { PresentationControls, Environment, Float, ContactShadows } from '@react-three/drei';
import { Analytics } from '@vercel/analytics/react';
import FlipperModel from './FlipperModel.jsx';
import MatrixBackground from './MatrixBackground.jsx';
import './index.css';

const HackerHat = ({ size = 20, color = "var(--accent)" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="breathing-glow"
  >
    <path d="M2 18h20" />
    <path d="M5 18l1-10h12l1 10" />
    <path d="M6 11h12" />
  </svg>
);

function App() {
  const [introSequence, setIntroSequence] = useState([]);
  const [showIntro, setShowIntro] = useState(true);
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    const lines = [
      "sysadmin@portfolio:~$ ./init_connection.sh",
      "[   OK   ] Bypassing mainframe firewall...",
      "[   OK   ] Establishing secure connection over port 443...",
      "[   OK   ] Decrypting user profile data...",
      "> STATUS: ACCESS GRANTED.",
      "Welcome, Raghav Mahajan."
    ];

    let i = 0;
    const lineInterval = setInterval(() => {
      if (i < lines.length) {
        setIntroSequence(prev => [...prev, lines[i]]);
        i++;
      } else {
        clearInterval(lineInterval);
        setTimeout(() => {
          setSlideUp(true);
          setTimeout(() => setShowIntro(false), 700);
        }, 1000);
      }
    }, 450);

    return () => clearInterval(lineInterval);
  }, []);

  return (
    <div className="app-container">
      <MatrixBackground />
      {showIntro && (
        <div className={`hacker-intro ${slideUp ? 'slide-up' : ''}`}>
          {introSequence.map((line, idx) => (
            <div key={idx} className={`hacker-line ${idx === introSequence.length - 1 ? 'intro-glitch' : ''}`}>
              {line}
            </div>
          ))}
          <div className="hacker-line typing-container">_</div>
        </div>
      )}


      {/* Navigation */}
      <header>
        <nav className="nav-content">
          <div className="logo breathing-glow" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HackerHat size={22} />
            <span style={{ letterSpacing: '2px' }}>RAGHAV</span>
          </div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Toolkit</a>
            <a href="#projects" className="nav-link">Operations</a>
            <a href="#experience" className="nav-link">Journey</a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div className="hero-subtitle breathing-glow">
              <span className="typing-container">&gt; initializing_profile...</span>
            </div>
            <h1 className="breathing-glow">I SECURE<br />WHAT<br /><span className="highlight">MATTERS.</span></h1>
            <h2 className="breathing-glow">Raghav Mahajan</h2>
            <p>
              I'm a 3rd-year B.Tech CSE student specializing in Cyber Security, focused on offensive security and infrastructure defense.
              My fundamental motto is to "learn until it breaks," constantly pushing boundaries to map and exploit vulnerabilities, while actively seeking a Summer 2026 cybersecurity internship.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <a href="#projects" className="btn-primary">
                <Code size={18} />
                View Operations
              </a>
            </div>
          </div>

          <div className="flipper-container">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
              <PresentationControls
                global={false}
                cursor={true}
                snap={true}
                speed={1.5}
                zoom={1}
                rotation={[0, 0.3, 0]}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 1.4, Math.PI / 2]}>
                <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                  <React.Suspense fallback={null}>
                    <FlipperModel />
                  </React.Suspense>
                </Float>
              </PresentationControls>
              <Environment preset="city" />
              <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            </Canvas>
          </div>
        </section>

        {/* About & Education */}
        <section id="about">
          <h2><BookOpen size={28} color="var(--accent)" /> 01. Academic Profile</h2>

          <div className="grid-about">
            <div className="info-card">
              <h3>B.Tech CSE (Cyber Security)</h3>
              <div className="mono highlight" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>3rd Year Student</div>
              <p>
                Specializing in Cyber Security. Dedicated to the field with deep seriousness and persistence, constantly pushing through complex technical challenges. Passionate about reverse engineering, penetration testing, and security tool development.
              </p>

              <h4 style={{ margin: '1.5rem 0 0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>Relevant Coursework</h4>
              <ul className="pill-container" style={{ listStyle: 'none' }}>
                <li className="skill-pill">Operating Systems</li>
                <li className="skill-pill">Network Security</li>
                <li className="skill-pill">Cryptography</li>
                <li className="skill-pill">Data Structures & Algos</li>
                <li className="skill-pill">Database Management</li>
                <li className="skill-pill">Computer Architecture</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Current Intel</h3>
              <ul className="status-list" style={{ marginTop: '1.5rem' }}>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
                  <span style={{ color: 'var(--text-primary)' }}>Full-time Student</span>
                </li>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>CGPA:</span>
                  <span className="highlight">7.5 / 10.0</span>
                </li>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>TryHackMe:</span>
                  <span className="highlight">Top 10%</span>
                </li>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>HackTheBox:</span>
                  <span style={{ color: 'var(--text-primary)' }}>Beginner</span>
                </li>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>PortSwigger:</span>
                  <span style={{ color: 'var(--text-primary)' }}>70+ Labs Done</span>
                </li>
                <li>
                  <span style={{ color: 'var(--text-secondary)' }}>PicoCTF:</span>
                  <span style={{ color: 'var(--text-primary)' }}>Occasional Challenges</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="experience">
          <h2><Zap size={28} color="var(--accent)" /> 02. Field Experience</h2>

          <div className="flowchart-container">
            <div className="flowchart-node">
              <div className="node-content">
                <h3>Forensics Intern</h3>
                <div className="node-date">Cyber Security Corporation | 3 Months</div>
                <div className="node-desc">
                  Conducted digital forensics investigations. Extracted and analyzed digital evidence using advanced tools like Autopsy and Magnet AXIOM to support incident response workflows.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <h2><Code size={28} color="var(--accent)" /> 03. Active Projects</h2>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <div className="project-top">Adaptive IDS Protection</div>
              <h3 className="project-title">Cyberflux-Sentinel</h3>
              <div className="project-desc">
                A dynamic intrusion detection system incorporating adaptive strategies to monitor and guard critical networks against emerging cyber threats. Built with scalability and rapid response in mind.
              </div>
              <div className="project-tech">
                <span>TypeScript</span>
                <span>Python</span>
                <span>Batchfile</span>
                <span>Shell</span>
                <span>JavaScript</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/digitalpardoxxoo/cyberflux-sentinel.git" target="_blank" rel="noopener noreferrer"><Github size={20} /> Repository</a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-top">Terminal Security Tool</div>
              <h3 className="project-title">Netscope</h3>
              <div className="project-desc">
                A terminal-based integrated fuzzer proxy and network scanner featuring a passive scanning mode. Aids in identifying vulnerabilities seamlessly during regular web navigation and network security testing.
              </div>
              <div className="project-tech">
                <span>Python</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/digitalpardoxxoo/Netscope.git" target="_blank" rel="noopener noreferrer"><Github size={20} /> Repository</a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div className="project-top">Monitoring & Surveillance</div>
              <h3 className="project-title">KeySentinel</h3>
              <div className="project-desc">
                An active stealth keylogging and feature monitoring tool designed for advanced system oversight. Features multi-vector data logging and surveillance capabilities for security auditing.
              </div>
              <div className="project-tech">
                <span>Python</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/digitalpardoxxoo/keySENITEL.git" target="_blank" rel="noopener noreferrer"><Github size={20} /> Repository</a>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <h2><Target size={28} color="var(--accent)" /> 04. Technical Arsenal</h2>

          <div className="skills-grid">
            <div className="skill-category info-card border-none">
              <h3><Terminal size={18} /> Languages</h3>
              <div className="pill-container">
                <span className="skill-pill">Python</span>
                <span className="skill-pill">React.js</span>
                <span className="skill-pill">JavaScript</span>
                <span className="skill-pill">Bash</span>
                <span className="skill-pill">PowerShell</span>
              </div>
            </div>

            <div className="skill-category info-card border-none">
              <h3><Shield size={18} /> Operating Systems</h3>
              <div className="pill-container">
                <span className="skill-pill">Windows</span>
                <span className="skill-pill">Kali Linux</span>
                <span className="skill-pill">Ubuntu</span>
              </div>
            </div>

            <div className="skill-category info-card border-none">
              <h3><Zap size={18} /> Tools</h3>
              <div className="pill-container">
                <span className="skill-pill">Burp Suite Pro</span>
                <span className="skill-pill">Nmap</span>
                <span className="skill-pill">Wireshark</span>
                <span className="skill-pill">SQLMap</span>
                <span className="skill-pill">GitCola</span>
                <span className="skill-pill">Metasploit</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer>
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{ justifyContent: 'center', marginBottom: '1rem', border: 'none' }}>
            <span>Let's Connect</span>
          </h2>
          <p style={{ maxWidth: '500px', margin: '0 auto 2rem' }}>
            I'm actively looking for a Summer 2026 cybersecurity internship.
            Whether you have an opening, a CTF challenge, or just want to chat about infosec, my inbox is open!
          </p>
        </div>

        <div className="social-links">
          <a href="https://github.com/digitalpardoxxoo" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={24} /></a>
          <a href="https://www.linkedin.com/in/raghav-mahajan-933572321" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={24} /></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mahajanraghav537@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email"><Mail size={24} /></a>
        </div>

        <div style={{ marginTop: '3rem', color: 'rgba(255,255,255,0.3)' }}>
          <p>© {new Date().getFullYear()} Cybersec Student. All systems operational.</p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}

export default App;
