import React from 'react'
import './WhyHireMe.css'
import useInView from '../hooks/useInView'

const reasons = [
  {
    icon: '⚡',
    title: 'Fast Learner',
    desc: 'Quickly adapt to new technologies and development environments.',
    color: '#F59E0B',
  },
  {
    icon: '🌐',
    title: 'Full Stack Knowledge',
    desc: 'Capable of developing both frontend and backend solutions.',
    color: '#3B82F6',
  },
  {
    icon: '🧩',
    title: 'Problem Solver',
    desc: 'Focused on creating efficient and scalable solutions.',
    color: '#8B5CF6',
  },
  {
    icon: '🤝',
    title: 'Team Player',
    desc: 'Strong communication and collaboration skills.',
    color: '#22c55e',
  },
]

export default function WhyHireMe() {
  const [headerRef, headerVisible] = useInView()
  const [gridRef, gridVisible]     = useInView()

  return (
    <section id="why-hire" className="why-hire">
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: '-10%', left: '30%', opacity: 0.12 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">Why choose me</p>
          <h2 className="section-title">💼 Why Hire Me</h2>
          <div className="section-divider" />
          <p className="section-subtitle">What sets me apart as a developer</p>
        </div>

        <div ref={gridRef} className={`whm-grid reveal${gridVisible ? ' in-view' : ''}`}>
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="glass-card whm-card"
              style={{ '--whm-color': r.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="whm-icon-wrap">
                <span className="whm-icon">{r.icon}</span>
                <div className="whm-icon-glow" aria-hidden="true" />
              </div>
              <h3 className="whm-title">{r.title}</h3>
              <p className="whm-desc">{r.desc}</p>
              <div className="whm-accent" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
