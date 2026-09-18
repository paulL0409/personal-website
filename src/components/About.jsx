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
    <section id="about" className="py-28 px-8" style={{ background: '#0a0a0f' }} ref={ref}>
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
              About Me
            </h2>

            <div>
              <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 16 }}>
                Full stack engineer with 3 years of experience shipping production systems at early-stage startups, from React/NestJS/PostgreSQL applications to AI agent workflows using LangGraph, RAG and pgvector. I've owned features end-to-end, from requirements through deployment on AWS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
