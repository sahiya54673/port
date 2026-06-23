import React, { useEffect, useRef, useState } from "react";

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "", msg: "" });

  /* ── scroll‑reveal animation ── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animEls = section.querySelectorAll(
      ".contact-header, .contact-left, .contact-right"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("contact-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    animEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── auto‑dismiss toast ── */
  useEffect(() => {
    if (!toast.show) return;
    const t = setTimeout(
      () => setToast({ show: false, type: "", msg: "" }),
      5000
    );
    return () => clearTimeout(t);
  }, [toast.show]);

  /* ── send message via FormSubmit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const name = formRef.current.querySelector('[name="name"]').value;
    const email = formRef.current.querySelector('[name="email"]').value;
    const message = formRef.current.querySelector('[name="message"]').value;

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/sahiya54673@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Name: name,
            Email: email,
            Message: message,
            _subject: "New Portfolio Message from " + name,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await res.json();
      console.log("FormSubmit response:", data);

      if (data.success) {
        setToast({
          show: true,
          type: "success",
          msg: "🎉 Message sent successfully! I'll get back to you soon.",
        });
        formRef.current.reset();
      } else {
        throw new Error(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error("Form error:", err);
      setToast({
        show: true,
        type: "error",
        msg: "⚠️ Failed to send. Please try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      {/* Floating ambient orbs */}
      <div className="contact-orb contact-orb-1" />
      <div className="contact-orb contact-orb-2" />

      {/* ── Toast notification ── */}
      {toast.show && (
        <div className={`contact-toast contact-toast--${toast.type}`}>
          <span>{toast.msg}</span>
          <button
            className="contact-toast-close"
            onClick={() => setToast({ show: false, type: "", msg: "" })}
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      <div className="contact-inner">
        {/* LEFT COLUMN */}
        <div
          className="contact-left contact-anim-slide"
          style={{ "--delay": "0s" }}
        >
          <div className="contact-header">
            <span className="section-tag">// let's talk</span>
            <h2 className="section-title">
              Get in <span className="contact-title-accent">Touch</span> 📩
            </h2>
            <div className="section-line" />
            <p className="contact-subtitle">
              Have a question, a project idea, or just want to say hi? I'm
              currently open for new opportunities and collaborations.
            </p>
          </div>

          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-info-icon">📧</div>
              <div className="contact-info-text-group">
                <span className="contact-info-label">Email</span>
                <span className="contact-info-text">
                  sahiya54673@gmail.com
                </span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">📍</div>
              <div className="contact-info-text-group">
                <span className="contact-info-label">Location</span>
                <span className="contact-info-text">
                  India (Open to Remote)
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN – FORM */}
        <div
          className="contact-right contact-anim-fadeup"
          style={{ "--delay": "0.1s" }}
        >
          <form
            ref={formRef}
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="How can I help you?"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={sending}
            >
              {sending ? (
                <>
                  <span className="btn-spinner" /> Sending…
                </>
              ) : (
                <>
                  Send Message <span className="btn-icon">✨</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
