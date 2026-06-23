import React, { useEffect, useRef } from "react";

const projects = [
  {
    title: "Expense Tracker",
    description: "A comprehensive application to manage personal finances, track daily income and expenses, and visualize spending habits with interactive charts.",
    icon: "💰",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    demoLink: "https://expense-backend-g6wf.vercel.app/",
    codeLink: "#"
  },
  {
    title: "Medicare Platform",
    description: "A healthcare management system for booking doctor appointments, managing patient records securely, and streamlining hospital workflows.",
    icon: "🏥",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    demoLink: "https://medifront-brown.vercel.app/",
    codeLink: "#"
  }
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animEls = section.querySelectorAll(
      '.projects-header, .project-card'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('projects-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    animEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      {/* Floating ambient orbs */}
      <div className="projects-orb projects-orb-1" />
      <div className="projects-orb projects-orb-2" />

      <div className="projects-inner">
        {/* Header */}
        <div className="projects-header projects-anim-fadeup">
          <span className="section-tag">// my work</span>
          <h2 className="section-title">
            Trending <span className="projects-title-accent">Projects</span> 🚀
          </h2>
          <div className="section-line" />
          <p className="projects-subtitle">
            A selection of my recent work, showcasing frontend and backend capabilities.
          </p>
        </div>

        <div className="project-list">
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card projects-anim-fadeup"
              style={{ '--delay': `${i * 0.15}s` }}
            >
              <div className="project-top">
                <div className="project-icon">{p.icon}</div>
                <div className="project-links">
                  <a href={p.codeLink} className="project-link" aria-label="Code" target="_blank" rel="noopener noreferrer">
                    {'{ }'}
                  </a>
                  <a href={p.demoLink} className="project-link" aria-label="Live Demo" target="_blank" rel="noopener noreferrer">
                    ↗
                  </a>
                </div>
              </div>
              
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              
              <div className="project-tags">
                {p.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
