import './App.css'
import { useState, useEffect } from "react";

function SakuraPetal({ style }) {
  return (
    <svg className="petal" viewBox="0 0 24 24" style={style}>
      <path
        d="M12 2
           C14 6, 20 6, 20 10
           C20 14, 16 16, 12 22
           C8 16, 4 14, 4 10
           C4 6, 10 6, 12 2Z"
        fill="var(--petal-color)"
      />
    </svg>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 30 }).map(() => {
    const depth = Math.random(); // 0 = back, 1 = front

    const scale = 0.6 + depth * 0.8;
    const opacity = 0.4 + depth * 0.6;
    const blur = depth < 0.4 ? 2 : depth < 0.7 ? 1 : 0;
    const duration = 12 - depth * 4 + Math.random() * 3;

    const dir = Math.random() > 0.5 ? 1 : -1;   // left or right
    const sway = 20 + Math.random() * 40;       // horizontal drift amount
    const colors = [
      '#f7c6d9', // pale pink
      '#f4a7c0', // soft sakura
      '#f08bb4', // medium pink
      '#e26aa5', // darker pink
      '#ffd1dc', // light blush
    ];

    return {
    left: Math.random() * 100 + "vw",

    '--fall-duration': duration + 's',
    '--fall-delay': Math.random() * 6 + 's',

    '--drift-x': (Math.random() * 160 - 80) + 'px',      // horizontal movement
    '--drift-rot': (Math.random() * 360 - 180) + 'deg',  // end rotation
    '--tilt': (8 + Math.random() * 12) + 'deg',

    '--scale': scale,
    '--petal-color': colors[Math.floor(Math.random() * colors.length)],

    transform: `rotate(${Math.random() * 360}deg)`,
    opacity: opacity,
    filter: `blur(${blur}px)`,
    zIndex: Math.floor(depth * 10),
    };
  });

    setPetals(generated);
  }, []);

  return (
    <>
      {/* GATE OVERLAY */}
      {showOverlay && (
        <div className={`overlay ${entered ? "overlay-exit" : ""}`}>
          {petals.map((style, i) => (
            <SakuraPetal key={i} style={style} />
          ))}

          <h1 className="overlay-title">Welcome</h1>
          <button
            className="enter-button"
            onClick={() => {
              setEntered(true);
              setTimeout(() => setShowOverlay(false), 800); // match CSS duration
            }}
          >
            Enter
          </button>
        </div>
      )}

      {/* REAL SITE */}
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="container">
        <section className="section hero" id="home">
          <div className="hero-content">
            <p className="hero-eyebrow">Lehigh University • Accounting</p>

            <h1>Hi, I’m Jackie</h1>

            <h2>
              I turn financial data into accurate, audit-ready reporting and
              efficient systems.
            </h2>

            <div className="hero-cta">
              <a href="#about" className="hero-btn primary">About me</a>
              <a href="/resume.pdf" className="hero-btn ghost" target="_blank">Resume</a>
            </div>
          <div className="scroll-indicator">↓</div>
        </div>
        </section>

        <section id="about" className="section about">
          <div className="about-wrapper">

            <div className="about-text">
              <h2>About Me</h2>
              <p>
                Accounting student at Lehigh University with hands-on experience in
                financial reporting, audit readiness, and month-end close. I’ve worked
                with fixed asset rollforwards, internal controls, and D365 systems,
                focusing on accuracy, compliance, and process efficiency.
              </p>

              <p>
                As Treasurer and co-founder of TechCraft, I manage budgets, run internal
                audits, and coordinate funding across departments. I’m especially
                interested in how technology and analytics improve accounting workflows.
              </p>
            </div>

            <div className="about-cards">
              <div className="about-card">
                <h3>Experience</h3>
                <p>Advertising Specialty Institute</p>
                <span>Accounting Intern</span>
              </div>

              <div className="about-card">
                <h3>Tools</h3>
                <p>D365 · Excel · Power BI</p>
              </div>

              <div className="about-card">
                <h3>Focus</h3>
                <p>Audit · Financial Reporting · Controls</p>
              </div>
            </div>
          </div>
      </section>


        <section id="projects" className="section" style={{ background: '#222' }}>
          Projects
        </section>

        <section id="contact" className="section contact">
          <div className="contact-content">
            <h2>Contact</h2>

            <p className="contact-text">
              Let’s connect — whether it’s opportunities, collaboration, or just a conversation.
            </p>

            <div className="contact-links">
              <a href="mailto:youjackie3@gmail.com" className="contact-link">
                youjackie3@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                LinkedIn
              </a>
            </div>
          </div>
      </section>

      </div>
    </>
  );
}
