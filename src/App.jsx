import { useEffect, useState, useRef } from 'react';
import './App.css';

// Custom hook for scroll reveal animation
function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        // Optional: observer.unobserve(entry.target) to only animate once
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [options]);

  return [ref, isIntersecting];
}

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Scroll reveal refs
  const [aboutRef, aboutVisible] = useIntersectionObserver();
  const [expRef, expVisible] = useIntersectionObserver();
  const [projRef, projVisible] = useIntersectionObserver();
  const [eduRef, eduVisible] = useIntersectionObserver();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 2, 
        y: (e.clientY / window.innerHeight - 0.5) * 2 
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <div className="app-container">
      {/* Background Video */}
      <div className="video-background">
            <video autoplay muted loop playsinline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
  <source src="/video/loop.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
        <div className="video-overlay"></div>
      </div>

      {/* CRT Overlay */}
      <div className="crt-overlay"></div>
      
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovering ? 'hover' : ''}`} 
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      ></div>
      <div 
        className="cursor-dot"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      ></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-logo">NM.</div>
        <div className="nav-links">
          <a href="#about" className="nav-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>About</a>
          <a href="#experience" className="nav-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Experience</a>
          <a href="#projects" className="nav-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Projects</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div 
          className="portrait-wrapper" 
          onMouseEnter={handleMouseEnter} 
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateY(${mousePos.x * 15}deg) rotateX(${-mousePos.y * 15}deg) translateZ(20px)`
          }}
        >
          {/* Base image */}
          <img src="/nm.png" alt="Nithish Maran" className="portrait-image" />
          
          {/* Hologram RGB split layers */}
          <img src="/nm.png" alt="" className="portrait-aura-1" />
          <img src="/nm.png" alt="" className="portrait-aura-2" />
        </div>
        <div className="hero-text-content">
          <h1 className="hero-name animate-fade-in delay-1">NITHISH<br/>MARAN</h1>
          <h2 className="hero-title animate-fade-in delay-2">Java Full Stack Developer</h2>
        </div>
      </section>

      {/* Summary Section */}
      <section className="summary-section glass-panel scroll-reveal">
        <h2 className="section-title">Summary</h2>
        <p className="summary-text">
          Java Full‑Stack Developer with 3+ years of experience building scalable backend services
          using Spring Boot, REST APIs, and Microservices, complemented by strong front‑end skills
          in React, HTML, CSS, and modern UI patterns. Passionate about clean architecture,
          performance optimization, and delivering polished user experiences.
        </p>
      </section>

      {/* About Section */}
      <section className="section container" id="about" ref={aboutRef}>
        <h2 className={`section-title scroll-reveal ${aboutVisible ? 'visible' : ''}`}>01. About Me</h2>
        <div className={`glass-panel scroll-reveal delay-1 ${aboutVisible ? 'visible' : ''}`} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Backend Java Developer with 3+ years of experience in building scalable applications using Java, Spring Boot, REST APIs,
            React JS, and MySQL. Skilled in API integration, Microservices, Docker, AWS, and CI/CD using Jenkins. Passionate about
            developing secure, high-performance applications and solving complex backend challenges.
          </p>

          <h3 className="skill-category-title">Technical Skills</h3>
          <div className="skills-grid">
            <div>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Languages</h4>
              <div className="skill-tags">
                <span className="skill-tag">Java (Core & Advanced)</span>
                <span className="skill-tag">OOP Principles</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">SQL</span>
                <span className="skill-tag">HTML</span>
                <span className="skill-tag">CSS</span>
              </div>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Frameworks</h4>
              <div className="skill-tags">
                <span className="skill-tag">Spring Boot</span>
                <span className="skill-tag">Spring WebFlux</span>
                <span className="skill-tag">Spring Security</span>
                <span className="skill-tag">React JS</span>
              </div>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Cloud & DevOps</h4>
              <div className="skill-tags">
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">Jenkins (CI/CD)</span>
              </div>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>API & Tools</h4>
              <div className="skill-tags">
                <span className="skill-tag">REST API</span>
                <span className="skill-tag">JSON / XML</span>
                <span className="skill-tag">Postman</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">Microservices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section container" id="experience" ref={expRef}>
        <h2 className={`section-title scroll-reveal ${expVisible ? 'visible' : ''}`}>02. Experience</h2>
        <div className="timeline">
          
          <div className={`timeline-item glass-panel scroll-reveal delay-1 ${expVisible ? 'visible' : ''}`} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <div className="timeline-date">Jul 2022 – Aug 2024</div>
            <h3 className="timeline-title">Backend Java Developer</h3>
            <div className="timeline-company">Priya Think and Development Software Solution</div>
            <ul className="timeline-desc">
              <li>Designed and deployed 20+ RESTful APIs with complex business logic in JSON and XML formats, serving as the primary backend interface for web and mobile clients.</li>
              <li>Managed database connectivity, including schema design, table operations, and API-to-database integrations using MySQL.</li>
              <li>Implemented robust API security measures (authentication, authorization, data integrity) reducing security vulnerabilities.</li>
              <li>Collaborated with frontend teams to troubleshoot API integrations and optimize end-to-end data flow.</li>
              <li>Contributed to the full SDLC — including requirements analysis, development, testing, Jenkins-based deployment, and production issue resolution.</li>
            </ul>
          </div>

          <div className="timeline-item glass-panel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <div className="timeline-date">Nov 2024 – Dec 2025</div>
            <h3 className="timeline-title">Customer Representative (Healthcare Claims)</h3>
            <div className="timeline-company">Omega Healthcare Solution</div>
            <ul className="timeline-desc">
              <li>Processed and documented complex medical claims via phone and email, ensuring compliance with healthcare regulations.</li>
              <li>Collaborated with cross-functional teams to resolve claim denials and streamline processing workflows.</li>
              <li>Identified recurring operational issues and escalated with actionable improvement recommendations, reducing repeat denials.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section className="section container" id="projects" ref={projRef}>
        <h2 className={`section-title scroll-reveal ${projVisible ? 'visible' : ''}`}>03. Key Projects</h2>
        <div className="projects-grid">
          
          <div className={`project-card glass-panel scroll-reveal delay-1 ${projVisible ? 'visible' : ''}`} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <h3 className="project-title">OmPay Mobile Application</h3>
            <div className="project-role">Backend Java Developer | Dec 2022</div>
            <div className="project-tech">Tech Stack: Java, Spring Boot, REST API, MySQL</div>
            <ul className="project-desc">
              <li>Built scalable REST APIs for secure third-party integrations and CRUD operations supporting a mobile payment platform.</li>
              <li>Resolved CORS issues to ensure seamless client-server communication; enforced high security standards for payment data.</li>
              <li>Assumed project management responsibilities, overseeing development lifecycle and coordinating timely milestone delivery.</li>
            </ul>
          </div>

          <div className="project-card glass-panel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <h3 className="project-title">Payment Gateway Portal</h3>
            <div className="project-role">Full Stack Developer (Backend-led) | Jun 2023</div>
            <div className="project-tech">Tech Stack: Java, Spring Boot, React, Docker, AWS</div>
            <ul className="project-desc">
              <li>Created and maintained REST APIs in Spring Boot with validation logic and secured endpoints using Spring Security.</li>
              <li>Integrated backend APIs into a React frontend, delivering a seamless and user-friendly payment workflow.</li>
              <li>Dockerized the application and deployed to AWS, ensuring reliability and scalability under production load.</li>
            </ul>
          </div>

          <div className="project-card glass-panel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <h3 className="project-title">Jubilent Trip – Flight Booking</h3>
            <div className="project-role">Backend Java Developer | Feb 2024</div>
            <div className="project-tech">Tech Stack: Java 17, Spring WebFlux, Sabre API, Reactive Programming</div>
            <ul className="project-desc">
              <li>Designed high-performance APIs using Spring WebFlux and Java 17 for a real-time flight booking platform.</li>
              <li>Integrated third-party Sabre APIs to retrieve live flight data, leveraging reactive programming for efficient async processing.</li>
              <li>Built scalable, fault-tolerant backend systems to support seamless booking operations at high concurrency.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Education Section */}
      <section className="section container" id="education" ref={eduRef}>
        <h2 className={`section-title scroll-reveal ${eduVisible ? 'visible' : ''}`}>04. Education & Certifications</h2>
        <div className={`glass-panel scroll-reveal delay-1 ${eduVisible ? 'visible' : ''}`} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <h3 className="timeline-title" style={{ fontSize: '1.5rem' }}>B.E. Mechatronics Engineering (CGPA: 8.5 / 10)</h3>
          <div className="timeline-company" style={{ marginBottom: '2rem' }}>Vels Institute of Science, Technology and Advanced Studies, Chennai | 2017 – 2021</div>
          
          <h3 className="skill-category-title">Certifications & Courses</h3>
          <ul className="timeline-desc">
            <li>Java Full Stack Development with AI – TAP Academy, Bangalore (2024–Present)</li>
            <li>Git & GitHub Fundamentals – Self-paced (2023)</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section glass-panel scroll-reveal">
        <h2 className="section-title">Get in Touch</h2>
        <form className="contact-form" onSubmit={(e) => {
          e.preventDefault();
          // Simple mailto handling
          const name = e.target.name.value;
          const email = e.target.email.value;
          const subject = e.target.subject.value;
          const message = e.target.message.value;
          const mailto = `mailto:nithishmaran04@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Name: '+name+'%0D%0AEmail: '+email+'%0D%0A%0D%0A'+message)}`;
          window.location.href = mailto;
        }}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="text" name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Your Message" rows="4" required></textarea>
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer container">
        <h2 className="hero-title" style={{ fontSize: '2rem' }}>Let's Connect</h2>
        <div className="social-links">
          <a href="mailto:nithishmaran04@gmail.com" className="social-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>EMAIL</a>
          <a href="https://github.com/nithish1829" target="_blank" rel="noreferrer" className="social-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>GITHUB</a>
          <a href="https://linkedin.com/in/nithishmaran/" target="_blank" rel="noreferrer" className="social-link" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>LINKEDIN</a>
        </div>
        <p style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Nithish Maran. Built with React & Vite.
        </p>
      </footer>
    </div>
  );
}

export default App;
