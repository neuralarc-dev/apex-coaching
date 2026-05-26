import { useState, useEffect } from "react";

// ============================================================
// 🎨 COLOR & FONT CONSTANTS
// All colors are defined here so you can easily change them
// ============================================================
const colors = {
  bg: "#0A0A0F",           // Very dark page background
  surface: "#13131C",      // Cards and navbar background
  surfaceHover: "#1C1C2A", // Hover state for cards
  accent: "#F59E0B",       // Golden amber — brand color
  accentDark: "#B45309",   // Darker gold for hover
  text: "#F1F0EC",         // Main white text
  muted: "#9CA3AF",        // Gray secondary text
  border: "#2A2A3A",       // Subtle border lines
  gradient: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)", // Hero gradient
};

// ============================================================
// 🔗 NAVBAR — Fixed top bar with logo + smooth scroll links
// Smooth scroll means clicking a link glides to that section
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Add a shadow to navbar when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll to any section by its ID
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? colors.surface : "transparent",
        borderBottom: scrolled ? `1px solid ${colors.border}` : "none",
        transition: "all 0.3s ease",
        padding: "0 5%",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 68,
        }}
      >
        {/* Logo / Brand Name */}
        <div
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: 22,
            fontWeight: 700,
            color: colors.text,
            letterSpacing: 1,
            cursor: "pointer",
          }}
          onClick={() => scrollTo("hero")}
        >
          <span style={{ color: colors.accent }}>Apex</span> Coaching
        </div>

        {/* Desktop Nav Links */}
        <div
          style={{
            display: "flex",
            gap: 36,
            listStyle: "none",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                background: "none",
                border: "none",
                color: colors.muted,
                fontSize: 14,
                fontFamily: "inherit",
                letterSpacing: 1,
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "color 0.2s",
                padding: "4px 0",
              }}
              onMouseEnter={(e) => (e.target.style.color = colors.accent)}
              onMouseLeave={(e) => (e.target.style.color = colors.muted)}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ============================================================
