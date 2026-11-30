import React, { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Database, Cloud, Terminal, Layers3, Braces, Server, ExternalLink,
  Download, GraduationCap, Award, Wrench, ChevronRight, CheckCircle2
} from 'lucide-react'

const A = './assets/'

const skills = [
  { title: 'Programming', items: [
    ['Java', 'java', 'JAVA'], ['Java 8', 'java', 'J8'], ['SQL', 'mysql', 'SQL'],
    ['Python', 'python', 'PY'], ['JavaScript', 'javascript', 'JS']
  ]},
  { title: 'Backend Development', items: [
    ['Spring Boot', 'spring', 'SB'], ['Spring Framework', 'spring', 'SF'],
    ['Spring Security', 'spring', 'SS'], ['Hibernate / JPA', 'hibernate', 'HB'],
    ['REST APIs', 'postman', 'API'], ['Microservices', 'docker', 'MS'], ['Spring AI', 'spring', 'AI']
  ]},
  { title: 'Databases & Messaging', items: [
    ['MySQL', 'mysql', 'MY'], ['PostgreSQL', 'postgresql', 'PG'],
    ['MongoDB', 'mongodb', 'MO'], ['Redis', 'redis', 'RD'], ['Apache Kafka', 'apachekafka', 'KF']
  ]},
  { title: 'Cloud & DevOps', items: [
    ['AWS', 'amazonwebservices', 'AWS'], ['Docker', 'docker', 'DK'],
    ['Kubernetes', 'kubernetes', 'K8'], ['Jenkins', 'jenkins', 'JK'], ['Linux', 'linux', 'LX']
  ]},
  { title: 'Build & Version Control', items: [
    ['Maven', 'apachemaven', 'MV'], ['Gradle', 'gradle', 'GR'],
    ['Git', 'git', 'GT'], ['GitHub', 'github', 'GH']
  ]},
  { title: 'Testing & API Tools', items: [
    ['JUnit', 'junit', 'JU'], ['Mockito', 'mockito', 'MO'], ['Postman', 'postman', 'PM']
  ]},
]

const projects = [
  {
    number: '01', name: 'QuizMicro', type: 'Microservices · Quiz Platform',
    description: 'A quiz application built around a Java Spring Boot microservices architecture. The project is presented through its API Gateway deployment.',
    stack: ['Java', 'Spring Boot', 'Microservices'],
    github: 'https://github.com/subhamg6/QuizMicro',
    live: 'https://api-gateway-hqb1.onrender.com',
    visual: 'quiz', screenshots: ['quizmicro-dashboard.png', 'quizmicro-eureka-registry.png']
  },
  {
    number: '02', name: 'Shopverse', type: 'E-commerce Application',
    description: 'An e-commerce project focused on product browsing and backend application workflows. Explore the source repository and deployed application.',
    stack: ['Java', 'Spring Boot', 'Backend APIs'],
    github: 'https://github.com/subhamg6/ecom-proj',
    live: 'https://ecom-proj-bg73.onrender.com',
    visual: 'shop', screenshots: ['shopverse-homepage.png']
  },
  {
    number: '03', name: 'JobLane', type: 'Job Listing Application',
    description: 'A job listing application with a Spring Boot backend and MongoDB-based job search and data management.',
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/subhamg6/Joblisting',
    live: 'https://joblisting-bp01.onrender.com',
    visual: 'jobs', screenshots: ['joblane-homepage.png']
  },
  {
    number: '04', name: 'Learning Management System', type: 'Course Management · LMS',
    description: 'A course management application supporting course creation, retrieval, updates and deletion, with a layered Spring Boot backend.',
    stack: ['Java', 'Spring Boot', 'JPA / Hibernate', 'MySQL', 'Docker', 'AWS ECS'],
    github: 'https://github.com/subhamg6/courseApp',
    live: 'https://courseapp-lms.onrender.com',
    visual: 'learn', screenshots: ['lms-student-dashboard.png']
  },
]

