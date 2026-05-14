import { useEffect, useRef, useState } from 'react'

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const projects = [
  {
    index: '01',
    title: 'AC Shop',
    subtitle: 'E-commerce Platform',
    period: 'Jan – Apr 2026',
    description: 'Full-stack e-commerce on AWS EC2 with Spring Boot, MySQL, Redis caching, and Stripe payments. Supports 500+ concurrent users with Docker deployment and GitHub Actions CI/CD.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'Stripe', 'React', 'AWS', 'Docker', 'Kafka'],
    github: 'https://github.com/paulL0409',
    live: null,
  },
  {
    index: '02',
    title: 'AI Quiz Platform',
    subtitle: 'University of Sydney',
    period: 'Jul – Nov 2025',
    description: 'AI-driven quiz platform for 150+ concurrent users, with a RAG pipeline using Gemini APIs and pgvector for context-aware quiz generation from lecture materials, and Redis-backed async grading.',
    stack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'pgvector', 'Redis', 'Gemini API', 'RAG', 'AWS'],
    github: 'https://github.com/paulL0409',
    live: null,
  },
]

function ProjectCard({ project, index, visible }) {
  return (
    <div
      className="card-surface card-hover"
      style={{
        borderRadius: 20,
        padding: '32px 36px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(20px)',
        transition: `opacity 0.55s ease ${index * 130}ms, transform 0.55s ease ${index * 130}ms, box-shadow 0.25s ease, border-color 0.25s ease`,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <span style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: 6, fontVariantNumeric: 'tabular-nums' }}>
            {project.index}
          </span>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 2 }}>
            {project.title}
          </h3>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>{project.subtitle} · {project.period}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: 36, height: 36,
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              color: '#64748b',
              transition: 'color 0.15s, border-color 0.15s',
            }}
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: 36, height: 36,
                borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                color: '#64748b',
              }}
              aria-label="Live"
            >
              <ArrowUpRight />
            </a>
          )}
        </div>
      </div>

      <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{project.description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.stack.map((t) => (
          <span key={t} className="tech-chip">{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.06 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="py-28 px-8" style={{ background: '#ffffff' }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p
          className="section-label mb-6"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}
        >
          Projects
        </p>
        <h2
          className="display-heading mb-16"
          style={{
            fontSize: 'clamp(36px, 4.5vw, 56px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.5s ease 0.05s, transform 0.5s ease 0.05s',
          }}
        >
          Things I've<br />built
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, maxWidth: 900 }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
