import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = ["Frontend Developer", "MERN Stack Developer", "UI/UX Enthusiast", "Problem Solver"];

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIdx((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="hero">
      {/* Animated background */}
      <div className="hero-grid" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="hero-content">
        <motion.div className="hero-text" variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Opportunities
          </motion.div>

          <motion.h1 className="hero-name" variants={item} style={{ whiteSpace: "nowrap" }}>
            I'm <span className="hero-name-gradient">Sathya</span>
          </motion.h1>

          <motion.p className="hero-role" variants={item}>
            <span>{displayed}</span>
            <span className="typing-cursor" />
          </motion.p>

          <motion.p className="hero-desc" variants={item}>
            A passionate MERN Stack Developer crafting high-performance web experiences.
            I turn ideas into elegant, scalable digital products.
          </motion.p>

          <motion.div className="hero-btns" variants={item}>
            <a href="#projects" className="btn-primary">
              🚀 View Projects
            </a>
            <a href="#contact" className="btn-secondary">
              💬 Let's Talk
            </a>
          </motion.div>

          <motion.div className="hero-stats" variants={item}>
            <div className="stat-item">
              <div className="stat-num">10+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">5+</div>
              <div className="stat-label">Technologies</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">100%</div>
              <div className="stat-label">Dedicated</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-image-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="hero-image-ring-inner" />
          </motion.div>
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop" 
            alt="Modern Bright Workspace" 
            className="profile-pic" 
          />
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
