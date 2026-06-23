import React, { useState } from 'react'
import './Skills.css'
import useInView from '../hooks/useInView'

const skillGroups = [
  {
    category: 'Frontend Development',
    icon: '🎨',
    color: '#61DAFB',
    skills: [
      { name: 'React.js',          level: 85 },
      { name: 'Tailwind CSS',      level: 80 },
      { name: 'HTML5',             level: 95 },
      { name: 'CSS3',              level: 90 },
      { name: 'JavaScript (ES6+)', level: 82 },
      { name: 'Bootstrap',         level: 78 },
      { name: 'Responsive Design', level: 88 },
    ],
  },
  {
    category: 'Backend Development',
    icon: '⚙️',
    color: '#68A063',
    skills: [
      { name: 'Node.js',     level: 80 },
      { name: 'Express.js',  level: 78 },
      { name: 'RESTful APIs', level: 82 },
    ],
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: '#47A248',
    skills: [
      { name: 'MongoDB',         level: 78 },
      { name: 'Database Design', level: 72 },
    ],
  },
  {
    category: 'Authentication & Security',
    icon: '🔐',
    color: '#F59E0B',
    skills: [
      { name: 'JWT Authentication', level: 80 },
      { name: 'Authorization',      level: 75 },
    ],
  },
  {
    category: 'APIs & Tools',
    icon: '🔧',
    color: '#3B82F6',
    skills: [
      { name: 'Postman',  level: 82 },
      { name: 'REST APIs', level: 85 },
      { name: 'Git',      level: 80 },
      { name: 'GitHub',   level: 80 },
      { name: 'VS Code',  level: 90 },
    ],
  },
  {
    category: 'Payments & Integrations',
    icon: '💳',
    color: '#8B5CF6',
    skills: [
      { name: 'Stripe',    level: 65 },
      { name: 'Razorpay',  level: 60 },
    ],
  },
  {
    category: 'AI & Development',
    icon: '🤖',
    color: '#EC4899',
    skills: [
      { name: 'AI Tools',          level: 75 },
      { name: 'Prompt Engineering', level: 78 },
      { name: 'Problem Solving',    level: 82 },
    ],
  },
]

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(null)
  const [headerRef, headerVisible] = useInView()
  const [gridRef, gridVisible]     = useInView()

  return (
    <section id="skills" className="skills">
      <div className="orb orb-blue" style={{ width: 350, height: 350, top: '20%', left: '-8%', opacity: 0.3 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">What I work with</p>
          <h2 className="section-title">🛠 Technical Skills</h2>
          <div className="section-divider" />
          <p className="section-subtitle">A comprehensive overview of my technical expertise</p>
        </div>

        {/* Tech marquee */}
        <TechMarquee />

        <div ref={gridRef} className={`skills__grid reveal${gridVisible ? ' in-view' : ''}`}>
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className={`glass-card skill-group${activeGroup === gi ? ' skill-group--active' : ''}`}
              style={{ '--group-color': group.color, animationDelay: `${gi * 0.1}s` }}
              onClick={() => setActiveGroup(activeGroup === gi ? null : gi)}
            >
              <div className="sg-header">
                <span className="sg-icon">{group.icon}</span>
                <div>
                  <h3 className="sg-title">{group.category}</h3>
                  <p className="sg-count">{group.skills.length} skills</p>
                </div>
                <span className="sg-arrow">{activeGroup === gi ? '▲' : '▼'}</span>
              </div>

              <div className={`sg-skills${activeGroup === gi ? ' sg-skills--open' : ''}`}>
                {group.skills.map((skill, si) => (
                  <div key={skill.name} className="skill-item" style={{ animationDelay: `${si * 0.06}s` }}>
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ '--width': `${skill.level}%`, '--color': group.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Collapsed tag cloud */}
              {activeGroup !== gi && (
                <div className="sg-tags">
                  {group.skills.slice(0, 4).map(s => (
                    <span key={s.name} className="sg-tag">{s.name}</span>
                  ))}
                  {group.skills.length > 4 && (
                    <span className="sg-tag sg-tag--more">+{group.skills.length - 4}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="skills__hint">Click any card to expand skills with proficiency bars</p>
      </div>
    </section>
  )
}

const allTech = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript',
  'Tailwind CSS', 'HTML5', 'CSS3', 'Git', 'GitHub', 'REST APIs',
  'JWT', 'Postman', 'Bootstrap', 'VS Code', 'Stripe', 'Razorpay',
]

function TechMarquee() {
  const doubled = [...allTech, ...allTech]
  return (
    <div className="marquee-wrapper" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((t, i) => (
          <span key={i} className="marquee-item">{t}</span>
        ))}
      </div>
    </div>
  )
}
