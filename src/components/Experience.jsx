import { useEffect, useRef, useState } from 'react'
import propaideLogo from '../assets/propaide-logo.png'
import quiveraLogo from '../assets/quivera-logo.png'

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

const experiences = [
  {
    role: 'Full Stack Engineer',
    company: 'Propaide',
    website: 'https://www.propaide.com/',
    logo: propaideLogo,
    location: 'Sydney, NSW',
    period: 'Jul 2025 – Aug 2026',
    type: 'Full-time',
    bullets: [
      'Owned the 0-to-1 delivery of a property maintenance CRM in an early-stage startup environment, working across React frontend, NestJS backend, PostgreSQL database and AI integrations from requirements to production',
      'Introduced a customer service voice agent using Twilio and OpenAI Realtime that identified tenants, understood maintenance issues, detected urgent cases and created structured requests directly in the CRM',
      'Built a LangGraph agent to automate maintenance operations from issue triage through contractor assignment, quote handling and manager approval, using RAG and pgvector to retrieve live CRM context and tool calling to take actions through backend APIs',
      'Improved the reliability and scalability of long-running agent workflows using Temporal, preserving workflow state and automatically retrying failed steps without restarting the entire process',
      'Added integration tests and agent evaluations across API flows, tool calls and prompts, validating features and agent-generated outputs end to end before production releases',
      'Deployed containerised services on AWS ECS Fargate behind an ALB, using RDS and S3 for data and storage, Terraform for infrastructure, GitHub Actions for CI/CD and CloudWatch for monitoring',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'Twilio', 'OpenAI Realtime', 'LangGraph', 'RAG', 'pgvector', 'Temporal', 'AWS ECS Fargate', 'Terraform'],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Quivera',
    website: 'https://quiveralearn.com/',
    logo: quiveraLogo,
    location: 'Sydney, NSW',
    period: 'Jan 2025 – Jun 2025',
    type: 'Full-time',
    bullets: [
      'Built core features of a learning platform using React, NestJS and PostgreSQL, working across database design, backend APIs, frontend development and production releases',
      'Rebuilt the document processing pipeline using LangChain, embeddings and pgvector, retrieving only relevant course content before generation to improve the consistency and grounding of quizzes and explanations',
      'Built an AI tutor that combined retrieved course content with quiz history and student weakness data to generate personalised explanations and targeted practice',
      'Improved backend scalability by moving document processing, embeddings and other long-running AI workloads into BullMQ workers, separating heavy background jobs from user-facing API requests',
      'Built the product UI and onboarding flow in React, integrating Clerk for authentication, Stripe for payments and subscription management',
      'Deployed the API and worker services separately on AWS ECS Fargate, backed by RDS, S3 and ElastiCache, with GitHub Actions CI/CD and CloudWatch monitoring',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'LangChain', 'pgvector', 'BullMQ', 'Clerk', 'Stripe', 'AWS ECS Fargate'],
  },
  {
    role: 'Backend Engineer Intern',
    company: 'PChome Group',
    location: 'Taipei, Taiwan',
    period: 'Jun 2024 – Sep 2024',
    type: 'Internship',
    bullets: [
      'Built a product activity monitoring microservice to evaluate engagement across 5M+ product listings and automatically identify low-activity products',
      'Developed a Kafka-based activity aggregator that consolidated product views, cart additions, and purchase events into performance metrics',
      'Implemented scheduled batch evaluation to analyse aggregated activity metrics and flag products falling below defined engagement thresholds',
      'Identified 50K+ underperforming products, with 18% of flagged listings updated by sellers within one month',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Microservices'],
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

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="experience" className="py-28 px-8" style={{ background: '#0d0e15' }} ref={ref}>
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
          Work Experience
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {experiences.map((exp, i) => (
            <div
              key={exp.role + exp.company}
              className="card-surface card-hover"
              onMouseMove={handleSpotlight}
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
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.01em' }}>{exp.role}</h3>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 100,
                        background: 'rgba(255,255,255,0.05)',
                        color: '#94a3b8',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#64748b', fontVariantNumeric: 'tabular-nums' }}>
                  {exp.period}
                </span>
              </div>

              {exp.website && (
                <a
                  href={exp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-button"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 12,
                    padding: '7px 22px 7px 7px', borderRadius: 100,
                    fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em',
                    textDecoration: 'none', marginBottom: 24,
                  }}
                >
                  <span
                    style={{
                      width: 38, height: 38, borderRadius: '50%',
                      background: '#ffffff', border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, overflow: 'hidden',
                    }}
                  >
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      style={{ width: '68%', height: '68%', objectFit: 'contain' }}
                    />
                  </span>
                  Visit {exp.website.replace('https://', '').replace(/\/$/, '')}
                  <span style={{ color: '#6366f1' }}><ArrowUpRight /></span>
                </a>
              )}

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {exp.bullets.map((b) => (
                  <li key={b} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#94a3b8', lineHeight: 1.65 }}>
                    <span style={{ marginTop: 6, width: 5, height: 5, borderRadius: '50%', background: '#6366f1', flexShrink: 0 }} />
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
