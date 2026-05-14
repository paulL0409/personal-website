import { useEffect, useRef, useState } from 'react'

export default function About() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="py-28 px-8" style={{ background: '#ffffff' }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="section-label mb-6">About</p>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <h2
              className="display-heading"
              style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}
            >
              Building for<br />
              production<br />
              since year one.
            </h2>

            <div style={{ color: '#64748b', lineHeight: 1.8, fontSize: 16 }}>
              <p style={{ marginBottom: 16 }}>
                I'm a final-year Computer Science & Data Science student at the University of Sydney,
                focused on building systems that are scalable, maintainable, and production-ready — not
                just demos.
              </p>
              <p style={{ marginBottom: 16 }}>
                My core is backend: Spring Boot, Node.js TypeScript, RESTful API design, Kafka message
                queues, and query optimisation. I'm equally comfortable shipping full-stack features
                end-to-end with React.
              </p>
              <p style={{ marginBottom: 24 }}>
                I've worked with AI/LLM pipelines (RAG + Gemini APIs + pgvector), deployed on AWS with
                Docker and CI/CD, and care deeply about test coverage and system reliability.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { val: '42+', label: 'RESTful APIs built' },
                  { val: '87%', label: 'Test coverage' },
                  { val: '500+', label: 'Concurrent users' },
                  { val: 'Jun 2026', label: 'Graduating' },
                ].map(({ val, label }) => (
                  <div key={label} style={{ borderTop: '2px solid #0f172a', paddingTop: 12 }}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>{val}</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
