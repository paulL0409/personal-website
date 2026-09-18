import paulPhoto from '../assets/paul.jpg'

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 15, height: 15 }}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 15, height: 15 }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.7 12.18 19.79 19.79 0 0 1 1.61 3.6 2 2 0 0 1 3.6 1.44h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)


export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: '#0a0a0f',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="animate-drift"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(99,102,241,0.14), transparent), radial-gradient(ellipse 40% 35% at 85% 15%, rgba(56,189,248,0.08), transparent)',
        }}
      />
      {/* Faint grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 20%, black, transparent)',
        }}
      />

      <div
        className="max-w-7xl mx-auto px-8 w-full"
        style={{ paddingTop: 120, paddingBottom: 80 }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0,
          }}
        >
          {/* ── PHOTO ── */}
          <div
            className="animate-fade-in opacity-0-init"
            style={{ animationFillMode: 'forwards', marginBottom: 36 }}
          >
            <div
              style={{
                position: 'relative',
                width: 200,
                height: 200,
              }}
            >
              {/* Soft halo */}
              <div
                style={{
                  position: 'absolute',
                  inset: -14,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
                  filter: 'blur(2px)',
                }}
              />
              {/* Rotating gradient ring */}
              <div
                className="animate-spin-slow"
                style={{
                  position: 'absolute',
                  inset: -6,
                  borderRadius: '50%',
                  background: 'conic-gradient(from 0deg, #6366f1, #38bdf8, #a855f7, #6366f1)',
                  WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))',
                }}
              />
              {/* Photo */}
              <img
                src={paulPhoto}
                alt="Paul Lin"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                  position: 'relative',
                  zIndex: 1,
                  border: '3px solid #0a0a0f',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                }}
              />
              {/* Available badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 6,
                  right: -4,
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  background: '#15161d',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 100,
                  padding: '5px 10px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#4ade80',
                  whiteSpace: 'nowrap',
                }}
              >
                <div
                  className="animate-pulse-dot"
                  style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }}
                />
                Open to work
              </div>
            </div>
          </div>

          {/* ── NAME ── */}
          <h1
            className="display-heading animate-fade-in-up opacity-0-init delay-100"
            style={{
              fontSize: 'clamp(52px, 8vw, 96px)',
              animationFillMode: 'forwards',
              textAlign: 'center',
              marginBottom: 16,
            }}
          >
            Paul Lin
          </h1>

          {/* ── ROLE ── */}
          <p
            className="animate-fade-in-up opacity-0-init delay-200"
            style={{
              animationFillMode: 'forwards',
              fontSize: 'clamp(16px, 2.2vw, 22px)',
              fontWeight: 500,
              color: '#94a3b8',
              textAlign: 'center',
              letterSpacing: '-0.01em',
              marginBottom: 12,
            }}
          >
            Full Stack Engineer
          </p>

          {/* ── LOCATION / STUDY ── */}
          <p
            className="animate-fade-in-up opacity-0-init delay-300"
            style={{
              animationFillMode: 'forwards',
              fontSize: 14,
              color: '#64748b',
              textAlign: 'center',
              marginBottom: 40,
            }}
          >
            Sydney, NSW
          </p>

          {/* ── CTAs ── */}
          <div
            className="animate-fade-in-up opacity-0-init delay-400"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              justifyContent: 'center',
              animationFillMode: 'forwards',
              marginBottom: 56,
            }}
          >
            <a
              href="https://github.com/paulL0409"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/paul-lin-736a0b378"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <a
              href="mailto:paullin0409@gmail.com"
              className="btn-ghost flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              <EmailIcon /> paullin0409@gmail.com
            </a>
            <a
              href="tel:+61413967060"
              className="btn-ghost flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              <PhoneIcon /> +61 413 967 060
            </a>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="animate-fade-in opacity-0-init delay-600"
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          animationFillMode: 'forwards',
        }}
      >
        <span style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#475569', fontWeight: 600 }}>Scroll</span>
        <div style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)' }} />
      </div>
    </section>
  )
}
