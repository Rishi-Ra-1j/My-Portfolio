import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "CP", "Contact"];

const SKILLS = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "C++"] },
  { category: "Frontend", items: ["React"] },
  { category: "Backend", items: ["Node.js", "Express"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { category: "Tools", items: ["Git", "Linux", "Vercel","Railway"] },
];

const PROJECTS = [
  {
    name: "UnityFund",
    status: "Complete",
    statusColor: "#2d6a4f",
    statusBg: "#d8f3dc",
    description:
      "A crowdfunding platform where users can create campaigns and accept donations. Integrated Razorpay for payment processing with full webhook support.",
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/Rishi-Ra-1j/UnityFund",
    live: null,
  },
  {
    name: "HookForge",
    status: "In Progress",
    statusColor: "#7c4f00",
    statusBg: "#fff3cd",
    description:
      "A developer tool that solves core pain points of local webhook development. Provides persistent tunnel URLs tied to your account, logs and replays incoming requests for debugging, and uses AI to translate raw JSON payloads into plain English. Built after hitting these exact problems while developing UnityFund.",
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/Rishi-Ra-1j/HookForge",
    live: null,
  },
];

const CP_STATS = [
  {
    platform: "Codeforces",
    detail: "Specialist · Highest Rating 1425",
    handle: "Happy_01",
    link: "https://codeforces.com/profile/Happy_01",
    icon: "⚡",
  },
  {
    platform: "LeetCode",
    detail: "Rating 1665",
    handle: "Rishi_Raj__7",
    link: "https://leetcode.com/u/Rishi_Raj__7/",
    icon: "🧩",
  },
  {
    platform: "ICPC 2025–26",
    detail: "Ranked 244 at Regionals · 649 at Prelims · #1 team from college",
    handle: null,
    link: null,
    icon: "🏆",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(252,251,248,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #e8e4db" : "none",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#1a1814", letterSpacing: "-0.3px" }}>
          Rishi Raj
        </span>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l === "CP" ? "cp" : l.toLowerCase())}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                color: active === l ? "#2a6049" : "#6b6560",
                fontWeight: active === l ? 500 : 400,
                padding: 0, letterSpacing: "0.01em",
                transition: "color 0.2s",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", background: "#fcfbf8", paddingTop: 80 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", width: "100%" }}>
        <div style={{ maxWidth: 720 }}>
          <div style={{
            opacity: 1,
            animation: "fadeUp 0.7s ease forwards",
          }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#2a6049", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 24, fontWeight: 500 }}>
              Available for opportunities
            </p>
            <h1 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(48px, 7vw, 80px)",
              color: "#1a1814",
              lineHeight: 1.05,
              marginBottom: 28,
              letterSpacing: "-1.5px",
            }}>
              Rishi Raj
            </h1>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "#5a5550",
              lineHeight: 1.65,
              marginBottom: 48,
              maxWidth: 560,
              fontWeight: 400,
            }}>
              Backend-first full stack developer who loves hard problems — from distributed systems to competitive programming.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#1a1814", color: "#fcfbf8",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                  padding: "13px 28px", borderRadius: 8, textDecoration: "none",
                  letterSpacing: "0.01em", transition: "background 0.2s",
                }}
              >
                See my projects
              </a>
              <a
                href="https://github.com/Rishi-Ra-1j"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "transparent", color: "#1a1814",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                  padding: "12px 28px", borderRadius: 8, textDecoration: "none",
                  border: "1px solid #c8c3bc", letterSpacing: "0.01em",
                  transition: "border-color 0.2s",
                }}
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 100, borderTop: "1px solid #e8e4db", paddingTop: 32, display: "flex", gap: 48, flexWrap: "wrap" }}>
          {[
            { label: "Projects built", value: "2" },
            { label: "CF Rating", value: "1425" },
            { label: "ICPC Regionals", value: "Rank 244" },
          ].map((s) => (
            <div key={s.label}>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#1a1814", margin: 0, letterSpacing: "-0.5px" }}>{s.value}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#8a857f", margin: "4px 0 0", letterSpacing: "0.01em" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" style={{ background: "#f5f3ee", padding: "100px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.6s ease" }}>
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2a6049", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>About</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 44px)", color: "#1a1814", lineHeight: 1.15, letterSpacing: "-0.8px", marginBottom: 28 }}>
              Building tools that solve real problems
            </h2>
          </div>
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#4a4540", lineHeight: 1.8, marginBottom: 20 }}>
              I'm a backend-first full stack developer with a strong foundation in algorithms and systems thinking. I enjoy building tools that solve real developer problems — not just standard web apps.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#4a4540", lineHeight: 1.8, marginBottom: 0 }}>
              Currently pursuing my degree at IIIT Manipur, I have represented my college at ICPC Regionals and spend my time building products with TypeScript, C++, React, Node, and PostgreSQL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ background: "#fcfbf8", padding: "100px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <FadeIn>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2a6049", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>Skills</p>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 44px)", color: "#1a1814", letterSpacing: "-0.8px", marginBottom: 56 }}>Tech stack</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 2 }}>
          {SKILLS.map((group, i) => (
            <FadeIn key={group.category} delay={i * 0.07}>
              <div style={{ background: "#f5f3ee", padding: "28px 24px", borderRadius: 4 }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#8a857f", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>{group.category}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {group.items.map((item) => (
                    <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#1a1814", fontWeight: 400 }}>{item}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ background: "#f5f3ee", padding: "100px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <FadeIn>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2a6049", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>Projects</p>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 44px)", color: "#1a1814", letterSpacing: "-0.8px", marginBottom: 56 }}>What I've built</h2>
        </FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <div style={{ background: "#fcfbf8", padding: "40px 40px", borderRadius: 4, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#1a1814", letterSpacing: "-0.5px", margin: 0 }}>{p.name}</h3>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500, background: p.statusBg, color: p.statusColor, padding: "4px 12px", borderRadius: 20, letterSpacing: "0.02em" }}>
                      {p.status}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.tech.map((t) => (
                      <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#6b6560", background: "#eeebe5", padding: "5px 12px", borderRadius: 4, letterSpacing: "0.01em" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#4a4540", lineHeight: 1.75, marginBottom: 24 }}>{p.description}</p>
                  <div style={{ display: "flex", gap: 16 }}>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#1a1814", textDecoration: "none", borderBottom: "1px solid #1a1814", paddingBottom: 1, fontWeight: 500 }}>
                      GitHub ↗
                    </a>
                    {p.live ? (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#2a6049", textDecoration: "none", borderBottom: "1px solid #2a6049", paddingBottom: 1, fontWeight: 500 }}>
                        Live demo ↗
                      </a>
                    ) : (
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#b0aba5" }}>Live demo coming soon</span>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function CP() {
  return (
    <section id="cp" style={{ background: "#fcfbf8", padding: "100px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <FadeIn>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2a6049", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>Competitive Programming</p>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 44px)", color: "#1a1814", letterSpacing: "-0.8px", marginBottom: 56 }}>Algorithmic achievements</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2 }}>
          {CP_STATS.map((s, i) => (
            <FadeIn key={s.platform} delay={i * 0.1}>
              <div style={{ background: "#f5f3ee", padding: "32px 28px", borderRadius: 4, height: "100%", boxSizing: "border-box" }}>
                <p style={{ fontSize: 28, margin: "0 0 16px" }}>{s.icon}</p>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#1a1814", margin: "0 0 8px", letterSpacing: "-0.3px" }}>{s.platform}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#5a5550", lineHeight: 1.6, margin: "0 0 16px" }}>{s.detail}</p>
                {s.link && (
                  <a href={s.link} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#2a6049", textDecoration: "none", fontWeight: 500 }}>
                    @{s.handle} ↗
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ background: "#1a1814", padding: "100px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <FadeIn>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#5a9e7f", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, marginBottom: 16 }}>Contact</p>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5vw, 56px)", color: "#f0ede6", letterSpacing: "-1px", marginBottom: 16, lineHeight: 1.1 }}>
            Let's work together
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#8a857f", lineHeight: 1.7, maxWidth: 480, marginBottom: 56 }}>
            Open to full-time roles and internships. Feel free to reach out.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ borderTop: "1px solid #2e2b26", paddingTop: 40, display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center", justifyContent: "space-between" }}>
            <a href="mailto:rish230103019@iiitmanipur.ac.in" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(18px, 3vw, 28px)", color: "#f0ede6", textDecoration: "none", letterSpacing: "-0.3px" }}>
              rish230103019@iiitmanipur.ac.in ↗
            </a>
            <div style={{ display: "flex", gap: 24 }}>
              {[
                { label: "GitHub", url: "https://github.com/Rishi-Ra-1j" },
                { label: "LinkedIn", url: "https://www.linkedin.com/in/rishi-raj-8bb5a8366/" },
                { label: "Codeforces", url: "https://codeforces.com/profile/Happy_01" },
              ].map((link) => (
                <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#8a857f", textDecoration: "none", transition: "color 0.2s", fontWeight: 400 }}>
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #fcfbf8; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        a:hover { opacity: 0.75; }
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
      <Nav active={null} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CP />
        <Contact />
      </main>
      <footer style={{ background: "#1a1814", borderTop: "1px solid #2e2b26", padding: "24px 2rem", textAlign: "center" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#4a4540" }}>© 2026 Rishi Raj. Built with React.</p>
      </footer>
    </>
  );
}