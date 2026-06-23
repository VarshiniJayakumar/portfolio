import React from 'react'
import './GitHubStats.css'
import useInView from '../hooks/useInView'

const stats = [
  { icon: '📦', label: 'Total Repositories', value: '10+' },
  { icon: '⭐', label: 'Stars Earned', value: '5+' },
  { icon: '🔀', label: 'Pull Requests', value: '20+' },
  { icon: '✅', label: 'Commits (2026)', value: '100+' },
]

const topLanguages = [
  { name: 'JavaScript', pct: 45, color: '#F7DF1E' },
  { name: 'React JSX',  pct: 28, color: '#61DAFB' },
  { name: 'CSS',        pct: 15, color: '#3B82F6' },
  { name: 'HTML',       pct: 12, color: '#E34F26' },
]

const contributions = Array.from({ length: 7 * 15 }, (_, i) => ({
  id: i,
  level: Math.floor(Math.random() * 5),
}))

const levelColors = ['rgba(255,255,255,0.05)', '#1a0a2e', '#5b2a8a', '#8B5CF6', '#a78bfa']

export default function GitHubStats() {
  const [headerRef, headerVisible] = useInView()
  const [statsRef, statsVisible]   = useInView()

  return (
    <section id="github" className="github-stats">
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">Open source activity</p>
          <h2 className="section-title">⭐ GitHub Statistics</h2>
          <div className="section-divider" />
          <p className="section-subtitle">A snapshot of my open source contributions</p>
        </div>

        {/* Stat cards */}
        <div ref={statsRef} className={`gh-stat-grid reveal${statsVisible ? ' in-view' : ''}`}>
          {stats.map(s => (
            <div key={s.label} className="glass-card gh-stat-card">
              <span className="gh-stat-icon">{s.icon}</span>
              <span className="gh-stat-val">{s.value}</span>
              <span className="gh-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="gh-lower">
          {/* Contribution graph */}
          <div className="glass-card gh-contrib-card">
            <h3 className="gh-card-heading">Contribution Graph</h3>
            <div className="contrib-grid" aria-label="GitHub contribution graph">
              {contributions.map(c => (
                <div
                  key={c.id}
                  className="contrib-cell"
                  style={{ background: levelColors[c.level] }}
                  title={`Level ${c.level}`}
                />
              ))}
            </div>
            <div className="contrib-legend">
              <span className="cl-label">Less</span>
              {levelColors.map((col, i) => (
                <div key={i} className="contrib-cell" style={{ background: col, width: 12, height: 12 }} />
              ))}
              <span className="cl-label">More</span>
            </div>
          </div>

          {/* Top languages */}
          <div className="glass-card gh-lang-card">
            <h3 className="gh-card-heading">Top Languages</h3>
            <div className="lang-pie">
              {topLanguages.map(lang => (
                <div key={lang.name} className="lang-row">
                  <div className="lang-meta">
                    <span className="lang-dot" style={{ background: lang.color }} />
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-pct">{lang.pct}%</span>
                  </div>
                  <div className="lang-bar">
                    <div className="lang-fill" style={{ '--w': `${lang.pct}%`, '--c': lang.color }} />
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