const certificates = [
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training & Certification', date: 'October 02, 2026', file: 'aws-cloud-practitioner-essentials.pdf', mark: 'AWS' },
  { name: 'Git Training', issuer: 'EduPyramids · SINE, IIT Bombay', date: 'October 12, 2026', score: '86.67%', file: 'git-training.pdf', mark: 'GIT' },
  { name: 'Linux Training', issuer: 'EduPyramids · SINE, IIT Bombay', date: 'October 13, 2026', score: '72.22%', file: 'linux-training.pdf', mark: 'LINUX' },
  { name: 'RDBMS PostgreSQL Training', issuer: 'EduPyramids · SINE, IIT Bombay', date: 'May 05, 2026', score: '70%', file: 'postgresql-training.pdf', mark: 'DB' },
  { name: 'Java Business Application Training', issuer: 'EduPyramids · SINE, IIT Bombay', date: 'January 10, 2026', score: '100%', file: 'java-business-application-training.pdf', mark: 'JAVA' },
]

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}<span className="title-rule" /></div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [selectedCert, setSelectedCert] = useState(null)
  const [selectedProjectShot, setSelectedProjectShot] = useState(null)

  useEffect(() => {
    const ids = ['home','about','skills','projects','certificates','education','contact']
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting && entry.target.id) setActive(entry.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); if (el) activeObserver.observe(el) })

    const revealTargets = document.querySelectorAll(
      '.hero-copy, .hero-photo-wrap, .section-title, .about-gallery, .about-copy, .skill-card, .project-card, .cert-card, .education-item, .contact-panel, .tools-inner'
    )
    revealTargets.forEach(el => el.classList.add('reveal-on-scroll'))
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' })
    revealTargets.forEach(el => revealObserver.observe(el))
    return () => { activeObserver.disconnect(); revealObserver.disconnect() }
  }, [])

  const nav = [
    ['home','Home'], ['about','About'], ['skills','Skills'], ['projects','Projects'],
    ['certificates','Certificates'], ['education','Education'], ['contact','Contact']
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>SG<span>.</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([id,label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <aside className="side-rail" aria-label="Section navigation">
        {nav.map(([id,label],i) => <a key={id} href={`#${id}`} title={label} className={active === id ? 'selected' : ''}>{['⌂','◉','⌘','▧','✧','▤','✉'][i]}</a>)}
      </aside>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <span className="eyebrow spaced">JAVA BACKEND DEVELOPER · MCA STUDENT</span>
            <div className="availability-pill"><span className="status-dot"/> OPEN TO JAVA BACKEND OPPORTUNITIES <span className="availability-location">· BENGALURU</span></div>
            <h1>Building scalable<br/><span>backend systems</span><br/>and modern applications.</h1>
            <p className="hero-description">Hi, I'm <strong>Subham Gupta</strong>. I enjoy building backend applications with Java, Spring Boot and modern development technologies.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={A + 'Subham-Gupta-Resume.pdf'} target="_blank" rel="noreferrer"><Download size={16}/> Download CV</a>
              <a className="button button-outline" href="#contact">Contact Me <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/subhamg6" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href="https://www.linkedin.com/in/subham-gupta-aa788224b" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href="https://leetcode.com/u/Subham200308/" target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2/></a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <div className="photo-halo" />
            <img className="hero-photo" src={A + 'profile-professional.jpeg'} alt="Subham Gupta in formal attire" />
            <div className="photo-caption"><span className="status-dot"/> Immediately available · Bengaluru</div>
            <div className="hero-index">01 / 07</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
          <div className="hero-watermark">SG</div>
        </section>

        <section className="about section-shell section-pad" id="about">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Builder by practice." text="A brief introduction to my journey in software development." />
          <div className="about-grid">
            <div className="about-gallery">
              <div className="gallery-main"><img src={A + 'about-casual-temple.jpeg'} alt="Subham at a historic temple" /></div>
              <div className="gallery-small"><img src={A + 'about-casual-event.jpeg'} alt="Subham at a college event" /></div>
              <span className="gallery-note">BEYOND THE SCREEN — 2026</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">WHO AM I?</span>
              <h3>Hello, I'm Subham.</h3>
              <p>I am currently pursuing my <strong>Master of Computer Applications (MCA)</strong> at RNS Institute of Technology, Bengaluru. I have a strong interest in Java backend development and building practical software solutions.</p>
              <p>My learning journey includes Java, object-oriented programming, SQL, Spring Boot, REST APIs, Hibernate and Microservices. I also have foundational knowledge of AWS, Docker, Kubernetes, Kafka and Git.</p>
              <p>Through projects, I have applied these technologies to backend applications and gained an understanding of real-world development practices. I enjoy learning new tools, strengthening my problem-solving skills and creating scalable applications. I am currently looking for my first opportunity as a Java Backend Developer and can join immediately in Bengaluru.</p>
              <p>My goal is to begin my career in the IT industry, contribute to a collaborative engineering team and continue growing as a software professional.</p>
              <div className="about-facts">
                <div><strong>2025–27</strong><span>MCA Journey</span></div>
                <div><strong>04</strong><span>Featured Projects</span></div>
                <div><strong>05</strong><span>Certificates</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-shell section-pad" id="skills">
          <SectionTitle eyebrow="WHAT I WORK WITH" title="Skills & expertise." text="Technologies and tools I have studied and used across my learning and projects." />
          <div className="skills-grid">
            {skills.map((group,i) => <article className="skill-card" key={group.title}>
              <div className="skill-card-head"><span className="skill-count">0{i+1} / 06</span></div>
              <h3>{group.title}</h3>
              <div className="skill-widget-grid">
                {group.items.map(([name,slug,short]) => <div className="skill-widget" key={name} title={name}>
                  <span className="skill-logo-fallback">{short}</span>
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
                    alt=""
                    loading="lazy"
                    onError={e => { e.currentTarget.style.display = 'none' }}
                  />
                  <span>{name}</span>
                </div>)}
              </div>
            </article>)}
          </div>
          <div className="skills-footnote"><Layers3 size={17}/> A growing toolkit for backend engineering and application development.</div>
        </section>

        <section className="projects section-shell section-pad" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects I've built." text="A selection of backend and web application projects. Explore the code or open the deployed version." />
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.name}>
              <div className="project-screenshots">
                {project.screenshots.map((shot,shotIndex) => <button
                  className="project-shot"
                  key={shot}
                  onClick={() => setSelectedProjectShot({ name: project.name, file: shot })}
                  aria-label={`View ${project.name} screenshot ${shotIndex + 1}`}
                >
                  <img src={A + shot} alt={`${project.name} application screenshot ${shotIndex + 1}`} loading="lazy" />
                  <span><ExternalLink size={14}/> View screenshot</span>
                </button>)}
              </div>
              <div className="project-info">
                <div className="project-meta"><span>{project.type}</span><span>{project.number}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source Code <ArrowUpRight size={14}/></a>
                  <a href={project.live} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={14}/></a>
                </div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="certificates section-shell section-pad" id="certificates">
          <SectionTitle eyebrow="CONTINUOUS LEARNING" title="Certificates & learning." text="Training and completion certificates that reflect my ongoing learning." />
          <div className="cert-grid">
            {certificates.map((cert,i) => <article className="cert-card" key={cert.name}>
              <div className="cert-art">
                <span className="cert-art-label">CERTIFICATE</span>
                <span className="cert-art-mark">{cert.mark}</span>
                <span className="cert-art-line"/>
                <span className="cert-art-number">0{i+1} / 05</span>
              </div>
              <div className="cert-info">
                <span className="cert-date">{cert.date}</span>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
                {cert.score && <span className="cert-score">Assessment score: {cert.score}</span>}
                <button className="text-link" onClick={() => setSelectedCert(cert)}>View certificate <ArrowUpRight size={15}/></button>
              </div>
            </article>)}
          </div>
        </section>

        <section className="education section-shell section-pad" id="education">
          <SectionTitle eyebrow="ACADEMIC BACKGROUND" title="Education." text="The academic foundation behind my interest in technology." />
          <div className="education-list">
            <article className="education-item">
              <div className="education-year">2025 — 2027</div>
              <div className="education-marker"><GraduationCap size={20}/></div>
              <div className="education-content"><span className="eyebrow">POSTGRADUATE</span><h3>Master of Computer Applications</h3><p>RNS Institute of Technology · Bengaluru</p><strong>8.60 CGPA</strong></div>
            </article>
            <article className="education-item">
              <div className="education-year">2022 — 2025</div>
              <div className="education-marker"><GraduationCap size={20}/></div>
              <div className="education-content"><span className="eyebrow">UNDERGRADUATE</span><h3>Bachelor of Computer Applications</h3><p>AIMS Institutes · Bengaluru University</p><strong>8.4 CGPA</strong></div>
            </article>
          </div>
        </section>

        <section className="tools-band">
          <div className="section-shell tools-inner"><span className="eyebrow">DEVELOPMENT TOOLKIT</span><div className="tools-list">{['Git & GitHub','Maven','Gradle','Postman','JUnit','Mockito','Docker','AWS','Linux','Jenkins'].map(x=><span key={x}>{x}</span>)}</div></div>
        </section>

        <section className="contact section-shell section-pad" id="contact">
          <SectionTitle eyebrow="LET'S CONNECT" title="Have a project or opportunity in mind?" text="I'm always interested in learning, collaborating and connecting with people in technology." />
          <div className="contact-panel">
            <div><span className="eyebrow">GET IN TOUCH</span><h3>Let's build<br/>something useful.</h3><a className="email-link" href="mailto:subham200308@gmail.com"><Mail size={19}/> subham200308@gmail.com <ArrowUpRight size={16}/></a></div>
            <div className="contact-links">
              <a href="https://github.com/subhamg6" target="_blank" rel="noreferrer"><Github/> <span>GitHub</span><ArrowUpRight/></a>
              <a href="https://www.linkedin.com/in/subham-gupta-aa788224b" target="_blank" rel="noreferrer"><Linkedin/> <span>LinkedIn</span><ArrowUpRight/></a>
              <a href="https://leetcode.com/u/Subham200308/" target="_blank" rel="noreferrer"><Code2/> <span>LeetCode</span><ArrowUpRight/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="section-shell footer-inner"><a className="brand" href="#home">SG<span>.</span></a><span>Designed & built by Subham Gupta · 2026</span><a href="#home">Back to top ↑</a></div></footer>

      {selectedProjectShot && <div className="modal-backdrop image-preview-backdrop" onClick={() => setSelectedProjectShot(null)}>
        <div className="project-image-modal" onClick={e => e.stopPropagation()}>
          <div className="modal-head"><div><span className="eyebrow">PROJECT SCREENSHOT</span><h3>{selectedProjectShot.name}</h3></div><button onClick={() => setSelectedProjectShot(null)} aria-label="Close"><X/></button></div>
          <img src={A + selectedProjectShot.file} alt={`${selectedProjectShot.name} full screenshot`} />
        </div>
      </div>}

      {selectedCert && <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
        <div className="certificate-modal" onClick={e => e.stopPropagation()}>
          <div className="modal-head"><div><span className="eyebrow">CERTIFICATE PREVIEW</span><h3>{selectedCert.name}</h3></div><button onClick={() => setSelectedCert(null)} aria-label="Close"><X/></button></div>
          <iframe title={selectedCert.name} src={A + selectedCert.file} />
          <a className="button button-dark modal-download" href={A + selectedCert.file} target="_blank" rel="noreferrer"><Download size={16}/> Open / Download PDF</a>
        </div>
      </div>}
    </>
  )
}

export default App
