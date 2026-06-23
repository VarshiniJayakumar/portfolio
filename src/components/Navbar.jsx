import React, { useState, useEffect, useRef } from 'react'
import './Navbar.css'

const links = [
  { label: 'Home',           href: '#home' },
  { label: 'About',          href: '#about' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Education',      href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
]

const sectionIds = links.map(l => l.href.slice(1))

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [active, setActive]       = useState('#home')
  const [menuOpen, setMenuOpen]   = useState(false)
  const isClickNavRef             = useRef(false)
  const clickTimeoutRef           = useRef(null)

  // Scroll-shadow effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver – highlight the section currently in viewport
  useEffect(() => {
    const observers = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          // Don't override while a click-triggered scroll is in progress
          if (isClickNavRef.current) return
          if (entry.isIntersecting) setActive(`#${id}`)
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const handleClick = (href) => {
    setActive(href)
    setMenuOpen(false)
    // Pause observer updates briefly so the click wins over scroll events
    isClickNavRef.current = true
    clearTimeout(clickTimeoutRef.current)
    clickTimeoutRef.current = setTimeout(() => {
      isClickNavRef.current = false
    }, 1200)
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo" onClick={() => handleClick('#home')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-name">Subha</span>
          <span className="logo-dot">.</span>
          <span className="logo-dev">dev</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`navbar__link${active === l.href ? ' active' : ''}`}
                onClick={() => handleClick(l.href)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#resume" className="btn-primary navbar__resume" onClick={() => handleClick('#resume')}>
              Resume
            </a>
          </li>
        </ul>

        <button
          className={`navbar__burger${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(m => !m)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
