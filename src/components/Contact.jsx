import { useEffect, useRef, useState } from 'react'

const contactLinks = [
  { label: 'Email',    value: 'paullin0409@gmail.com',           href: 'mailto:paullin0409@gmail.com' },
  { label: 'GitHub',   value: 'github.com/paulL0409',            href: 'https://github.com/paulL0409', external: true },
  { label: 'LinkedIn', value: 'paul-lin-736a0b378',              href: 'https://linkedin.com/in/paul-lin-736a0b378', external: true },
  { label: 'Phone',    value: '+61 413 967 060',                  href: 'tel:+61413967060' },
]

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

export default function Contact() {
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
    <section id="contact" className="py-28 px-8" style={{ background: '#ffffff' }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="section-label mb-6">Contact</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10%', alignItems: 'start' }} className="grid-cols-responsive">
            <div>
              <h2
                className="display-heading"
                style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', marginBottom: 24 }}
              >
                Let's build<br />something<br />great.
              </h2>
              <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.75, marginBottom: 36, maxWidth: 380 }}>
                Graduating Jun 2026 and actively looking for full-time software engineering roles.
                If you have an opportunity or just want to chat — I'd love to hear from you.
              </p>
              <a
                href="mailto:paullin0409@gmail.com"
                className="btn-dark inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold"
              >
                Say hello →
              </a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {contactLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '18px 0',
                    borderBottom: '1px solid #f1f5f9',
                    textDecoration: 'none',
                    transition: 'opacity 0.15s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 3 }}>
                      {l.label}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: '#0f172a' }}>{l.value}</div>
                  </div>
                  <span style={{ color: '#cbd5e1' }}><ArrowUpRight /></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
