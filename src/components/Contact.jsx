import React, { useState } from 'react'
import './Contact.css'
import useInView from '../hooks/useInView'

const contactInfo = [
  { icon: '📧', label: 'Email',    value: 'subhajayakumar@email.com', href: 'mailto:subhajayakumar@email.com' },
  { icon: '📱', label: 'Phone',    value: '+91 XXXXX XXXXX',           href: 'tel:+91XXXXXXXXXX' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/subha',     href: 'https://linkedin.com' },
  { icon: '💻', label: 'GitHub',   value: 'github.com/subhajayakumar', href: 'https://github.com' },
  { icon: '📍', label: 'Location', value: 'Tamil Nadu, India',         href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})
  const [headerRef, headerVisible] = useInView()
  const [gridRef, gridVisible]     = useInView()

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const handleChange = (ev) => {
    setForm(f => ({ ...f, [ev.target.name]: ev.target.value }))
    if (errors[ev.target.name]) setErrors(e => ({ ...e, [ev.target.name]: '' }))
  }

  return (
    <section id="contact" className="contact">
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: '-15%', right: '-10%', opacity: 0.2 }} />
      <div className="orb orb-blue"   style={{ width: 350, height: 350, bottom: '-5%', left: '-5%',  opacity: 0.2 }} />
      <div className="container">
        <div ref={headerRef} className={`reveal${headerVisible ? ' in-view' : ''}`}>
          <p className="section-eyebrow">Get in touch</p>
          <h2 className="section-title">📬 Let's Build Something Together</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            I am currently open to internships, fresher roles, and entry-level software development opportunities.
          </p>
        </div>

        <div ref={gridRef} className={`contact__grid reveal${gridVisible ? ' in-view' : ''}`}>
          {/* Contact info */}
          <div className="contact__info">
            <h3 className="contact-info-heading">Contact Information</h3>
            <div className="contact-items">
              {contactInfo.map(c => (
                <div key={c.label} className="glass-card contact-item">
                  <span className="ci-icon">{c.icon}</span>
                  <div>
                    <p className="ci-label">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="ci-value" target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                        {c.value}
                      </a>
                    ) : (
                      <p className="ci-value">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-availability">
              <span className="badge-dot" style={{ background: '#22c55e', display: 'inline-block', width: 10, height: 10, borderRadius: '50%', animation: 'pulse-glow 1.5s ease-in-out infinite' }} />
              <span>Available for new opportunities</span>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card contact__form-card">
            {sent ? (
              <div className="contact-success" role="alert">
                <span className="success-icon">✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I'll get back to you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      id="name" name="name" type="text"
                      value={form.name} onChange={handleChange}
                      placeholder="John Doe"
                      className={errors.name ? 'input-error' : ''}
                      aria-describedby={errors.name ? 'name-err' : undefined}
                    />
                    {errors.name && <span id="name-err" className="field-error">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email" name="email" type="email"
                      value={form.email} onChange={handleChange}
                      placeholder="john@example.com"
                      className={errors.email ? 'input-error' : ''}
                      aria-describedby={errors.email ? 'email-err' : undefined}
                    />
                    {errors.email && <span id="email-err" className="field-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject" name="subject" type="text"
                    value={form.subject} onChange={handleChange}
                    placeholder="Job Opportunity / Collaboration"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message"
                    value={form.message} onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    className={errors.message ? 'input-error' : ''}
                    aria-describedby={errors.message ? 'msg-err' : undefined}
                  />
                  {errors.message && <span id="msg-err" className="field-error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn-primary contact-submit">
                  <span>✉️</span> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
