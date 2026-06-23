import React from 'react'
import './Certifications.css'
import useInView from '../hooks/useInView'

const cert = {
  org: 'IITM Pravartak',
  title: 'Certified Full Stack Development Course with AI Tools',
  completed: 'June 2026',
  score: '83%',
  badge: '🏆',
  skills: [
    'React.js', 'Node.js', 'Express.js', 'MongoDB',
    'REST APIs', 'JWT Authentication', 'Tailwind CSS',
    'Git & GitHub', 'AI-Assisted Development',
  ],
}

export default function Certifications() {
  const [headerRef, headerVisible] = useInView()
  const [cardRef, cardVisible]     = useInView()

  return (
    <section id="certifications" className="certifications">
      <div className="orb orb-purple" style={{ width: 400, height: 400, bottom: '5%', left: '-5%', opacity: 0.25 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">My credentials</p>
          <h2 className="section-title">🏆 Certification</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Industry-recognized credentials validating my expertise</p>
        </div>

        <div ref={cardRef} className={`cert-wrapper reveal${cardVisible ? ' in-view' : ''}`}>
          <div className="glass-card cert-card">
            {/* Left accent strip */}
            <div className="cert-strip" aria-hidden="true" />

            {/* Badge */}
            <div className="cert-badge-wrap">
              <div className="cert-badge-ring" />
              <div className="cert-badge">{cert.badge}</div>
            </div>

            {/* Body */}
            <div className="cert-body">
              <div className="cert-meta-row">
                <span className="cert-org">{cert.org}</span>
                <span className="cert-verified">✓ Verified</span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>

              <div className="cert-info-grid">
                <div className="cert-info-item">
                  <span className="cert-info-label">📅 Completed</span>
                  <span className="cert-info-val">{cert.completed}</span>
                </div>
                <div className="cert-info-item">
                  <span className="cert-info-label">📊 Score</span>
                  <span className="cert-info-val cert-score">{cert.score}</span>
                </div>
              </div>

              {/* Score bar */}
              <div className="cert-score-bar">
                <div className="cert-score-fill" style={{ '--score': '83%' }} />
                <div className="cert-score-markers">
                  <span>0%</span>
                  <span>50%</span>
                  <span>83%</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="cert-skills-section">
                <h4 className="cert-skills-heading">Skills Acquired</h4>
                <div className="cert-skills">
                  {cert.skills.map(s => (
                    <span key={s} className="cert-skill">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Glow */}
            <div className="cert-glow" aria-hidden="true" />
          </div>

          {/* Side stats */}
          <div className="cert-stats">
            {[
              { icon: '📚', label: 'Course Duration', value: '6 Months' },
              { icon: '⭐', label: 'Aggregate Score', value: '83%' },
              { icon: '🛠', label: 'Technologies', value: '9+' },
              { icon: '📜', label: 'Certification Year', value: '2026' },
            ].map(stat => (
              <div key={stat.label} className="glass-card cert-stat-card">
                <span className="cs-icon">{stat.icon}</span>
                <span className="cs-val">{stat.value}</span>
                <span className="cs-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
