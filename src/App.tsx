import { useState, useEffect, useRef } from "react";
import "./index.css";

const FACEBOOK_URL = "https://www.facebook.com/p/Swar-Sudha-Sangeet-Classes-100057205279256";
const PHONE = "9604642809";
const PHONE_DISPLAY = "9604642809";

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div ref={ref} className={`fade-in-up ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar" style={{ boxShadow: scrolled ? "0 4px 30px rgba(246,210,2,0.2)" : undefined }}>
        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
          <img src="/logo.jpg" alt="Swarasudha Sangeet Vidyalay Logo" />
          <div className="navbar-logo-text">
            <div>Swarasudha</div>
            <div style={{ opacity: 0.75, fontWeight: 600, fontSize: "0.8rem" }}>Sangeet Vidyalay</div>
          </div>
        </a>

        <ul className="navbar-menu">
          {["home", "about", "courses", "location", "contact"].map((item) => (
            <li key={item}>
              <a href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : undefined }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : undefined }} />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {["home", "about", "courses", "location", "contact"].map((item) => (
          <a key={item} href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>
            {item}
          </a>
        ))}
      </div>
    </>
  );
}

function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-pattern" />
      <div className="music-notes-bg">
        {["♪", "♫", "𝄞", "♩", "♬", "𝄢", "♭", "♮"].map((note, i) => (
          <span key={i} className="floating-note">{note}</span>
        ))}
      </div>
      <div className="hero-content">
        <div className="rhythm-wave" style={{ justifyContent: "center" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rhythm-bar" />
          ))}
        </div>
        <h1>Swarasudha<br />Sangeet Vidyalay</h1>
        <p className="subtitle">Nurturing the Soul of Indian Classical Music</p>
        <p className="description">
          At Swarasudha Sangeet Vidyalay, we provide professional training in Indian Classical Vocal Music,
          Harmonium, and Tabla, helping students develop both skill and appreciation for the art.
        </p>
        <div className="hero-buttons">
          <a
            href="#courses"
            className="btn-primary"
            onClick={(e) => { e.preventDefault(); document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" }); }}
          >
            Join Classes
          </a>
          <a
            href="#contact"
            className="btn-secondary"
            onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <AnimatedSection>
          <div className="section-label">About Us</div>
          <div className="about-grid">
            <div className="about-text">
              <h2 className="section-title">About Swarasudha<br />Sangeet Vidyalay</h2>
              <p>
                Swarasudha Sangeet Vidyalay is dedicated to teaching and preserving the rich tradition of Indian
                classical music. Our academy provides structured training for students of all levels — from
                absolute beginners to advanced performers.
              </p>
              <p>
                We believe in combining traditional teaching methods with disciplined practice, allowing students
                to build a strong foundation in music. Our curriculum is designed to nurture both technical
                skill and artistic expression.
              </p>
              <p>
                Our goal is to help students develop voice control, rhythm knowledge, musical understanding,
                and artistic expression — honoring the legacy of Indian classical tradition while making it
                accessible to all.
              </p>
              <div className="stats-row">
                <div className="stat-card">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Courses Offered</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">All</span>
                  <span className="stat-label">Skill Levels</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">🎵</span>
                  <span className="stat-label">Classical Tradition</span>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="about-card">
                <span className="about-icon-large">𝄞</span>
                <h3>Classical Excellence</h3>
                <p>Preserving and teaching the timeless art of Indian classical music with dedication and passion.</p>
                <div style={{ marginTop: "1.5rem" }}>
                  <img src="/logo.jpg" alt="Swarasudha Sangeet Vidyalay" style={{ width: "120px", borderRadius: "8px", margin: "0 auto", display: "block" }} />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const courses = [
  {
    icon: "🎤",
    title: "Vocal (Indian Classical Singing)",
    desc: "Immerse yourself in the rich tradition of Indian classical vocal music. Our structured program develops your voice from the ground up.",
    features: ["Voice training & breath control", "Raaga understanding & practice", "Classical singing techniques", "Sur & Taal fundamentals"],
  },
  {
    icon: "🎹",
    title: "Harmonium",
    desc: "Master the harmonium — the soul of Indian devotional and classical music. Learn finger technique, scales, and raaga accompaniment.",
    features: ["Finger technique & posture", "Scale & Sargam practice", "Raaga accompaniment", "Bandish & classical compositions"],
  },
  {
    icon: "🥁",
    title: "Tabla",
    desc: "Discover the heartbeat of Indian classical music. Tabla training encompasses rhythm, timing, and the classical repertoire.",
    features: ["Rhythm patterns (Taals)", "Classical tabla techniques", "Timing & coordination", "Layakari & rhythmic expression"],
  },
];

function CoursesSection() {
  return (
    <section id="courses" className="courses-section">
      <div className="section-container">
        <AnimatedSection>
          <div className="section-label">Our Courses</div>
          <h2 className="section-title">Learn the Art of Indian Classical Music</h2>
          <p className="section-subtitle">
            Comprehensive training programs designed to nurture musical talent at every level.
            Our experienced instructors guide you through the rich traditions of Indian classical music.
          </p>
        </AnimatedSection>
        <div className="courses-grid">
          {courses.map((course, idx) => (
            <AnimatedSection key={course.title} className={`stagger-${idx + 1}`}>
              <div className="course-card" style={{ height: "100%" }}>
                <span className="course-icon">{course.icon}</span>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
                <ul className="course-features">
                  {course.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyItems = [
  { icon: "🏆", label: "Experienced Classical Music Training" },
  { icon: "📿", label: "Focus on Traditional Techniques" },
  { icon: "🎯", label: "Personalized Attention" },
  { icon: "📚", label: "Structured Learning Approach" },
  { icon: "🌟", label: "Beginners to Advanced Levels" },
];

function WhySection() {
  return (
    <section id="why" className="why-section">
      <div className="section-container">
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#fff", backgroundColor: "#000", display: "inline-block", padding: "0.3rem 0.9rem", borderRadius: "2px", marginBottom: "1rem" }}>
              Why Choose Us
            </span>
          </div>
          <h2 className="section-title" style={{ color: "#000", textAlign: "center" }}>
            The Swarasudha Advantage
          </h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="why-grid">
            {whyItems.map((item) => (
              <div key={item.label} className="why-card">
                <span className="why-icon">{item.icon}</span>
                <h4>{item.label}</h4>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="location-section">
      <div className="section-container">
        <div className="location-grid">
          <div className="location-info">
            <AnimatedSection>
              <div className="section-label">Our Location</div>
              <h2 className="section-title">Find Us in<br />Pimpri-Chinchwad</h2>
              <p style={{ fontFamily: "'Poppins', sans-serif", color: "#555", fontSize: "1rem", lineHeight: 1.7 }}>
                Conveniently located in New Sangavi, we welcome students from across Pune and Pimpri-Chinchwad.
                Visit us to learn more about our programs and meet our instructors.
              </p>
              <div className="address-card">
                <h3>📍 Swarasudha Sangeet Vidyalay</h3>
                <p>
                  Office No. 2, Shree Shilp Building<br />
                  Pushpa Park Road, near PWD Ground<br />
                  Empire Estate Phase 1, Samarth Nagar<br />
                  New Sangavi, Pune<br />
                  Pimpri-Chinchwad, Maharashtra 411061
                </p>
              </div>
            </AnimatedSection>
          </div>
          <AnimatedSection className="stagger-2">
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps?q=Office+No.+2,+Shree+Shilp+Building,+Pushpa+Pk+Rd,+Empire+Estate+Phase+1,+Samarth+Nagar,+New+Sangavi,+Pune,+Maharashtra+411061&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Swarasudha Sangeet Vidyalay Location"
                allowFullScreen
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, phone: digitsOnly });
    if (digitsOnly.length > 0 && digitsOnly.length < 10) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.phone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <AnimatedSection>
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">Contact Us</h2>
        </AnimatedSection>
        <div className="contact-grid">
          <AnimatedSection>
            <div className="contact-info">
              <h3>Reach Out to Us</h3>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Phone</span>
                  <span className="contact-item-value">
                    <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
                  </span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Address</span>
                  <span className="contact-item-value" style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Office No. 2, Shree Shilp Building,<br />
                    Pushpa Park Road, New Sangavi,<br />
                    Pimpri-Chinchwad, MH 411061
                  </span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon" style={{ background: "#1877F2" }}>
                  <span style={{ color: "#fff" }}>f</span>
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Facebook</span>
                  <span className="contact-item-value">
                    <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Swar Sudha Sangeet Classes</a>
                  </span>
                </div>
              </div>
              <div className="contact-actions">
                <a href={`tel:${PHONE}`} className="btn-call">
                  📞 Call Now — {PHONE_DISPLAY}
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="btn-facebook">
                  <svg width="20" height="20" fill="white" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Follow on Facebook
                </a>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection className="stagger-2">
            <div className="contact-form">
              <h3>Send us a Message</h3>
              {submitted ? (
                <div className="form-success">
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎵</div>
                  <div>Thank you! We'll get back to you soon.</div>
                  <div style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", marginTop: "0.5rem" }}>
                    We typically respond within 24 hours.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={form.phone}
                      onChange={handlePhoneChange}
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      required
                      style={{ borderColor: phoneError ? "#e53e3e" : undefined }}
                    />
                    {phoneError && (
                      <span style={{ color: "#e53e3e", fontSize: "0.8rem", marginTop: "0.3rem", display: "block", fontFamily: "'Poppins', sans-serif" }}>
                        {phoneError}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="Enter your email (optional)"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Course Interested In</label>
                    <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>
                      <option value="">Select a course</option>
                      <option value="vocal">Vocal (Indian Classical Singing)</option>
                      <option value="harmonium">Harmonium</option>
                      <option value="tabla">Tabla</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      placeholder="Tell us about yourself or ask any questions..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="form-submit" disabled={loading}>
                    {loading ? "Sending..." : "Send Message ♪"}
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/logo.jpg" alt="Swarasudha Sangeet Vidyalay" />
          <p>
            Dedicated to teaching and preserving the rich tradition of Indian classical music in Pimpri-Chinchwad,
            Maharashtra.
          </p>
        </div>
        <div>
          <div className="footer-heading">Quick Links</div>
          <ul className="footer-links">
            {["home", "about", "courses", "location", "contact"].map((item) => (
              <li key={item}>
                <a href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="footer-heading">Contact</div>
          <div className="footer-contact-item">
            <span>📞</span>
            <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
          </div>
          <div className="footer-contact-item">
            <span>📍</span>
            <span>
              Office No. 2, Shree Shilp Building,<br />
              Pushpa Park Road, New Sangavi,<br />
              Pimpri-Chinchwad, MH 411061
            </span>
          </div>
          <div className="footer-contact-item">
            <span>👥</span>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook Page</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Swarasudha Sangeet Vidyalay. All Rights Reserved.</p>
        <div className="footer-social">
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" title="Facebook">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <WhySection />
      <LocationSection />
      <ContactSection />
      <Footer />
    </>
  );
}
