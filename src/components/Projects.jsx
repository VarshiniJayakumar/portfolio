import React, { useState } from 'react'
import './Projects.css'
import useInView from '../hooks/useInView'

const projects = [
  {
    id: 1,
    title: 'Event Management Platform',
    description:
      'A responsive event management application that enables users to browse, manage, and interact with events through an intuitive interface. Features include user authentication, event CRUD operations, and real-time updates.',
    longDesc: [
      'Built with full MERN stack architecture for scalability',
      'JWT-based authentication and role-based access control',
      'Responsive design with Bootstrap for all screen sizes',
      'RESTful API design with Express.js and MongoDB',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bootstrap'],
    icon: '🎪',
    color: '#8B5CF6',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Zyra Digital Landing Page',
    description:
      'A modern digital agency landing page built with responsive design principles and professional UI components. Features smooth animations, glassmorphism effects, and optimized performance.',
    longDesc: [
      'Pixel-perfect responsive design with Tailwind CSS',
      'Smooth scroll animations and micro-interactions',
      'Glassmorphism UI components and gradient effects',
      'Optimized for performance and accessibility',
    ],
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    icon: '🌐',
    color: '#3B82F6',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Frontend',
  },
]

export default function Projects() {
  const [hovered, setHovered] = useState(null)
  const [headerRef, headerVisible] = useInView()
  const [gridRef, gridVisible]     = useInView()

  return (
    <section id="projects" className="projects">
      <div className="orb orb-purple" style={{ width: 450, height: 450, bottom: '-10%', right: '-5%', opacity: 0.3 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">What I've built</p>
          <h2 className="section-title">📂 Featured Projects</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Hands-on applications built using the MERN stack</p>
        </div>

        <div ref={gridRef} className={`projects__grid reveal${gridVisible ? ' in-view' : ''}`}>
          {projects.map((project) => (
            <article
              key={project.id}
              className={`glass-card project-card${hovered === project.id ? ' project-card--hovered' : ''}`}
              style={{ '--proj-color': project.color }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Top bar */}
              <div className="pc-topbar">
                <span className="pc-icon">{project.icon}</span>
                <span className="pc-category">{project.category}</span>
              </div>

              {/* Content */}
              <h3 className="pc-title">{project.title}</h3>
              <p className="pc-desc">{project.description}</p>

              {/* Feature list */}
              <ul className="pc-features">
                {project.longDesc.map((item) => (
                  <li key={item}>
                    <span className="pc-bullet">▸</span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="pc-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="pc-tag">{tag}</span>
                ))}
              </div>

              {/* Buttons */}
              <div className="pc-actions">
                <a
                  href={project.liveUrl}
                  className="btn-primary pc-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live demo of ${project.title}`}
                >
                  <span>🚀</span> Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  className="btn-outline pc-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View GitHub repository of ${project.title}`}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                  GitHub
                </a>
              </div>

              {/* Glow overlay */}
              <div className="pc-glow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
