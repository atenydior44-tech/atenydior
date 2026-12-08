import { useEffect, useState } from 'react'

const projects = [
  {
    number: '01',
    title: 'Nexus Analytics',
    description: 'A real-time analytics platform that turns complex product data into clear, actionable insights.',
    tags: ['React', 'TypeScript', 'D3.js'],
  },
  {
    number: '02',
    title: 'Orbit Workspace',
    description: 'A collaborative project hub for distributed teams with live updates and thoughtful workflows.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    number: '03',
    title: 'Pulse Commerce',
    description: 'A fast, accessible storefront engineered to make discovery and checkout feel effortless.',
    tags: ['React', 'Stripe', 'Supabase'],
  },
]

const skills = ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Git', 'Docker']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className={scrolled ? 'nav scrolled' : 'nav'}>
        <a className="brand" href="#top" aria-label="Home">AD<span>.</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Work</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let's talk <b>↗</b></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Available for new opportunities</p>
          <h1>I build digital<br /><em>experiences</em> that matter.</h1>
          <p className="hero-copy">Software developer focused on crafting thoughtful, high-performance products for the web.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">Explore my work <span>↓</span></a>
            <a className="text-button" href="#contact">Get in touch <b>↗</b></a>
          </div>
        </div>
        <div className="hero-meta">
          <p>Based in<br /><strong>San Francisco, CA</strong></p>
          <p>Specializing in<br /><strong>Full-stack development</strong></p>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-label"><span>01</span> About</div>
        <div className="about-grid">
          <h2>Turning complex problems into simple, <em>human</em> solutions.</h2>
          <div className="about-copy">
            <p>I’m Ateny, a software developer who loves the space where clean design and robust engineering meet.</p>
            <p>With 5+ years of experience, I build scalable applications that feel fast, accessible, and genuinely useful.</p>
            <a href="#contact">More about me <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <div className="section-label"><span>02</span> Expertise</div>
        <div className="skills-grid">
          <h2>My technical toolkit.</h2>
          <div className="skill-list">
            {skills.map((skill, index) => (
              <div className="skill" key={skill}><span>{String(index + 1).padStart(2, '0')}</span>{skill}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <div className="section-label"><span>03</span> Selected work</div>
          <h2>Built with purpose.</h2>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview">
                <span className="project-number">{project.number}</span>
                <div className="preview-window">
                  <div className="window-bar"><i /><i /><i /></div>
                  <div className="preview-art"><div /><div /><div /></div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" aria-label={`View ${project.title}`}>View project <b>↗</b></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="section-label"><span>04</span> Experience</div>
        <div className="experience-grid">
          <h2>Where I’ve been.</h2>
          <div className="timeline">
            <div className="timeline-item"><span>2023 — Present</span><div><h3>Senior Software Engineer</h3><p>Arc Studio</p></div></div>
            <div className="timeline-item"><span>2021 — 2023</span><div><h3>Frontend Developer</h3><p>Northline Digital</p></div></div>
            <div className="timeline-item"><span>2019 — 2021</span><div><h3>Junior Developer</h3><p>Freelance</p></div></div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow"><span /> Available for new opportunities</p>
        <h2>Have a project in mind?<br /><em>Let’s make it happen.</em></h2>
        <a className="email-link" href="mailto:hello@atenydior.dev">hello@atenydior.dev <b>↗</b></a>
        <footer>
          <a className="brand" href="#top">AD<span>.</span></a>
          <p>© 2026 Ateny Dior</p>
          <div><a href="#top">LinkedIn ↗</a><a href="#top">GitHub ↗</a></div>
        </footer>
      </section>
    </main>
  )
}

export default App
