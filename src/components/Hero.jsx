import React, { useState, useEffect } from 'react'
import './Hero.css'

const roles = ['Full Stack Developer', 'MERN Stack Developer', 'Software Engineer']

const techIcons = [
  { label: 'React',    color: '#61DAFB', symbol: '⚛' },
  { label: 'Node',     color: '#68A063', symbol: '⬡' },
  { label: 'MongoDB',  color: '#47A248', symbol: '🍃' },
  { label: 'Express',  color: '#ffffff', symbol: '⚡' },
  { label: 'JS',       color: '#F7DF1E', symbol: 'JS' },
  { label: 'Tailwind', color: '#06B6D4', symbol: '🌊' },
]

export default function Hero() {
  const [roleIdx, setRoleIdx]   = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping]     = useState(true)
  const [charIdx, setCharIdx]   = useState(0)

  useEffect(() => {
    const current = roles[roleIdx]
    if (typing) {
      if (charIdx < current.length) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIdx + 1))
          setCharIdx(c => c + 1)
        }, 80)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIdx - 1))
          setCharIdx(c => c - 1)
        }, 45)
        return () => clearTimeout(t)
      } else {
        setRoleIdx(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
  }, [charIdx, typing, roleIdx])

  return (
    <section id="home" className="hero bg-grid">
      {/* Orbs */}
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, left: -100 }} />
      <div className="orb orb-blue"   style={{ width: 400, height: 400, bottom: -50, right: -50 }} />

      <div className="container hero__inner">
        {/* Left */}
        <div className="hero__left animate-fadeInLeft">
          <div className="hero__badge">
            <span className="badge-dot" />
            Available for opportunities
          </div>

          <p className="hero__greeting">👋 Hello, I'm</p>
          <h1 className="hero__name">
            <span className="name-highlight">SUBHA</span>{' '}
            <span className="name-highlight">JAYAKUMAR</span>
          </h1>

          <div className="hero__role-wrapper">
            <span className="hero__role-static">Aspiring </span>
            <span className="hero__role-typed">{displayed}</span>
            <span className="hero__cursor" aria-hidden="true">|</span>
          </div>

          <div className="hero__tech-tags">
            {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'].map(t => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>

          <p className="hero__bio">
            B.Sc. Information Technology Graduate and MCA Student with hands-on experience
            in building scalable web applications using the MERN Stack. Passionate about
            creating responsive user experiences and solving real-world problems through technology.
          </p>

          <div className="hero__cta">
            <a href="#projects" className="btn-primary">
              <span>🚀</span> View Projects
            </a>
            <a href="#resume" className="btn-outline">
              <span>📄</span> Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              <span>✉️</span> Contact Me
            </a>
          </div>

          <div className="hero__socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="mailto:subha@email.com" className="social-link" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>

        {/* Right – animated illustration */}
        <div className="hero__right animate-fadeInRight">
          <div className="hero__illustration">
            <div className="illustration__glow" />
            <div className="illustration__ring ring1" />
            <div className="illustration__ring ring2" />
            <div className="illustration__core">
              <div className="core__code">
                <CodeWindow />
              </div>
            </div>

            {/* Floating icons */}
            {techIcons.map((icon, i) => (
              <div
                key={icon.label}
                className="floating-icon"
                style={{
                  '--color': icon.color,
                  '--delay': `${i * 0.5}s`,
                  '--angle': `${(i / techIcons.length) * 360}deg`,
                  animationDelay: `${i * 0.5}s`,
                  top: `${15 + Math.sin((i / techIcons.length) * Math.PI * 2) * 38}%`,
                  left: `${50 + Math.cos((i / techIcons.length) * Math.PI * 2) * 44}%`,
                }}
                aria-hidden="true"
              >
                <span>{icon.symbol}</span>
                <span className="fi-label">{icon.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-cue" aria-hidden="true">
        <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        <span>Scroll</span>
      </div>
    </section>
  )
}

function CodeWindow() {
  return (
    <div className="code-window">
      <div className="cw-header">
        <span className="cw-dot" style={{ background: '#FF5F57' }} />
        <span className="cw-dot" style={{ background: '#FFBD2E' }} />
        <span className="cw-dot" style={{ background: '#28C840' }} />
        <span className="cw-filename">portfolio.jsx</span>
      </div>
      <pre className="cw-body">
        <code>
          <span className="kw">const</span>{' '}
          <span className="fn">Developer</span>{' = () => {\n'}
          {'  '}<span className="kw">return</span>{' (\n'}
          {'    <'}<span className="tag">div</span>{' '}<span className="attr">className</span>
          {'='}<span className="str">"mern"</span>{'>\n'}
          {'      <'}<span className="tag">Name</span>{' />\n'}
          {'      <'}<span className="tag">Skills</span>{' />\n'}
          {'      <'}<span className="tag">Projects</span>{' />\n'}
          {'    </'}<span className="tag">div</span>{'>\n'}
          {'  )\n}'}
        </code>
      </pre>
    </div>
  )
}
