import { useEffect, useRef, useState } from 'react'

const groups = [
  { label: 'Languages',           color: '#3b82f6', skills: ['JavaScript / TypeScript', 'Java', 'Python', 'SQL'] },
  { label: 'Frameworks',          color: '#8b5cf6', skills: ['Node.js', 'React', 'Spring Boot', 'Vue.js', 'Flask'] },
  { label: 'AI & LLM',           color: '#06b6d4', skills: ['RAG', 'Gemini APIs', 'Prompt Engineering', 'pgvector', 'Vector Embeddings', 'Semantic Search'] },
  { label: 'Databases',           color: '#10b981', skills: ['MySQL', 'PostgreSQL', 'Redis'] },
  { label: 'Cloud & DevOps',      color: '#f59e0b', skills: ['AWS EC2', 'AWS RDS', 'AWS S3', 'Docker', 'Nginx', 'GitHub Actions', 'Linux'] },
  { label: 'Messaging & Testing', color: '#ec4899', skills: ['Apache Kafka', 'Redis Queue', 'JUnit', 'Mockito', 'Jest', 'Supertest'] },
]

export default function Skills() {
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
    <section id="skills" className="py-28 px-8" style={{ background: '#f8fafc' }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <p
          className="section-label mb-6"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}
        >
          Skills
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
          Technologies I<br />work with
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {groups.map((g, i) => (
            <div
              key={g.label}
              className="card-surface card-hover"
              style={{
                borderRadius: 16,
                padding: '24px 26px',
                borderLeft: `3px solid ${g.color}`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(16px)',
                transition: `opacity 0.5s ease ${i * 60 + 150}ms, transform 0.5s ease ${i * 60 + 150}ms, box-shadow 0.25s ease, border-color 0.25s ease`,
              }}
            >
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: g.color, marginBottom: 14 }}>
                {g.label}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {g.skills.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
