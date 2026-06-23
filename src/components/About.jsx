import React, { useEffect, useRef } from 'react'

const About = () => {
  const sectionRef = useRef(null)

  const cards = [
    {
      icon: '💼',
      label: 'Experience',
      value: 'Fresher',
      sub: 'Fullstack Developer',
      color: 'violet',
    },
    {
      icon: '🎓',
      label: 'Education',
      value: 'BCA',
      sub: '2017 – 2020',
      color: 'cyan',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'India',
      sub: 'Open to Remote',
      color: 'pink',
    },
  ]

  const traits = [
    { emoji: '⚡', text: 'Fast learner & problem solver' },
    { emoji: '🛠️', text: 'MERN Stack specialist' },
    { emoji: '🎯', text: 'Detail-oriented & clean code advocate' },
    { emoji: '🚀', text: 'Actively seeking opportunities' },
  ]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const animEls = section.querySelectorAll(
      '.about-header, .about-card, .about-code-block, .about-desc, .about-trait, .about-cta'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about-visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    animEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      {/* Floating background orbs */}
      <div className="about-orb about-orb-1" />
      <div className="about-orb about-orb-2" />

      <div className="about-inner">
        {/* Header */}
        <div className="about-header about-anim-fadeup">
          <span className="section-tag">// who i am</span>
          <h2 className="section-title">
            About <span className="about-title-accent">Me</span>
          </h2>
          <div className="section-line"></div>
        </div>

        <div className="about-grid">
          {/* LEFT — Info Cards */}
          <div className="about-left">
            <div className="about-cards">
              {cards.map((card, i) => (
                <div
                  className={`about-card about-card--${card.color} about-anim-slide`}
                  key={i}
                  style={{ '--delay': `${i * 0.12}s` }}
                >
                  <div className={`about-card-icon ${card.color}`}>
                    <span>{card.icon}</span>
                  </div>
                  <div className="about-card-body">
                    <span className="about-card-label">{card.label}</span>
                    <span className="about-card-value">{card.value}</span>
                    <span className="about-card-sub">{card.sub}</span>
                  </div>
                  <div className="about-card-glow" />
                </div>
              ))}
            </div>

            {/* Code block */}
            <div className="about-code-block about-anim-fadeup">
              <span className="about-code-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-var">developer</span> = {'{'}
              </span>
              <span className="about-code-line about-code-indent">
                {'  '}name: <span className="code-string">"Sathya"</span>,
              </span>
              <span className="about-code-line about-code-indent">
                {'  '}stack: <span className="code-string">"MERN"</span>,
              </span>
              <span className="about-code-line about-code-indent">
                {'  '}status: <span className="code-cyan">"available"</span>,
              </span>
              <span className="about-code-line">{'}'}</span>
            </div>
          </div>

          {/* RIGHT — Bio */}
          <div className="about-right">
            <p className="about-desc about-anim-fadeup" style={{ '--delay': '0.05s' }}>
              Hi! I'm <span className="about-highlight">Sathya</span>, a motivated and passionate{' '}
              <span className="about-highlight">Fullstack Web Developer</span> specializing in the{' '}
              <span className="about-highlight-cyan">MERN stack</span>. I completed my BCA in 2020
              and have since been continuously sharpening my technical skills through real-world
              projects and hands-on learning.
            </p>
            <p
              className="about-desc about-desc--mt about-anim-fadeup"
              style={{ '--delay': '0.12s' }}
            >
              I enjoy turning ideas into elegant, scalable digital products — from clean UIs to
              robust APIs. I believe in writing{' '}
              <span className="about-highlight">clean, maintainable code</span> and building
              experiences that make a real difference.
            </p>

            {/* Traits */}
            <div className="about-traits">
              {traits.map((t, i) => (
                <div
                  className="about-trait about-anim-slide"
                  key={i}
                  style={{ '--delay': `${i * 0.1}s` }}
                >
                  <span className="about-trait-emoji">{t.emoji}</span>
                  <span className="about-trait-text">{t.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-cta about-anim-fadeup" style={{ '--delay': '0.2s' }}>
              <a href="#contact" className="btn-primary">
                💬 Let's Connect
              </a>
              <a href="/resume.pdf" download className="btn-secondary">
                📄 Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
