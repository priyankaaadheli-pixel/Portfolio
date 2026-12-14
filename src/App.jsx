import { useEffect } from 'react';
import './styles.css';

function countUp(element, target, isDecimal, suffix) {
  const duration = 1400;
  const step = 16;
  const steps = duration / step;
  const increment = target / steps;
  let current = 0;
  const timer = window.setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      window.clearInterval(timer);
    }
    element.textContent = isDecimal
      ? (current / 100).toFixed(2)
      : Math.floor(current) + (suffix || '');
  }, step);
  return timer;
}

function App() {
  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const statsStrip = document.querySelector('.stats-strip');
    const countTimers = [];
    let statsObserver;
    if (statsStrip) {
      statsObserver = new IntersectionObserver(([entry], observer) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-count]').forEach((element) => {
            if (!element.dataset.counted) {
              element.dataset.counted = 'true';
              countTimers.push(countUp(
                element,
                Number.parseInt(element.dataset.count, 10),
                element.dataset.decimal === 'true',
                element.dataset.suffix || '',
              ));
            }
          });
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.3 });
      statsObserver.observe(statsStrip);
    }

    const nav = document.querySelector('nav');
    const handleScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const name = document.querySelector('.hero-title .name');
    let glitchInterval;
    const handleNameHover = () => {
      if (!name) return;
      window.clearInterval(glitchInterval);
      let iteration = 0;
      const chars = '01アイウエオ{}[]<>/\\|';
      const original = 'Priyanka Adheli.';
      glitchInterval = window.setInterval(() => {
        iteration += 1;
        if (iteration > 8) {
          name.textContent = original;
          window.clearInterval(glitchInterval);
          return;
        }
        name.textContent = [...original].map((character) =>
          Math.random() < 0.25 ? chars[Math.floor(Math.random() * chars.length)] : character,
        ).join('');
      }, 60);
    };
    name?.addEventListener('mouseenter', handleNameHover);

    return () => {
      revealObserver.disconnect();
      statsObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      name?.removeEventListener('mouseenter', handleNameHover);
      window.clearInterval(glitchInterval);
      countTimers.forEach(window.clearInterval);
    };
  }, []);

  return (
    <>
<div className="orb orb1"></div>
<div className="orb orb2"></div>
<div className="orb orb3"></div>

<nav>
  <div className="nav-brand">priyanka<span>.</span>dev</div>
  <div className="nav-links">
    <a href="#about">about</a>
    <a href="#projects">projects</a>
    <a href="#skills">skills</a>
    <a href="#education">education</a>
    <a href="#contact">contact</a>
  </div>
</nav>


<section id="about">
  <div className="hero-badge">
    <span className="dot-live"></span>
    &gt; open_to_work :: SDE roles @ MNCs
  </div>
  <h1 className="hero-title">
    <span className="hi">// hi there, I'm</span>
    <span className="name">Priyanka Adheli.<br /></span>
    <span className="role">Full-Stack Dev.</span>
  </h1>
  <p className="hero-sub">
    I build scalable, AI-powered web apps with <code>React</code>, <code>Node.js</code>, and <code>MongoDB</code>.
    Solved <code>500+</code> LeetCode problems. Passionate about clean architecture, system design, and shipping things that matter.
  </p>
  <div className="hero-ctas">
    <a href="#projects" className="btn-glow">$ view_projects →</a>
    <a href="mailto:priyanka.a.adheli@gmail.com" className="btn-ghost">$ contact_me</a>
  </div>

  <div className="terminal">
    <div className="terminal-bar">
      <span className="t-dot r"></span><span className="t-dot y"></span><span className="t-dot g"></span>
      <span className="terminal-title">priyanka@portfolio ~ </span>
    </div>
    <div className="terminal-body">
      <div className="t-line"><span className="t-prompt">❯</span><span className="t-cmd">cat about.json</span></div>
      <div className="t-out">{'{'}</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"name"</span>: <span className="t-val">"Priyanka Adheli"</span>,</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"role"</span>: <span className="t-val">"Full-Stack SDE"</span>,</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"location"</span>: <span className="t-val">"Solapur, Maharashtra"</span>,</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"stack"</span>: <span className="t-val">["React", "Node.js", "MongoDB", "Redis", "AI APIs"]</span>,</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"leetcode"</span>: <span className="t-val">"500+ solved"</span>,</div>
      <div className="t-out">&nbsp;&nbsp;<span className="t-key">"status"</span>: <span className="t-val">"open_to_work ✓"</span></div>
      <div className="t-out">{'}'}</div>
      <div className="t-line" style={{marginTop: '8px'}}><span className="t-prompt">❯</span><span className="t-cursor-inline"></span></div>
    </div>
  </div>

  <div className="stats-strip">
    <div className="stat"><div className="stat-num" data-count="3">0</div><div className="stat-label">projects_shipped</div></div>
    <div className="stat"><div className="stat-num" data-count="500" data-suffix="+">0</div><div className="stat-label">leetcode_solved</div></div>
    <div className="stat"><div className="stat-num" data-count="984" data-decimal="true">0</div><div className="stat-label">bca_gpa</div></div>
    <div className="stat"><div className="stat-num" data-count="2">0</div><div className="stat-label">hackathon_wins</div></div>
  </div>
</section>

<hr className="divider"/>


<section id="projects">
  <div className="sec-eyebrow reveal">projects</div>
  <div className="sec-title reveal reveal-delay-1">Things I've built.</div>
  <div className="sec-sub reveal reveal-delay-2">Production-grade applications with AI integrations, real-time features, and optimised backends.</div>

  <div className="projects-grid">
    <div className="proj-card reveal reveal-delay-1">
      <div className="proj-top">
        <div className="proj-icon">v1.0 · ai</div>
        <a href="https://autoprofile-frontend.onrender.com" target="_blank" rel="noreferrer" className="proj-ext">↗ live</a>
      </div>
      <div className="proj-name">AutoProfile</div>
      <div className="proj-desc">AI-powered resume builder with 4 templates, real-time preview, OpenAI-enhanced summaries, and intelligent PDF parsing to auto-populate fields. Reduces editing time by 60%.</div>
      <div className="proj-tags">
        <span className="tag">ReactJS</span><span className="tag">NodeJS</span><span className="tag">MongoDB</span><span className="tag">Redis</span><span className="tag">OpenAI API</span><span className="tag">JWT</span>
      </div>
    </div>

    
    <div className="proj-card reveal reveal-delay-2">
  <div className="proj-top">
    <div className="proj-icon">ml · ai</div>
    
  </div>
  <div className="proj-name">ADR Risk Prediction</div>
  <div className="proj-desc">ML-powered Adverse Drug Reaction prediction system for adolescent mental health using FDA FAERS data, achieving 95%+ prediction accuracy. Implemented 7-class classification using Random Forest, XGBoost, and LightGBM with 30+ engineered features and 15+ analytical operations to identify high-risk drug-patient combinations.</div>
  <div className="proj-tags">
    <span className="tag">Python</span><span className="tag">Machine Learning</span><span className="tag">Scikit-learn</span><span className="tag">XGBoost</span><span className="tag">LightGBM</span><span className="tag">Pandas</span><span className="tag">NumPy</span>
  </div>
</div>

    <div className="proj-card reveal reveal-delay-3">
      <div className="proj-top">
        <div className="proj-icon">v1.2 · oss</div>
        <a href="https://dsa-visualizer-27co.onrender.com" target="_blank" rel="noreferrer" className="proj-ext">↗ live</a>
      </div>
      <div className="proj-name">DSA View</div>
      <div className="proj-desc">Interactive algorithm visualizer for 6+ DSA concepts — sorting, stacks, queues, linked lists — with step-by-step animations and real-time Big-O indicators. 40% smoother rendering.</div>
      <div className="proj-tags">
        <span className="tag">ReactJS</span><span className="tag">Framer Motion</span><span className="tag">Context API</span><span className="tag">Tailwind CSS</span>
      </div>
    </div>
  </div>
</section>

<hr className="divider"/>


<section id="skills">
  <div className="sec-eyebrow reveal">skills</div>
  <div className="sec-title reveal reveal-delay-1">My toolkit.</div>
  <div className="sec-sub reveal reveal-delay-2">Full-stack proficiency built on strong CS fundamentals.</div>

  <div className="skills-grid">
    <div className="skill-card reveal reveal-delay-1">
      <div className="skill-cat">// languages</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>C++ (DSA)</div>
        <div className="skill-item"><span className="skill-arrow">→</span>JavaScript / TypeScript</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Java</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Python</div>
      </div>
    </div>
    <div className="skill-card reveal reveal-delay-2">
      <div className="skill-cat">// frontend</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>ReactJS, Vite</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Tailwind CSS, daisyUI</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Framer Motion</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Context API, Hooks</div>
      </div>
    </div>
    <div className="skill-card reveal reveal-delay-3">
      <div className="skill-cat">// backend</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>NodeJS, ExpressJS</div>
        <div className="skill-item"><span className="skill-arrow">→</span>REST APIs, Microservices</div>
        <div className="skill-item"><span className="skill-arrow">→</span>JWT Auth, Redis</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Cron Jobs</div>
      </div>
    </div>
    <div className="skill-card reveal reveal-delay-4">
      <div className="skill-cat">// ai & data</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>OpenAI GPT API</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Google Gemini API</div>
        <div className="skill-item"><span className="skill-arrow">→</span>MongoDB, MySQL</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Prompt Engineering</div>
      </div>
    </div>
    <div className="skill-card reveal reveal-delay-1">
      <div className="skill-cat">// tools</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>Git / GitHub</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Postman, VS Code</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Vercel</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Linux / Bash</div>
      </div>
    </div>
    <div className="skill-card reveal reveal-delay-2">
      <div className="skill-cat">// cs core</div>
      <div className="skill-items">
        <div className="skill-item"><span className="skill-arrow">→</span>DSA</div>
        <div className="skill-item"><span className="skill-arrow">→</span>OOP, DBMS, OS</div>
        <div className="skill-item"><span className="skill-arrow">→</span>Computer Networks</div>
        <div className="skill-item"><span className="skill-arrow">→</span>System Design</div>
      </div>
    </div>
  </div>
</section>

<hr className="divider"/>


<section id="education">
  <div className="sec-eyebrow reveal">education</div>
  <div className="sec-title reveal reveal-delay-1">Academic background.</div>
  <div className="sec-sub reveal reveal-delay-2">Computer science and data science foundation.</div>

  <div className="edu-timeline">
    <div className="edu-card reveal reveal-delay-1">
      <div className="edu-icon">MCA<br/>2027</div>
      <div>
        <div className="edu-deg">Master of Computer Applications</div>
        <div className="edu-school">MIT Vishwaprayag University, Solapur &nbsp;·&nbsp; Data Science Specialization</div>
        <div className="edu-meta">
          <span className="edu-year">Aug 2025 — Sept 2027</span>
        </div>
      </div>
    </div>
    <div className="edu-card reveal reveal-delay-2">
      <div className="edu-icon">BCA<br/>2025</div>
      <div>
        <div className="edu-deg">Bachelor of Computer Applications</div>
        <div className="edu-school">Punyashlok Ahilyadevi Holkar University, Solapur</div>
        <div className="edu-meta">
          <span className="edu-year">Aug 2022 — May 2025</span>
          <span className="gpa-badge">GPA :: 9.84 / 10.00</span>
        </div>
      </div>
    </div>
  </div>

  <div className="sec-title reveal" style={{fontSize: '22px', marginTop: '3.5rem', marginBottom: '1.5rem'}}>Awards &amp; achievements.</div>
  <div className="awards-grid">
    <div className="award-card reveal reveal-delay-1">
      <div className="award-num">#2 / 600+</div>
      <div>
        <div className="award-title">Code-a-thon 2025</div>
        <div className="award-desc">Top 0.3% among 600+ participants · Algorithmic problem-solving under time constraints.</div>
      </div>
    </div>
    <div className="award-card reveal reveal-delay-2">
      <div className="award-num">#2 / 300+</div>
      <div>
        <div className="award-title">Code-a-thon 2024</div>
        <div className="award-desc">Top 1% among 300+ participants · Recognised for code quality and optimised algorithms.</div>
      </div>
    </div>
  </div>
</section>

<hr className="divider"/>


<section id="contact">
  <div className="sec-eyebrow reveal">contact</div>
  <div className="sec-title reveal reveal-delay-1">Let's connect.</div>
  <p className="sec-sub reveal reveal-delay-2" style={{margin: '0 auto 0', textAlign: 'center'}}>Open to SDE roles at MNCs. Always happy to chat about tech, projects, or opportunities.</p>
  <a href="mailto:priyankaadheli5@gmail.com" className="contact-email reveal reveal-delay-2">priyanka.a.adheli@gmail.com</a>
  <div className="contact-links reveal reveal-delay-3">
    <a href="https://www.linkedin.com/in/priyanka-a-88a002453/" target="_blank" rel="noreferrer" className="contact-link">
      <svg viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H6.5v-7H9v7zm-1.25-8a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM18 17h-2.5v-3.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5V17H10v-7h2.5v1.1A3.5 3.5 0 0118 14v3z"/></svg>
      linkedin
    </a>
    <a href="https://github.com/priyankaaadheli-pixel" target="_blank" rel="noreferrer" className="contact-link">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
      github
    </a>
    <a href="https://leetcode.com/u/priyankaadheli12/" target="_blank" rel="noreferrer" className="contact-link">
      <svg viewBox="0 0 24 24"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>
      leetcode
    </a>
  </div>
</section>

<footer>// designed &amp; built by priyanka_adheli · 2025</footer>

    </>
  );
}

export default App;