// 🦸 HERO SECTION — First thing visitors see on the page
// Big headline, short tagline, and a call-to-action button
// ============================================================
function Hero() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 5% 80px",
        position: "relative",
        overflow: "hidden",
        background: colors.bg,
      }}
    >
      {/* Decorative glowing blobs in background */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "8%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(239,68,68,0.10) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div style={{ maxWidth: 760, position: "relative", zIndex: 1 }}>

        {/* Small location tag above heading */}
        <div
          style={{
            display: "inline-block",
            background: "rgba(245,158,11,0.15)",
            border: `1px solid rgba(245,158,11,0.3)`,
            borderRadius: 24,
            padding: "6px 18px",
            fontSize: 12,
            color: colors.accent,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          📍 Dehradun, Uttarakhand
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 700,
            color: colors.text,
            lineHeight: 1.15,
            marginBottom: 24,
          }}
        >
          Hi There {" "}
          <span
            style={{
              background: colors.gradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Unlock Your True Potential
          </span>{" "}
          with Expert Guidance
        </h1>

        {/* Subheading / tagline */}
        <p
          style={{
            fontSize: 18,
            color: colors.muted,
            lineHeight: 1.75,
            marginBottom: 44,
            maxWidth: 580,
            margin: "0 auto 44px",
          }}
        >
          Apex Coaching Centre is Uttarakhand's most trusted institute for JEE,
          NEET, and Board Exam preparation. Join 2,000+ successful students.
        </p>

        {/* Call-to-Action Button */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={scrollToContact}
            style={{
              background: colors.accent,
              color: "#0A0A0F",
              border: "none",
              borderRadius: 8,
              padding: "16px 36px",
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "inherit",
              cursor: "pointer",
              letterSpacing: 0.5,
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#D97706";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = colors.accent;
              e.target.style.transform = "translateY(0)";
            }}
          >
            Book a Free Demo Class →
          </button>

          <button
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
            }
            style={{
              background: "transparent",
              color: colors.text,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              padding: "16px 36px",
              fontSize: 16,
              fontFamily: "inherit",
              cursor: "pointer",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.borderColor = colors.accent)}
            onMouseLeave={(e) => (e.target.style.borderColor = colors.border)}
          >
            Explore Courses
          </button>
        </div>

        {/* Quick Stats Row */}
        <div
          style={{
            display: "flex",
            gap: 48,
            justifyContent: "center",
            marginTop: 64,
            flexWrap: "wrap",
          }}
        >
          {[
            { number: "500+", label: "Students Enrolled" },
            { number: "95%", label: "Success Rate" },
            { number: "12+", label: "Years of Excellence" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: colors.accent,
                  fontFamily: "'Georgia', serif",
                }}
              >
                {stat.number}
              </div>
              <div style={{ fontSize: 13, color: colors.muted, marginTop: 4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 📚 SERVICES SECTION — 3 cards showing what the centre offers
// Each card has an icon, title, description, and a feature list
// ============================================================

// Data for the 3 service cards — easy to edit!
const services = [
  {
    icon: "⚗️",
    title: "JEE Preparation",
    subtitle: "Engineering Entrance",
    description:
      "Comprehensive JEE Mains & Advanced coaching with daily practice tests, doubt clearing sessions, and mock exam series.",
    features: ["Physics, Chemistry, Maths", "Daily Mock Tests", "1-on-1 Doubt Sessions", "Study Material Included"],
    color: "#F59E0B",
  },
  {
    icon: "🧬",
    title: "NEET Coaching",
    subtitle: "Medical Entrance",
    description:
      "Expert NEET preparation with Biology, Physics & Chemistry specialists. NCERT-focused approach with extensive question banks.",
    features: ["Biology Deep Dive", "NCERT Mastery", "Previous Year Papers", "Online + Offline Batches"],
    color: "#EF4444",
    featured: true, // This card gets a highlighted border
  },
  {
    icon: "📐",
    title: "Board Exam Prep",
    subtitle: "Class 10 & 12",
    description:
      "Score 90%+ in CBSE/UTTARAKHAND Board exams with our structured curriculum, revision sessions and exam-ready strategies.",
    features: ["All Subjects Covered", "Revision Workshops", "Sample Paper Practice", "Parent Progress Updates"],
    color: "#10B981",
  },
];

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? colors.surfaceHover : colors.surface,
        border: service.featured
          ? `1.5px solid ${colors.accent}`
          : `1px solid ${colors.border}`,
        borderRadius: 16,
        padding: "36px 32px",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* "Most Popular" badge on the featured card */}
      {service.featured && (
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: colors.accent,
            color: "#0A0A0F",
            fontSize: 11,
            fontWeight: 700,
            padding: "4px 12px",
            borderRadius: 20,
            letterSpacing: 0.5,
          }}
        >
          MOST POPULAR
        </div>
      )}

      {/* Service Icon */}
      <div style={{ fontSize: 40, marginBottom: 16 }}>{service.icon}</div>

      {/* Title + Subtitle */}
      <h3
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 22,
          color: colors.text,
          marginBottom: 4,
          fontWeight: 700,
        }}
      >
        {service.title}
      </h3>
      <p style={{ fontSize: 12, color: service.color, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>
        {service.subtitle}
      </p>

      {/* Short description */}
      <p style={{ fontSize: 15, color: colors.muted, lineHeight: 1.7, marginBottom: 24 }}>
        {service.description}
      </p>

      {/* Feature list with checkmarks */}
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {service.features.map((f) => (
          <li
            key={f}
            style={{
              fontSize: 14,
              color: colors.muted,
              padding: "6px 0",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderTop: `1px solid ${colors.border}`,
            }}
          >
            <span style={{ color: service.color, fontWeight: 700 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Services() {
  return (
    <section
      id="services"
      style={{
        background: colors.bg,
        padding: "100px 5%",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Section heading */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: colors.accent, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: colors.text,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            Courses Designed for Success
          </h2>
          <p style={{ color: colors.muted, fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Choose the right programme and get expert guidance from India's top educators.
          </p>
        </div>

        {/* 3-column card grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 💬 TESTIMONIALS — Real student reviews to build trust
// 3 cards with student name, class, photo initial, and review
// ============================================================

const testimonials = [
  {
    name: "Riya Sharma",
    role: "JEE Advanced Qualifier, 2024",
    initials: "RS",
    color: "#F59E0B",
    review:
      "Apex Coaching completely transformed my preparation. The faculty breaks down complex problems so simply. I secured AIR 1,240 in JEE Advanced — something I couldn't have dreamed of before joining.",
  },
  {
    name: "Arjun Negi",
    role: "NEET Qualifier — AIIMS Delhi",
    initials: "AN",
    color: "#EF4444",
    review:
      "The biology sessions at Apex are unmatched. The doubt-clearing sessions and daily tests kept me consistent throughout the year. Got 695/720 in NEET 2024. Truly grateful to the entire team!",
  },
  {
    name: "Simran Rawat",
    role: "Class 12 — 96.4% in CBSE Boards",
    initials: "SR",
    color: "#10B981",
    review:
      "I joined for board exam prep and the structured revision schedule made all the difference. The teachers genuinely care about every student. Best coaching centre in Uttarakhand without a doubt.",
  },
];

function TestimonialCard({ t }) {
  return (
    <div
      style={{
        background: colors.surface,
        border: `1px solid ${colors.border}`,
        borderRadius: 16,
        padding: "32px 28px",
      }}
    >
      {/* Star rating */}
      <div style={{ color: colors.accent, fontSize: 18, marginBottom: 16 }}>
        ★★★★★
      </div>

      {/* Review text */}
      <p
        style={{
          fontSize: 15,
          color: colors.muted,
          lineHeight: 1.8,
          marginBottom: 28,
          fontStyle: "italic",
        }}
      >
        "{t.review}"
      </p>

      {/* Student info row */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {/* Avatar circle with initials */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: `${t.color}25`,
            border: `1.5px solid ${t.color}60`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 700,
            color: t.color,
            flexShrink: 0,
          }}
        >
          {t.initials}
        </div>

        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>{t.name}</div>
          <div style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>{t.role}</div>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{
        background: "#0D0D15", // Slightly different shade to separate sections
        padding: "100px 5%",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Section heading */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: colors.accent, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
            Student Success Stories
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: colors.text,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            What Our Students Say
          </h2>
          <p style={{ color: colors.muted, fontSize: 16 }}>
            Results that speak louder than words.
          </p>
        </div>

        {/* 3-column testimonial grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 📩 CONTACT FORM — Lets students enquire or book a demo
// Collects name, phone, email, course interest, and message
// ============================================================
function Contact() {
  // Stores what the user types in each form field
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Updates state when user types in any field
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handles form submission (shows success message)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form); // Replace with real API call
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    background: "#0A0A0F",
    border: `1px solid ${colors.border}`,
    borderRadius: 8,
    padding: "14px 16px",
    fontSize: 15,
    color: colors.text,
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      style={{
        background: colors.bg,
        padding: "100px 5% 80px",
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Section heading */}
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ color: colors.accent, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
            Get in Touch
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              color: colors.text,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            Book Your Free Demo Class
          </h2>
          <p style={{ color: colors.muted, fontSize: 16, lineHeight: 1.7 }}>
            Fill out the form below and our academic counsellor will call you within 24 hours.
          </p>
        </div>

        {/* Show a thank-you message after submission */}
        {submitted ? (
          <div
            style={{
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: 12,
              padding: "40px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
            <h3 style={{ color: "#10B981", fontSize: 22, marginBottom: 10, fontFamily: "'Georgia', serif" }}>
              Thank You, {form.name}!
            </h3>
            <p style={{ color: colors.muted, fontSize: 15 }}>
              We've received your enquiry and will contact you at {form.phone} soon.
            </p>
          </div>
        ) : (
          /* Contact Form */
          <div
            style={{
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: 16,
              padding: "40px 36px",
            }}
          >
            <form onSubmit={handleSubmit}>

              {/* Row 1: Name + Phone */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 13, color: colors.muted, marginBottom: 8 }}>
                    Full Name *
                  </label>
                  <input
                    style={inputStyle}
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Riya Sharma"
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.accent)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, color: colors.muted, marginBottom: 8 }}>
                    Phone Number *
                  </label>
                  <input
                    style={inputStyle}
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 1234567890"
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.accent)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, color: colors.muted, marginBottom: 8 }}>
                  Email Address
                </label>
                <input
                  style={inputStyle}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="riya@example.com"
                  onFocus={(e) => (e.target.style.borderColor = colors.accent)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              {/* Row 3: Course dropdown */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, color: colors.muted, marginBottom: 8 }}>
                  Interested In *
                </label>
                <select
                  style={{ ...inputStyle, cursor: "pointer" }}
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                  onFocus={(e) => (e.target.style.borderColor = colors.accent)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                >
                  <option value="" disabled>Select a Course</option>
                  <option value="jee">JEE Mains & Advanced</option>
                  <option value="neet">NEET Preparation</option>
                  <option value="boards">Board Exam (Class 10/12)</option>
                  <option value="foundation">Foundation (Class 8/9)</option>
                </select>
              </div>

              {/* Row 4: Message */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", fontSize: 13, color: colors.muted, marginBottom: 8 }}>
                  Message (Optional)
                </label>
                <textarea
                  style={{ ...inputStyle, resize: "vertical", minHeight: 100 }}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any specific questions or requirements..."
                  onFocus={(e) => (e.target.style.borderColor = colors.accent)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  background: colors.accent,
                  color: "#0A0A0F",
                  border: "none",
                  borderRadius: 8,
                  padding: "16px",
                  fontSize: 16,
                  fontWeight: 700,
                  fontFamily: "inherit",
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.background = "#D97706")}
                onMouseLeave={(e) => (e.target.style.background = colors.accent)}
              >
                Send Enquiry →
              </button>
            </form>
          </div>
        )}

        {/* Below form: Address + Phone info */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          {[
            { icon: "📍", text: "14 Rajpur Road, Dehradun, Uttarakhand" },
            { icon: "📞", text: "+91 135 2712 890" },
            { icon: "✉️", text: "info@apexcoaching.in" },
          ].map((item) => (
            <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span>{item.icon}</span>
              <span style={{ fontSize: 13, color: colors.muted }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 🦶 FOOTER — Simple bottom strip with copyright
// ============================================================
function Footer() {
  return (
    <footer
      style={{
        background: "#070710",
        borderTop: `1px solid ${colors.border}`,
        padding: "28px 5%",
        textAlign: "center",
      }}
    >
      <p style={{ color: colors.muted, fontSize: 13 }}>
        © 2025{" "}
        <span style={{ color: colors.accent, fontWeight: 700 }}>Apex Coaching Centre</span>
        . All rights reserved. | Dehradun, Uttarakhand
      </p>
      <p style={{ color: "#3A3A50", fontSize: 11, marginTop: 8 }}>
        Designed with ❤️ by Neural Arc
      </p>
    </footer>
  );
}

// ============================================================
// 🏠 APP — The root component that assembles the entire page
// Every section is stacked in order here
// ============================================================
export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        background: colors.bg,
        minHeight: "100vh",
        color: colors.text,
      }}
    >
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
