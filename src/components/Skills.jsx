import { useEffect, useRef, useState } from 'react'

const groups = [
  { label: 'Languages',        skills: ['TypeScript / JavaScript', 'Python', 'Java', 'SQL'] },
  { label: 'Frameworks',       skills: ['Node.js', 'NestJS', 'Express.js', 'React', 'Next.js', 'Spring Boot'] },
  { label: 'AI & Agents',      skills: ['LangGraph', 'LangChain', 'RAG', 'OpenAI Realtime', 'Twilio', 'Temporal'] },
  { label: 'Data & Messaging', skills: ['MySQL', 'PostgreSQL', 'Redis', 'Prisma', 'pgvector', 'Kafka', 'BullMQ'] },
  { label: 'Cloud & DevOps',   skills: ['AWS', 'Docker', 'Terraform', 'GitHub Actions'] },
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

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="skills" className="py-28 px-8" style={{ background: '#0a0a0f' }} ref={ref}>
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
              onMouseMove={handleSpotlight}
              style={{
                borderRadius: 16,
                padding: '24px 26px',
                borderLeft: '3px solid #6366f1',
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(16px)',
                transition: `opacity 0.5s ease ${i * 60 + 150}ms, transform 0.5s ease ${i * 60 + 150}ms, box-shadow 0.25s ease, border-color 0.25s ease`,
              }}
            >
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#818cf8', marginBottom: 14 }}>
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
