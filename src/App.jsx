import { useState, useEffect, useRef } from "react";
import edobleWordmark from "./assets/edoble_logo.svg";
import edobleMark from "./assets/EDOBLE2.svg";

/* ─── CUSTOM STYLES INJECTED ─── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --indigo: #0F1761;
      --white: #FFFFFF;
      --night: #0B0E14;
      --ice: #F0F4F8;
      --pearl: #F7F7F9;
      --text-dark: #1E232A;
      --text-muted: #64748B;
      --border: #E2E8F0;
      --azure: #4A90E2;
      --cyan: #00BCD4;
      --coral: #FF6B6B;
      --sand: #F6C523;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--night);
      color: var(--white);
      overflow-x: hidden;
      cursor: none;
    }

    .cursor-dot {
      position: fixed; top: 0; left: 0;
      width: 8px; height: 8px;
      background: var(--cyan);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: transform 0.1s;
    }
    .cursor-ring {
      position: fixed; top: 0; left: 0;
      width: 36px; height: 36px;
      border: 1.5px solid rgba(0,188,212,0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      transition: width 0.3s, height 0.3s, border-color 0.3s;
    }
    .cursor-ring.hovered { width: 56px; height: 56px; border-color: var(--coral); }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--night); }
    ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

    .font-display { font-family: 'Syne', sans-serif; }

    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes rotate-text { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
    @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes scanline { 0% { top: -10%; } 100% { top: 110%; } }

    .marquee-inner { display: flex; animation: marquee 18s linear infinite; width: max-content; }
    .rotate-circle { animation: rotate-text 12s linear infinite; }
    .float-card { animation: float 6s ease-in-out infinite; }

    .reveal { opacity: 0; transform: translateY(50px); transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1); }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-delay-1 { transition-delay: 0.1s; }
    .reveal-delay-2 { transition-delay: 0.2s; }
    .reveal-delay-3 { transition-delay: 0.3s; }
    .reveal-delay-4 { transition-delay: 0.4s; }

    .noise::after {
      content: '';
      position: absolute; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none; z-index: 0;
    }

    .nav-link { position: relative; }
    .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--cyan); transition: width 0.3s; }
    .nav-link:hover::after { width: 100%; }

    .project-card { border: 1px solid rgba(226,232,240,0.1); transition: border-color 0.4s, box-shadow 0.4s, transform 0.4s; }
    .project-card:hover { border-color: var(--azure); box-shadow: 0 0 40px rgba(74,144,226,0.15); transform: translateY(-4px); }

    .accordion-row { border-bottom: 1px solid var(--border); cursor: pointer; transition: background 0.3s; }
    .accordion-row:hover { background: rgba(74,144,226,0.04); }
    .accordion-content { max-height: 0; overflow: hidden; transition: max-height 0.5s cubic-bezier(0.16,1,0.3,1); }
    .accordion-content.open { max-height: 300px; }

    .skill-pill { background: var(--white); color: var(--text-dark); border: 1px solid var(--border); border-radius: 999px; padding: 6px 18px; font-size: 13px; font-weight: 500; display: inline-block; margin: 4px; transition: background 0.2s, color 0.2s; }
    .skill-pill:hover { background: var(--azure); color: var(--white); border-color: var(--azure); }

    .stat-num { font-family: 'Syne', sans-serif; font-size: clamp(3.5rem, 8vw, 7rem); font-weight: 800; line-height: 1; color: var(--white); }

    .cta-arrow { display: inline-block; transition: transform 0.3s, color 0.3s; }
    .cta-arrow:hover { transform: translateX(10px); color: var(--coral); }

    #hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }

    .menu-overlay {
      position: fixed; inset: 0; background: rgba(11,14,20,0.97);
      z-index: 1000; display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none; transition: opacity 0.4s;
    }
    .menu-overlay.open { opacity: 1; pointer-events: all; }

    @media (hover: none) {
      .cursor-dot, .cursor-ring { display: none; }
      body { cursor: auto; }
    }

    .hero-title { font-family: 'Syne', sans-serif; font-weight: 800; line-height: 0.95; letter-spacing: -0.02em; font-size: clamp(3.2rem, 11vw, 10rem); }
    .hero-sub { font-size: clamp(0.85rem, 2vw, 1.1rem); }
    .section-label { font-size: clamp(0.65rem, 1.5vw, 0.75rem); letter-spacing: 0.15em; text-transform: uppercase; }
    .big-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(4rem, 18vw, 16rem); line-height: 0.85; }

    .process-circle { width: clamp(200px, 35vw, 340px); height: clamp(200px, 35vw, 340px); }

    .stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; }
    @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr; } }

    .projects-grid { display: flex; flex-direction: column; gap: 1.5rem; }

    .scanline-wrap { position: relative; overflow: hidden; }
    .scanline-wrap::before {
      content: ''; position: absolute; left: 0; right: 0; height: 60px;
      background: linear-gradient(transparent, rgba(0,188,212,0.04), transparent);
      animation: scanline 4s linear infinite; z-index: 1; pointer-events: none;
    }
  `}</style>
);

const Cursor = () => {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);

    const links = document.querySelectorAll("a, button, .accordion-row, .project-card");
    const onEnter = () => ring.current?.classList.add("hovered");
    const onLeave = () => ring.current?.classList.remove("hovered");
    links.forEach((l) => {
      l.addEventListener("mouseenter", onEnter);
      l.addEventListener("mouseleave", onLeave);
    });

    const animate = () => {
      if (dot.current) {
        dot.current.style.left = pos.current.x + "px";
        dot.current.style.top = pos.current.y + "px";
      }
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + "px";
        ring.current.style.top = ringPos.current.y + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", move);
      links.forEach((l) => {
        l.removeEventListener("mouseenter", onEnter);
        l.removeEventListener("mouseleave", onLeave);
      });
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
};

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

const HeroCanvas = () => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const particles = useRef([]);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      mouse.current = { x: clientX - r.left, y: clientY - r.top };
    };
    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("touchmove", onMove, { passive: true });

    const COLORS = ["#00BCD4", "#FF6B6B", "#4A90E2", "#F6C523"];
    particles.current = [];
    for (let i = 0; i < 80; i++) {
      particles.current.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 3 + 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    const trail = [];
    const draw = () => {
      ctx.fillStyle = "rgba(11,14,20,0.18)";
      ctx.fillRect(0, 0, W, H);

      const g = ctx.createRadialGradient(
        mouse.current.x,
        mouse.current.y,
        0,
        mouse.current.x,
        mouse.current.y,
        180,
      );
      g.addColorStop(0, "rgba(0,188,212,0.12)");
      g.addColorStop(0.5, "rgba(255,107,107,0.06)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      trail.push({ x: mouse.current.x, y: mouse.current.y });
      if (trail.length > 30) {
        trail.shift();
      }
      if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.strokeStyle = "rgba(0,188,212,0.15)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      particles.current.forEach((p) => {
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.vx += dx * 0.001;
          p.vy += dy * 0.001;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;
        if (p.x < 0 || p.x > W) {
          p.vx *= -1;
        }
        if (p.y < 0 || p.y > H) {
          p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      particles.current.forEach((a, i) => {
        particles.current.slice(i + 1).forEach((b) => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,188,212,${(1 - d / 90) * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      });

      raf.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("touchmove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} id="hero-canvas" />;
};

const Nav = ({ menuOpen, setMenuOpen }) => (
  <nav
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 500,
      padding: "clamp(16px,3vw,28px) clamp(20px,5vw,60px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "linear-gradient(to bottom, rgba(11,14,20,0.8), transparent)",
      backdropFilter: menuOpen ? "blur(20px)" : "none",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <img src={edobleMark} alt="Edoble logo" style={{ width: 28, height: 28, objectFit: "contain" }} />
      <img src={edobleWordmark} alt="Edoble" style={{ height: 22, width: "auto", objectFit: "contain" }} />
    </div>
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        border: "1.5px solid rgba(255,255,255,0.2)",
        background: "transparent",
        cursor: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
      }}
    >
      <span
        style={{
          display: "block",
          width: 18,
          height: 1.5,
          background: menuOpen ? "#00BCD4" : "#fff",
          transition: "transform 0.3s, opacity 0.3s",
          transform: menuOpen ? "rotate(45deg) translateY(3.5px)" : "none",
        }}
      />
      <span
        style={{
          display: "block",
          width: 18,
          height: 1.5,
          background: menuOpen ? "#00BCD4" : "#fff",
          transition: "opacity 0.3s",
          opacity: menuOpen ? 0 : 1,
        }}
      />
      <span
        style={{
          display: "block",
          width: 18,
          height: 1.5,
          background: menuOpen ? "#00BCD4" : "#fff",
          transition: "transform 0.3s",
          transform: menuOpen ? "rotate(-45deg) translateY(-3.5px)" : "none",
        }}
      />
    </button>
  </nav>
);

const MenuOverlay = ({ open, setOpen }) => {
  const links = ["Work", "About", "Process", "Skills", "Contact"];
  return (
    <div className={`menu-overlay ${open ? "open" : ""}`}>
      <button
        onClick={() => setOpen(false)}
        style={{
          position: "absolute",
          top: "clamp(16px,3vw,28px)",
          right: "clamp(20px,5vw,60px)",
          background: "none",
          border: "none",
          color: "#fff",
          cursor: "none",
          fontSize: 28,
        }}
      >
        ✕
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(1.5rem, 4vh, 2.5rem)",
        }}
      >
        {links.map((l, i) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={() => setOpen(false)}
            className="font-display"
            style={{
              fontSize: "clamp(2.5rem,9vw,6rem)",
              fontWeight: 800,
              color: "#fff",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              transition: "color 0.2s",
              animationDelay: `${i * 0.06}s`,
            }}
            onMouseEnter={(e) => (e.target.style.color = "#00BCD4")}
            onMouseLeave={(e) => (e.target.style.color = "#fff")}
          >
            {l}
          </a>
        ))}
      </div>
    </div>
  );
};

const Hero = () => (
  <section
    id="work"
    className="noise scanline-wrap"
    style={{
      position: "relative",
      minHeight: "100vh",
      background: "#0B0E14",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "clamp(80px,12vh,140px) clamp(20px,5vw,60px) clamp(40px,7vh,80px)",
      overflow: "hidden",
    }}
  >
    <HeroCanvas />
    <div style={{ position: "relative", zIndex: 2 }}>
      <div className="reveal" style={{ marginBottom: "clamp(0.5rem,2vh,1rem)" }}>
        <img src={edobleWordmark} alt="Edoble" style={{ height: 26, width: "auto", marginBottom: 14, opacity: 0.9 }} />
        <span className="section-label" style={{ color: "#00BCD4", fontWeight: 500 }}>
          ◈ Tech Agency for Design, Apps, Websites & Services
        </span>
      </div>
      <h1 className="hero-title reveal reveal-delay-1" style={{ color: "#fff", maxWidth: "95vw" }}>
        DRIVEN
        <br />
        BY LOGIC
      </h1>
      <p
        className="hero-sub reveal reveal-delay-2"
        style={{
          color: "rgba(255,255,255,0.5)",
          marginTop: "clamp(1rem,3vh,2rem)",
          maxWidth: 480,
          lineHeight: 1.65,
        }}
      >
        EDOBLE designs brands, builds apps, crafts high-performance websites, and delivers reliable
        digital services for growing businesses.
      </p>
      <div
        className="reveal reveal-delay-3"
        style={{
          marginTop: "clamp(1.5rem,4vh,3rem)",
          display: "flex",
          gap: "clamp(0.75rem,2vw,1.5rem)",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <a
          href="#work"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "clamp(10px,1.5vw,14px) clamp(24px,4vw,36px)",
            background: "#00BCD4",
            color: "#0B0E14",
            borderRadius: 999,
            fontWeight: 700,
            textDecoration: "none",
            fontSize: "clamp(0.8rem,1.5vw,0.95rem)",
            letterSpacing: "0.05em",
            transition: "background 0.3s, transform 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#4A90E2")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#00BCD4")}
        >
          VIEW WORK ↓
        </a>
        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "clamp(10px,1.5vw,14px) clamp(24px,4vw,36px)",
            background: "transparent",
            color: "#fff",
            borderRadius: 999,
            fontWeight: 600,
            textDecoration: "none",
            fontSize: "clamp(0.8rem,1.5vw,0.95rem)",
            border: "1.5px solid rgba(255,255,255,0.2)",
            transition: "border-color 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#00BCD4")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)")}
        >
          START A PROJECT
        </a>
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        bottom: "clamp(20px,4vh,40px)",
        right: "clamp(20px,4vw,60px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          width: 1,
          height: "clamp(40px,6vh,70px)",
          background: "linear-gradient(to bottom, transparent, #00BCD4)",
          animation: "fadeSlideUp 2s ease infinite",
        }}
      />
      <span
        style={{
          color: "rgba(255,255,255,0.3)",
          fontSize: 10,
          letterSpacing: "0.15em",
          writingMode: "vertical-rl",
        }}
      >
        SCROLL
      </span>
    </div>
  </section>
);

const About = () => (
  <section
    id="about"
    style={{ background: "#FFFFFF", padding: "clamp(60px,10vh,120px) clamp(20px,5vw,60px)" }}
  >
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "clamp(2rem,6vw,5rem)",
      }}
    >
      <div>
        <p
          className="section-label reveal"
          style={{ color: "#64748B", fontWeight: 600, marginBottom: "clamp(1rem,3vh,2rem)" }}
        >
          BACKGROUND & DATA
        </p>
        <div className="reveal reveal-delay-1" style={{ position: "sticky", top: 120 }}>
          <p
            style={{
              color: "#64748B",
              fontSize: "clamp(0.85rem,1.5vw,1rem)",
              lineHeight: 1.8,
              maxWidth: 320,
            }}
          >
            EDOBLE is a product-minded tech agency that blends strategy, design, and engineering to ship
            digital solutions faster and smarter.
          </p>
          <div
            style={{
              marginTop: "clamp(1.5rem,4vh,3rem)",
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {["LinkedIn ↗", "GitHub ↗", "Dribbble ↗"].map((l) => (
              <a
                key={l}
                href="#"
                className="nav-link"
                style={{
                  color: "#0F1761",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(2rem,5vh,4rem)" }}>
        {[
          {
            num: "01",
            label: "AGENCY PROFILE",
            items: ["Design + Engineering Team", "Remote-first, Global Delivery", "Product, Web & App Specialists"],
          },
          {
            num: "02",
            label: "EXPERIENCE",
            items: [
              "Multi-industry Client Engagements",
              "Startup-to-Scaleup Product Builds",
              "Rapid MVP to Production Launches",
            ],
          },
          {
            num: "03",
            label: "CORE SERVICES",
            items: ["UI/UX & Brand Design", "Websites & Web Applications", "App Development & Ongoing Services"],
          },
        ].map((item, i) => (
          <div
            key={item.num}
            className={`reveal reveal-delay-${i + 1}`}
            onMouseEnter={(e) => (e.currentTarget.style.paddingLeft = "12px")}
            onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = "0")}
            style={{
              paddingBottom: "clamp(1.5rem,4vh,3rem)",
              borderBottom: "1px solid #E2E8F0",
              transition: "padding 0.3s",
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 16 }}>
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: "clamp(1.8rem,4vw,2.5rem)",
                  fontWeight: 800,
                  color: "#F0F4F8",
                  lineHeight: 1,
                }}
              >
                {item.num}
              </span>
              <span className="font-display section-label" style={{ color: "#0F1761", fontWeight: 700 }}>
                {item.label}
              </span>
            </div>
            {item.items.map((it) => (
              <p key={it} style={{ color: "#64748B", fontSize: "clamp(0.82rem,1.5vw,0.95rem)", lineHeight: 2 }}>
                {it}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Marquee = () => (
  <section
    style={{
      background: "#0B0E14",
      padding: "clamp(2rem,5vh,4rem) 0",
      overflow: "hidden",
      borderTop: "1px solid rgba(255,255,255,0.05)",
    }}
  >
    <div className="marquee-inner" aria-hidden="true">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="font-display"
          style={{
            fontSize: "clamp(3rem,8vw,7rem)",
            fontWeight: 800,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(255,255,255,0.3)",
            whiteSpace: "nowrap",
            paddingRight: "clamp(2rem,5vw,4rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Selected Works —&nbsp;
        </span>
      ))}
    </div>
  </section>
);

const Projects = () => {
  const projects = [
    {
      num: "001",
      title: "Conversion-Focused Agency Website",
      tags: ["Node.js", "React", "MongoDB", "REST API"],
      desc: "Complete website redesign and build with CRM integrations, analytics, and lead-capture flows optimized for conversion.",
      color: "#00BCD4",
    },
    {
      num: "002",
      title: "Cross-Platform Client App",
      tags: ["Google Places API", "React", "XLSX Export"],
      desc: "Custom business app with dashboard workflows, role-based access, and API-powered automation for daily operations.",
      color: "#FF6B6B",
    },
    {
      num: "003",
      title: "Brand & Product Design System",
      tags: ["Figma", "SVG Animation", "CSS"],
      desc: "Unified design language including UI kit, brand assets, and reusable components for product and marketing teams.",
      color: "#F6C523",
    },
    {
      num: "004",
      title: "Managed Growth Services",
      tags: ["Next.js", "Tailwind", "Framer Motion"],
      desc: "Long-term design and development support covering performance, feature delivery, and continuous website improvements.",
      color: "#4A90E2",
    },
  ];

  return (
    <section
      id="projects"
      style={{ background: "#0B0E14", padding: "clamp(60px,10vh,120px) clamp(20px,5vw,60px)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "clamp(2rem,5vh,4rem)",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.8rem,5vw,3.5rem)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            Selected Works
          </h2>
          <span className="section-label" style={{ color: "#64748B" }}>
            0{projects.length} PROJECTS
          </span>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={p.num}
              className={`project-card reveal reveal-delay-${(i % 3) + 1}`}
              style={{
                borderRadius: "clamp(12px,2vw,20px)",
                padding: "clamp(1.5rem,4vw,3rem)",
                background: "rgba(255,255,255,0.02)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "clamp(0.75rem,2vw,1.5rem)",
                    marginBottom: "clamp(1rem,3vh,1.5rem)",
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: "clamp(2.5rem,6vw,4.5rem)",
                      fontWeight: 800,
                      color: p.color,
                      opacity: 0.25,
                      lineHeight: 1,
                    }}
                  >
                    {p.num}
                  </span>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "clamp(1.1rem,2.5vw,1.6rem)",
                      fontWeight: 700,
                      color: "#fff",
                      lineHeight: 1.2,
                    }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p
                  style={{
                    color: "#64748B",
                    fontSize: "clamp(0.82rem,1.5vw,0.95rem)",
                    lineHeight: 1.7,
                    marginBottom: "clamp(1rem,3vh,1.5rem)",
                  }}
                >
                  {p.desc}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "4px 14px",
                        borderRadius: 999,
                        border: `1px solid ${p.color}30`,
                        color: p.color,
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div
                style={{
                  background: `linear-gradient(135deg, ${p.color}10, ${p.color}05)`,
                  borderRadius: "clamp(8px,1.5vw,12px)",
                  aspectRatio: "16/9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `1px solid ${p.color}20`,
                  minHeight: 140,
                }}
              >
                <span style={{ fontSize: "3rem", opacity: 0.3 }}>◈</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const circleRef = useRef(null);

  useEffect(() => {
    const el = circleRef.current;
    if (!el) {
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("rotate-circle");
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const label = "DESIGN • BUILD • DELIVER • ANALYZE • ";

  return (
    <section
      id="process"
      style={{
        background: "#0B0E14",
        padding: "clamp(60px,12vh,140px) clamp(20px,5vw,60px)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "clamp(3rem,8vw,6rem)",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div ref={circleRef} className="process-circle" style={{ position: "relative" }}>
            <svg viewBox="0 0 240 240" style={{ width: "100%", height: "100%" }}>
              <defs>
                <path id="textCircle" d="M120,120 m-95,0 a95,95 0 1,1 190,0 a95,95 0 1,1 -190,0" />
              </defs>
              <circle cx="120" cy="120" r="95" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <text fontSize="11.5" fontFamily="Syne, sans-serif" fontWeight="600" fill="#64748B" letterSpacing="3">
                <textPath href="#textCircle">{label}</textPath>
              </text>
              <circle cx="120" cy="120" r="60" fill="rgba(0,188,212,0.05)" stroke="rgba(0,188,212,0.2)" strokeWidth="1" />
              <text x="120" y="115" textAnchor="middle" fontSize="28" fontFamily="Syne, sans-serif" fontWeight="800" fill="#00BCD4">
                ◈
              </text>
              <text x="120" y="138" textAnchor="middle" fontSize="9" fontFamily="DM Sans, sans-serif" fill="#64748B" letterSpacing="2">
                PROCESS
              </text>
            </svg>
          </div>
        </div>
        <div>
          <p className="section-label reveal" style={{ color: "#64748B", marginBottom: "clamp(1.5rem,4vh,3rem)" }}>
            HOW EDOBLE WORKS
          </p>
          {[
            {
              n: "01",
              t: "DISCOVER",
              d: "We align on business goals, users, and constraints to define a clear delivery roadmap.",
            },
            {
              n: "02",
              t: "DESIGN",
              d: "Our team designs intuitive journeys, scalable systems, and conversion-ready interfaces.",
            },
            {
              n: "03",
              t: "BUILD",
              d: "We build robust apps and websites with modern architecture, testing, and performance in mind.",
            },
            {
              n: "04",
              t: "DELIVER",
              d: "EDOBLE launches, monitors, and supports your product with ongoing improvements and services.",
            },
          ].map((s, i) => (
            <div
              key={s.n}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                display: "flex",
                gap: "clamp(1rem,3vw,2rem)",
                padding: "clamp(1rem,3vh,1.5rem) 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  color: "#00BCD4",
                  fontFamily: "Syne, sans-serif",
                  fontSize: "clamp(0.7rem,1.5vw,0.8rem)",
                  fontWeight: 700,
                  marginTop: 2,
                  opacity: 0.7,
                  flexShrink: 0,
                }}
              >
                {s.n}
              </span>
              <div>
                <p
                  className="font-display"
                  style={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "clamp(0.85rem,1.8vw,1rem)",
                    letterSpacing: "0.06em",
                    marginBottom: 6,
                  }}
                >
                  {s.t}
                </p>
                <p style={{ color: "#64748B", fontSize: "clamp(0.8rem,1.5vw,0.9rem)", lineHeight: 1.7 }}>
                  {s.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const [open, setOpen] = useState(null);
  const rows = [
    { label: "LANGUAGES", skills: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "SQL", "Bash"] },
    { label: "DEVELOPER TOOLS", skills: ["VS Code", "Git", "Figma", "Postman", "Docker", "Vercel", "Firebase"] },
    {
      label: "TECHNOLOGIES",
      skills: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST API", "GraphQL"],
    },
  ];

  return (
    <section
      id="skills"
      style={{ background: "#F0F4F8", padding: "clamp(60px,10vh,120px) clamp(20px,5vw,60px)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p className="section-label reveal" style={{ color: "#64748B", marginBottom: "clamp(1.5rem,4vh,3rem)" }}>
          SKILLS & TOOLS
        </p>
        <h2
          className="font-display reveal reveal-delay-1"
          style={{
            fontSize: "clamp(1.8rem,5vw,3.5rem)",
            fontWeight: 800,
            color: "#1E232A",
            marginBottom: "clamp(2rem,5vh,4rem)",
            letterSpacing: "-0.02em",
          }}
        >
          What EDOBLE Delivers With
        </h2>
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`accordion-row reveal reveal-delay-${i + 1}`}
            onClick={() => setOpen(open === i ? null : i)}
            style={{ borderTop: i === 0 ? "1px solid #E2E8F0" : "none" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "clamp(1.2rem,3vh,2rem) clamp(0.5rem,2vw,1rem)",
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: "clamp(1.5rem,4vw,2.8rem)",
                  fontWeight: 800,
                  color: "#1E232A",
                  letterSpacing: "-0.02em",
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontSize: "clamp(1.2rem,3vw,1.8rem)",
                  color: open === i ? "#4A90E2" : "#1E232A",
                  transition: "transform 0.3s, color 0.3s",
                  transform: open === i ? "rotate(45deg)" : "none",
                  display: "inline-block",
                }}
              >
                ↗
              </span>
            </div>
            <div className={`accordion-content ${open === i ? "open" : ""}`}>
              <div
                style={{
                  padding: "0 clamp(0.5rem,2vw,1rem) clamp(1.2rem,3vh,2rem)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                {row.skills.map((s) => (
                  <span key={s} className="skill-pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const targets = [9, 1, 6, 50];
  const labels = ["Projects\nDelivered", "Service\nLines", "Design+Build\nCapability", "Client\nSatisfaction %"];
  const suffixes = ["+", "+", "+", "%"];
  const accents = ["#FF6B6B", "#00BCD4", "#F6C523", "#4A90E2"];

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          targets.forEach((target, i) => {
            let start = 0;
            const step = () => {
              start += Math.ceil(target / 40);
              if (start >= target) {
                start = target;
              }
              setCounts((prev) => {
                const n = [...prev];
                n[i] = start;
                return n;
              });
              if (start < target) {
                requestAnimationFrame(step);
              }
            };
            setTimeout(() => requestAnimationFrame(step), i * 120);
          });
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    if (ref.current) {
      obs.observe(ref.current);
    }
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="stats"
      style={{ background: "#0F1761", padding: "clamp(60px,10vh,120px) clamp(20px,5vw,60px)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p className="section-label reveal" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "clamp(1.5rem,4vh,3rem)" }}>
          BY THE NUMBERS
        </p>
        <div className="stats-grid" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {counts.map((c, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                padding: "clamp(2rem,5vh,4rem) clamp(1rem,4vw,3rem)",
                borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.08)" : "none",
                borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <div className="stat-num" style={{ color: "#fff" }}>
                <span style={{ color: accents[i] }}>{c}</span>
                {suffixes[i]}
              </div>
              <p
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "clamp(0.8rem,1.5vw,0.9rem)",
                  marginTop: "0.75rem",
                  lineHeight: 1.5,
                  whiteSpace: "pre-line",
                  fontWeight: 500,
                }}
              >
                {labels[i]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section
    id="contact"
    style={{
      background: "#F7F7F9",
      padding: "clamp(60px,10vh,120px) clamp(20px,5vw,60px) 0",
      overflow: "hidden",
    }}
  >
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <p className="section-label reveal" style={{ color: "#64748B", marginBottom: "clamp(1.5rem,4vh,3rem)" }}>
        GET IN TOUCH
      </p>
      <a href="mailto:hello@edoble.com" className="reveal">
        <h2
          className="font-display cta-arrow"
          style={{
            fontSize: "clamp(2.5rem,8vw,7rem)",
            fontWeight: 800,
            color: "#1E232A",
            lineHeight: 1,
            letterSpacing: "-0.03em",
            textDecoration: "none",
            display: "block",
            cursor: "none",
          }}
        >
          TALK TO EDOBLE →
        </h2>
      </a>
      <div
        className="reveal reveal-delay-1"
        style={{
          marginTop: "clamp(2rem,5vh,4rem)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "clamp(1.5rem,4vw,3rem)",
          paddingTop: "clamp(1.5rem,4vh,3rem)",
          borderTop: "1px solid #E2E8F0",
        }}
      >
        <div>
          <p className="section-label" style={{ color: "#64748B", marginBottom: 12 }}>
            EMAIL
          </p>
          <a
            href="mailto:hello@edoble.com"
            style={{ color: "#1E232A", textDecoration: "none", fontSize: "clamp(0.85rem,1.8vw,1rem)", fontWeight: 500 }}
          >
            hello@edoble.com
          </a>
        </div>
        <div>
          <p className="section-label" style={{ color: "#64748B", marginBottom: 12 }}>
            AVAILABILITY
          </p>
          <p style={{ color: "#1E232A", fontSize: "clamp(0.85rem,1.8vw,1rem)", fontWeight: 500 }}>
            Designing, Building & Supporting
          </p>
        </div>
        <div>
          <p className="section-label" style={{ color: "#64748B", marginBottom: 12 }}>
            SOCIALS
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            {["LinkedIn", "GitHub", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="nav-link"
                style={{ color: "#1E232A", textDecoration: "none", fontSize: "clamp(0.82rem,1.5vw,0.9rem)", fontWeight: 600 }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <a
            href="mailto:hello@edoble.com"
            style={{
              padding: "clamp(10px,1.5vw,14px) clamp(20px,3vw,32px)",
              background: "#0F1761",
              color: "#fff",
              borderRadius: 999,
              fontWeight: 700,
              textDecoration: "none",
              fontSize: "clamp(0.8rem,1.5vw,0.9rem)",
              letterSpacing: "0.05em",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#FF6B6B")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0F1761")}
          >
            SEND MESSAGE ↗
          </a>
        </div>
      </div>
    </div>
    <div style={{ marginTop: "clamp(3rem,6vh,5rem)", overflow: "hidden", paddingBottom: 0 }}>
      <div style={{ opacity: 0.12, transform: "translateY(10%)", userSelect: "none", textAlign: "center" }}>
        <img src={edobleWordmark} alt="Edoble" style={{ width: "min(80vw, 980px)", height: "auto" }} />
      </div>
    </div>
    <div
      style={{
        background: "#F7F7F9",
        padding: "clamp(1rem,2vh,1.5rem) clamp(20px,5vw,60px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "0.75rem",
        borderTop: "1px solid #E2E8F0",
        marginTop: 0,
      }}
    >
      <span style={{ color: "#64748B", fontSize: "clamp(0.7rem,1.5vw,0.8rem)" }}>
        © 2026 EDOBLE. All rights reserved.
      </span>
      <span style={{ color: "#64748B", fontSize: "clamp(0.7rem,1.5vw,0.8rem)" }}>
        Built with React · Designed with ♥
      </span>
    </div>
  </section>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  return (
    <>
      <GlobalStyles />
      <Cursor />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MenuOverlay open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Projects />
        <Process />
        <Skills />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
