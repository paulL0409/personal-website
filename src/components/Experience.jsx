import { useEffect, useRef, useState } from 'react'

const experiences = [
  {
    role: 'Full Stack Developer',
    company: 'University of Sydney',
    location: 'Sydney, NSW',
    period: 'Jul 2025 – Nov 2025',
    type: 'Contract',
    bullets: [
      'Built an AI-driven quiz platform from scratch supporting 150+ concurrent users — 18 RESTful APIs with Node.js TypeScript on AWS (EC2, RDS, S3)',
      'Implemented a RAG pipeline with Gemini embedding models and PostgreSQL + pgvector, improving grounding accuracy and reducing hallucinations',
      'Redis-backed job queue for async grading, cutting API latency by 70% under concurrent submissions',
      '87% test coverage across 96 tests (Jest + Supertest), GitHub Actions CI/CD',
    ],
    stack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'pgvector', 'Redis', 'Gemini API', 'RAG', 'AWS'],
  },
  {
    role: 'Backend Engineer Intern',
    company: 'PChome Group',
    location: 'Taipei, Taiwan',
    period: 'Dec 2024 – Mar 2025',
    type: 'Internship',
    bullets: [
      'Product activity monitoring microservice with Spring Boot — batch pipeline processing 100k+ records per run via Spring Scheduler and keyset pagination',
      'Event-driven alerting pipeline using Kafka, publishing structured alert events to downstream notification services',
      'Redis deduplication (TTL keys + SETNX) reduced redundant alerts by ~70% under concurrent processing',
      'Agile workflow with Jira, PRs, and GitHub Actions CI/CD throughout',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'MySQL', 'GitHub Actions'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" className="py-28 px-8" style={{ background: '#f8fafc' }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p className="section-label mb-6"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}
        >
          Experience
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
          Where I've<br />worked
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {experiences.map((exp, i) => (
            <div
              key={exp.role + exp.company}
              className="card-surface card-hover"
              style={{
                borderRadius: 20,
                padding: '32px 36px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(20px)',
                transition: `opacity 0.55s ease ${i * 120 + 150}ms, transform 0.55s ease ${i * 120 + 150}ms, box-shadow 0.25s ease, border-color 0.25s ease`,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.01em' }}>{exp.role}</h3>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 100,
                        background: '#f1f5f9',
                        color: '#64748b',
                        border: '1px solid #e2e8f0',
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#94a3b8', fontVariantNumeric: 'tabular-nums' }}>
                  {exp.period}
                </span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {exp.bullets.map((b) => (
                  <li key={b} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#64748b', lineHeight: 1.65 }}>
                    <span style={{ marginTop: 6, width: 5, height: 5, borderRadius: '50%', background: '#cbd5e1', flexShrink: 0 }} />
                    {b}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {exp.stack.map((t) => (
                  <span key={t} className="tech-chip">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
