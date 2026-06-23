import React, { useEffect, useRef } from 'react'

const skillCategories = [
  {
    label: 'Frontend',
    color: 'violet',
    icon: '🎨',
    skills: [
      { name: 'HTML5',       icon: '🌐', level: 95 },
      { name: 'CSS3',        icon: '🎨', level: 90 },
      { name: 'JavaScript',  icon: '⚡', level: 85 },
      { name: 'React',       icon: '⚛️', level: 82 },
      { name: 'Bootstrap',   icon: '📐', level: 80 },
      { name: 'jQuery',      icon: '🔗', level: 75 },
    ],
  },
  {
    label: 'Backend',
    color: 'cyan',
    icon: '⚙️',
    skills: [
      { name: 'Node.js',   icon: '🟢', level: 80 },
      { name: 'Express',   icon: '🚂', level: 78 },
      { name: 'MongoDB',   icon: '🍃', level: 75 },
      { name: 'REST APIs', icon: '🔌', level: 80 },
    ],
  },
  {
    label: 'Tools & Other',
    color: 'pink',
    icon: '🛠️',
    skills: [
      { name: 'GitHub',  icon: '🐙', level: 85 },
      { name: 'VS Code', icon: '💻', level: 90 },
      { name: 'npm',     icon: '📦', level: 80 },
    ],
  },
]

const colorMap = {
  violet: { bar: '#7c3aed', glow: 'rgba(124,58,237,0.35)', tag: 'rgba(124,58,237,0.15)', border: 'rgba(124,58,237,0.4)' },
  cyan:   { bar: '#06b6d4', glow: 'rgba(6,182,212,0.35)',  tag: 'rgba(6,182,212,0.15)',   border: 'rgba(6,182,212,0.4)' },
  pink:   { bar: '#ec4899', glow: 'rgba(236,72,153,0.35)', tag: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.4)' },
}

const Skills = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const animEls = section.querySelectorAll(
      '.skills-header, .skill-category, .skill-item, .skills-badge-strip'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('skills-visible')
            // Animate bars inside skill items
            const bar = entry.target.querySelector('.skill-bar-fill')
            if (bar) {
              setTimeout(() => {
                bar.style.width = bar.dataset.level + '%'
              }, 200)
            }
          }
        })
      },
      { threshold: 0.05 }
    )

    animEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      {/* Ambient orbs */}
      <div className="skills-orb skills-orb-1" />
      <div className="skills-orb skills-orb-2" />

      <div className="skills-inner">
        {/* Header */}
        <div className="skills-header skills-anim-fadeup">
          <span className="section-tag">// what i know</span>
          <h2 className="section-title">
            My <span className="skills-title-accent">Skills</span>
          </h2>
          <div className="section-line" />
          <p className="skills-subtitle">
            A curated set of technologies I work with — from pixel-perfect UIs to
            production-ready backends.
          </p>
        </div>

        {/* Categories */}
        <div className="skills-categories">
          {skillCategories.map((cat, ci) => {
            const c = colorMap[cat.color]
            return (
              <div
                key={cat.label}
                className="skill-category skills-anim-fadeup"
                style={{ '--delay': `${ci * 0.1}s` }}
              >
                {/* Category tag */}
                <div
                  className="skill-category-label"
                  style={{ background: c.tag, borderColor: c.border }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </div>

                {/* Skill rows */}
                <div className="skill-items">
                  {cat.skills.map((sk, si) => (
                    <div
                      key={sk.name}
                      className="skill-item skills-anim-slide"
                      style={{ '--delay': `${ci * 0.1 + si * 0.07}s` }}
                    >
                      <div className="skill-item-top">
                        <div className="skill-item-left">
                          <span className="skill-item-icon">{sk.icon}</span>
                          <span className="skill-item-name">{sk.name}</span>
                        </div>
                        <span
                          className="skill-item-pct"
                          style={{ color: c.bar }}
                        >
                          {sk.level}%
                        </span>
                      </div>
                      <div className="skill-bar-track">
                        <div
                          className="skill-bar-fill"
                          data-level={sk.level}
                          style={{
                            background: `linear-gradient(90deg, ${c.bar}, ${c.bar}99)`,
                            boxShadow: `0 0 10px ${c.glow}`,
                            width: '0%',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom badge strip */}
        <div className="skills-badge-strip skills-anim-fadeup" style={{ '--delay': '0.3s' }}>
          {['MERN Stack', 'REST APIs', 'Responsive Design', 'Git & GitHub', 'Agile Mindset'].map(
            (tag) => (
              <span key={tag} className="skills-badge">
                {tag}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default Skills