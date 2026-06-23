import React from 'react'
import './Resume.css'
import useInView from '../hooks/useInView'

export default function Resume() {
  const [cardRef, cardVisible] = useInView()

  return (
    <section id="resume" className="resume-section">
      <div className="orb orb-blue" style={{ width: 400, height: 400, top: '10%', right: '-8%', opacity: 0.2 }} />
      <div className="container">
        <div ref={cardRef} className={`glass-card resume-card reveal${cardVisible ? ' in-view' : ''}`}>
          <div className="resume-card__left">
            <div className="resume-icon">📄</div>
            <h2 className="resume-heading">Resume</h2>
            <p className="resume-text">
              Interested in learning more about my skills, projects, and qualifications?
              Download my resume for a detailed overview of my technical expertise and academic achievements.
            </p>
            <div className="resume-highlights">
              {['MERN Stack', 'REST APIs', 'JWT Auth', 'Responsive Design', 'AI Tools'].map(h => (
                <span key={h} className="resume-tag">{h}</span>
              ))}
            </div>
            <a
              href="#"
              className="btn-primary resume-btn"
              aria-label="Download resume PDF"
              download
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
          </div>

          <div className="resume-card__right" aria-hidden="true">
            <div className="resume-preview">
              <div className="rp-header">
                <div className="rp-avatar">SJ</div>
                <div>
                  <div className="rp-name">Subha Jayakumar</div>
                  <div className="rp-role">Full Stack Developer</div>
                </div>
              </div>
              <div className="rp-sections">
                {['Experience', 'Skills', 'Education', 'Certifications'].map(s => (
                  <div key={s} className="rp-section">
                    <div className="rp-section-label">{s}</div>
                    <div className="rp-lines">
                      <div className="rp-line" style={{ width: '80%' }} />
                      <div className="rp-line" style={{ width: '60%' }} />
                      {s === 'Skills' && <div className="rp-line" style={{ width: '70%' }} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="resume-glow" />
          </div>
        </div>
      </div>
    </section>
  )
}
