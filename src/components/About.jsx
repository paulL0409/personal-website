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
              About Me
            </h2>

            <div style={{ color: '#64748b', lineHeight: 1.8, fontSize: 16 }}>
              <p style={{ marginBottom: 16 }}>
                Passionate full-stack developer with around 2 years of hands-on experience across internships and real-world projects. Experienced in building AI-powered products, full-stack e-commerce systems, mobile applications, cloud infrastructure, and database systems.
Passionate about developing scalable AI applications in fast-paced environments and turning ideas into production-ready products.
              </p>
              <p style={{ marginBottom: 16 }}>
                
              </p>
              <p style={{ marginBottom: 24 }}>
                
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
