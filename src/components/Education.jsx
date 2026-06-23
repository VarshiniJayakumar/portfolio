import React from 'react'
import './Education.css'
import useInView from '../hooks/useInView'

const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'SRM University',
    period: '2026 – 2028',
    status: 'Currently Pursuing',
    statusColor: '#22c55e',
    icon: '🎓',
    color: '#8B5CF6',
    highlights: [
      'Advanced Software Engineering',
      'Cloud Computing & DevOps',
      'Full Stack Development',
      'AI & Machine Learning Fundamentals',
    ],
  },
  {
    degree: 'Bachelor of Science — Information Technology',
    short: 'B.Sc. IT',
    institution: 'Anna University Affiliated College',
    period: '2020 – 2023',
    status: 'Completed',
    statusColor: '#3B82F6',
    icon: '🏫',
    color: '#3B82F6',
    highlights: [
      'Core Computer Science Fundamentals',
      'Database Management Systems',
      'Web Technologies',
      'Software Development Lifecycle',
    ],
  },
]

const timeline = [
  { year: '2020', label: 'Started B.Sc. IT', icon: '📚' },
  { year: '2023', label: 'B.Sc. IT Completed', icon: '🎓' },
  { year: '2026', label: 'IITM Pravartak Certified', icon: '🏆' },
  { year: '2026', label: 'Started MCA @ SRM', icon: '🎯' },
  { year: '2028', label: 'Software Developer', icon: '💼', future: true },
]

export default function Education() {
  const [headerRef, headerVisible]   = useInView()
  const [timelineRef, tlVisible]     = useInView()
  const [cardsRef, cardsVisible]     = useInView()

  return (
    <section id="education" className="education">
      <div className="orb orb-blue" style={{ width: 400, height: 400, top: '5%', right: '-8%', opacity: 0.25 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">Academic background</p>
          <h2 className="section-title">🎓 Education</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Building a strong foundation in computer science</p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className={`edu-timeline reveal${tlVisible ? ' in-view' : ''}`} aria-label="Career timeline">
          {timeline.map((item, i) => (
            <div key={i} className={`tl-step${item.future ? ' tl-step--future' : ''}`}>
              <div className="tl-icon">{item.icon}</div>
              <div className="tl-year">{item.year}</div>
              <div className="tl-label">{item.label}</div>
              {i < timeline.length - 1 && <div className="tl-line" />}
            </div>
          ))}
        </div>

        {/* Cards */}
        <div ref={cardsRef} className={`edu-cards reveal${cardsVisible ? ' in-view' : ''}`}>
          {education.map((edu, i) => (
            <div
              key={edu.short}
              className="glass-card edu-card"
              style={{ '--edu-color': edu.color, animationDelay: `${i * 0.15}s` }}
            >
              <div className="edu-card__left">
                <div className="edu-icon-wrap" style={{ background: `rgba(${edu.color === '#8B5CF6' ? '139,92,246' : '59,130,246'},0.15)` }}>
                  <span className="edu-icon">{edu.icon}</span>
                </div>
                <span className="edu-short" style={{ color: edu.color }}>{edu.short}</span>
              </div>

              <div className="edu-card__body">
                <div className="edu-header">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <span
                    className="edu-status"
                    style={{ background: `${edu.statusColor}20`, color: edu.statusColor, border: `1px solid ${edu.statusColor}40` }}
                  >
                    {edu.status === 'Currently Pursuing' ? '🟢 ' : '✅ '}
                    {edu.status}
                  </span>
                </div>

                <p className="edu-institution">
                  <span>🏛</span> {edu.institution}
                </p>
                <p className="edu-period">
                  <span>📅</span> {edu.period}
                </p>

                <div className="edu-highlights">
                  {edu.highlights.map(h => (
                    <span key={h} className="edu-highlight">{h}</span>
                  ))}
                </div>
              </div>

              <div className="edu-card__accent" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
