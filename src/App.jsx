import React from 'react'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import About         from './components/About'
import Skills        from './components/Skills'
import Projects      from './components/Projects'
import Education     from './components/Education'
import Certifications from './components/Certifications'
import WhyHireMe     from './components/WhyHireMe'
import GitHubStats   from './components/GitHubStats'
import Resume        from './components/Resume'
import Contact       from './components/Contact'
import Footer        from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <WhyHireMe />
        <GitHubStats />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
