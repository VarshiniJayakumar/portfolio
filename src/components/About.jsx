import React from 'react'
import './About.css'
import useInView from '../hooks/useInView'

const competencies = [
  { icon: '🌐', title: 'Full Stack Web Development', sub: 'MERN Stack' },
  { icon: '🔌', title: 'RESTful API Development', sub: 'Node + Express' },
  { icon: '🔐', title: 'Authentication & Authorization', sub: 'JWT' },
  { icon: '📱', title: 'Responsive UI Design', sub: 'React + Tailwind' },
  { icon: '🗄️', title: 'Database Design & Management', sub: 'MongoDB' },
  { icon: '⚡', title: 'Real-Time Application Development', sub: 'WebSockets' },
]

export default function About() {
  const [headerRef, headerVisible] = useInView()
  const [bioRef, bioVisible]       = useInView()
  const [compRef, compVisible]     = useInView()

  return (
    <section id="about" className="about">
      <div className="orb orb-purple" style={{ width: 400, height: 400, top: '10%', right: '-10%', opacity: 0.4 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">Get to know me</p>
          <h2 className="section-title">👨‍💻 About Me</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Passionate developer building modern web experiences</p>
        </div>

        <div className="about__grid">
          {/* Bio card */}
          <div ref={bioRef} className={`glass-card about__bio-card reveal-left${bioVisible ? ' in-view' : ''}`}>
            <div className="about__avatar">
              <div className="avatar-ring" />
              <div className="avatar-inner">SJ</div>
              <div className="avatar-status">
                <span className="badge-dot" style={{ background: '#22c55e', display: 'inline-block', width: 10, height: 10, borderRadius: '50%' }} />
              </div>
            </div>

            <div className="about__bio-text">
              <p>
                I am a <span className="highlight">B.Sc. Information Technology</span> graduate (2020–2023) and
                currently pursuing a <span className="highlight">Master of Computer Applications (MCA)</span> at
                SRM University (2026–2028).
              </p>
              <p>
                I completed the <span className="highlight">IITM Pravartak Certified Full Stack Development Course
                with AI Tools</span> in June 2026, achieving an aggregate score of <span className="highlight">83%</span>.
              </p>
              <p>
                I have practical experience developing modern web applications using React.js, Node.js, Express.js,
                MongoDB, REST APIs, JWT Authentication, and responsive UI design.
              </p>
              <p>
                Currently seeking opportunities as a <span className="highlight">Software Developer</span>,{' '}
                <span className="highlight">Full Stack Developer</span>,{' '}
                <span className="highlight">Frontend Developer</span>, or{' '}
                <span className="highlight">MERN Stack Developer</span>.
              </p>
            </div>

            <div className="about__stats">
              {[
                { val: '83%',  label: 'IITM Score' },
                { val: '2+',   label: 'Projects Built' },
                { val: 'MCA',  label: 'Pursuing' },
                { val: '2026', label: 'Certified' },
              ].map(s => (
                <div key={s.label} className="stat-item">
                  <span className="stat-val">{s.val}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Competencies */}
          <div ref={compRef} className={`about__competencies reveal-right${compVisible ? ' in-view' : ''}`}>
            <h3 className="comp-heading">🚀 Core Competencies</h3>
            <div className="comp-grid">
              {competencies.map((c, i) => (
                <div
                  key={c.title}
                  className="glass-card comp-card"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span className="comp-icon">{c.icon}</span>
                  <div>
                    <p className="comp-title">{c.title}</p>
                    <p className="comp-sub">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
