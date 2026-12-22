import { useState, useEffect, lazy, Suspense } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import profileImg from "./assets/profile.png";
import { fallToCivilQuant, prefetchCivilQuant } from "./civilquantFall";
// Loaded on demand so the home page bundle stays small.
const ProjectsGallery = lazy(() => import("./pages/projects/ProjectsGallery.jsx"));

const NAV_ITEMS = ["Home", "Experience", "Projects", "Tools", "About", "Contact"];

// Rendered at "/" (page="home") and "/projects" (page="projects") so both
// share the header, menu, styles and footer.
function App({ page = "home" }) {
  const isHome = page === "home";
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeExp, setActiveExp] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  // Section to jump to when arriving from /projects via a nav link.
  const [scrollTarget] = useState(() => location.state?.scrollTo || null);
  // The intro animation only plays on a fresh landing at the top of the home page.
  const skipIntro = !isHome || Boolean(scrollTarget);

  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (scrollTarget) {
      requestAnimationFrame(() =>
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth" })
      );
    }
  }, [scrollTarget]);

  const goTo = (item) => {
    setMenuOpen(false);
    if (item === "Projects") {
      if (location.pathname !== "/projects") navigate("/projects");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = item === "Home" ? null : item.toLowerCase();
    if (!isHome) {
      navigate("/", { state: { scrollTo: target } });
      return;
    }
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  };
  // Card rows shared by the Tools section and the Projects page.
  const renderRows = (items, sectionId) =>
    items.map((p, i) => (
      <div
        key={p.id}
        className={`project-row ${p.link ? "clickable" : ""} fade-in s${Math.min(i + 1, 4)} ${v(sectionId) ? "show" : ""}`}
        onClick={() => {
          if (!p.link) return;
          // Full page load: the proxied path is not a react-router route.
          if (p.external) window.location.href = p.link;
          else navigate(p.link);
        }}
      >
        <div className="project-row-num">{String(i + 1).padStart(2, "0")}</div>
        <div className="project-row-title">{p.title}</div>
        <div className="project-row-desc">{p.description}</div>
        <div className="project-row-stack">{p.stack}</div>
      </div>
    ));
  const navHref = (item) => (item === "Projects" ? "/projects" : "/");
  const isActive = (item) => item === "Projects" && !isHome;

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisibleSections((p) => new Set([...p, e.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-section]").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide((s) => (s + 1) % 3), 10000);
    return () => clearInterval(timer);
  }, []);

  const v = (id) => visibleSections.has(id);

  const experiences = [
    {
      role: "Finance Lead",
      org: "Marble",
      period: "August 2025 — Present",
      location: "San Francisco, CA",
      work: [
        "Own the financial strategy for an AI tutoring startup, building budgeting, forecasting, and cash-flow models to guide runway management and fundraising decisions",
        "Partner with leadership on unit economics and pricing, and establish the accounting, reporting, and internal controls needed to scale the AI product",
      ],
    },
    {
      role: "Senior Project Engineer",
      org: "JMA Civil",
      period: "April 2024 — August 2025",
      location: "Oakland, CA",
      work: [
        "Lead the design and management of rail transit and transportation infrastructure projects, including roadway crossings, utility systems, and related facilities worth over $100 million",
        "Perform complex civil engineering analysis, encompassing grading, drainage, and hydraulic calculations, and utility design for water, sewer, gas, and communication systems",
        "Coordinate multidisciplinary teams and stakeholders, managing subconsultants, interfacing with railroads and permitting agencies, and preparing technical reports and design documentation",
      ],
    },
    {
      role: "Civil Engineer",
      org: "City of Roseville",
      period: "July 2020 — April 2024",
      location: "Roseville, CA",
      work: [
        "Conducted structural analysis and design for over 12 structures, including buildings, bridges, and towers, utilizing engineering principles to ensure their integrity and safety",
        "Developed construction plans and specifications for various projects worth over $100 million, ensuring meticulous consideration of materials, dimensions, and load capacities to deliver robust and cost-effective solutions",
        "Provided technical guidance and support to clients, architects, and contractors, offering expert advice and recommendations on structural design considerations, material selection, and construction methodologies for more than 40 projects",
      ],
    },
    {
      role: "Data Engineer Intern",
      org: "Institute of Transportation Studies at UC Davis",
      period: "April 2019 — June 2020",
      location: "Davis, CA",
      work: [
        "Assisted with a PhD's dissertation studying the effect of autonomous driving vehicles on road traffic congestion in downtown areas, such as San Francisco, by actively participating in data collection, analysis, and visualization using Python",
        "Contributed to the collection and annotation of parking resources/supplies in multiple studied sites/cities, utilizing open source software such as SUMO (Simulation of Urban MObility) to streamline the process and ensure data compatibility",
      ],
    },
    {
      role: "Structural Engineer Intern",
      org: "City of West Sacramento",
      period: "Sep. 2018 — July 2019",
      location: "West Sacramento, CA",
      work: [
        "Contributed to the collection of engineering and survey data, and actively participated in the draft of design and construction standards for public improvements",
        "Collaborated closely with senior engineers to generate detailed engineering drawings, perform calculations, and validate design specifications",
        "Engaged as an assistant to the City Structural Engineer, actively participated in infrastructure planning and played a key role in designing and preparing plans, specifications, and estimates",
      ],
    },
    {
      role: "Transportation Engineer Intern",
      org: "Jacobs Engineering",
      period: "June 2018 — Sep. 2018",
      location: "Sacramento, CA",
      work: [
        "Thoroughly examined 14 technical manuals (i.e., AISC Steel Manual & ASCE 7), gained a comprehensive understanding of industry codes, regulatory standards, and company policies",
        "Under the direction of a Professional Engineer, performed a variety of basic engineering support assignments that required a fundamental knowledge of design/drafting standards, practices, and techniques",
        "Contributed to the successful completion of 4 bridge and seismic designs and participated in the production of construction plans utilizing industry softwares (MicroStation and AutoCAD Civil 3D)",
      ],
    },
  ];

  // OLD PROJECT CARD DESIGN - kept for potential reuse
  // const projects = [
  //   {
  //     id: 1,
  //     title: "StructCalc",
  //     description: "Open-source structural design automation tool. Beam, column, and footing design per ACI 318 and AISC standards.",
  //     stack: "Python · Streamlit · NumPy",
  //   },
  //   {
  //     id: 2,
  //     title: "BridgeWatch",
  //     description: "Real-time bridge health monitoring dashboard with sensor data visualization and anomaly detection.",
  //     stack: "React · D3.js · Node.js",
  //   },
  //   {
  //     id: 3,
  //     title: "SitePlan AI",
  //     description: "ML model generating preliminary grading plans from site survey data and satellite imagery.",
  //     stack: "Python · TensorFlow · OpenCV",
  //   },
  // ];

  const projects = [
    {
      id: 1,
      title: "Scope AI",
      description: "An AI agent that generates professional Civil Engineering Scope of Work documents as downloadable PDFs from project details using deep research.",
      stack: "Python · React · OpenAI",
      link: "/agent",
    },
    {
      id: 2,
      title: "Quantity Extractor",
      description: "AI-powered quantity takeoff from civil engineering plan sets, delivered as a PDF report for engineer verification",
      stack: "Python · FastAPI · Claude API",
      link: "/quantity-extractor",
      // Proxied to the Railway app by a vercel.json rewrite, so it must be a
      // full page load — react-router would try to resolve it as an app route.
      external: true,
    },
    {
      id: 3,
      title: "Plan Summarizer",
      description: "AI-generated summaries of civil engineering plan sets, delivered as a downloadable PDF for quick project review.",
      stack: "Python · FastAPI · Claude API",
      link: "/plan-summarizer",
      // Proxied to the Railway app by a vercel.json rewrite, so it must be a
      // full page load — react-router would try to resolve it as an app route.
      external: true,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&family=Barlow+Condensed:wght@800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
          background: #fff; color: #000;
          -webkit-font-smoothing: antialiased;
        }
        ::selection { background: #000; color: #fff; }
        a { color: inherit; text-decoration: none; }
        section[id] { scroll-margin-top: 80px; }

        /* ANIMATIONS */
        .fade-in {
          opacity: 0; transform: translateY(32px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .fade-in.show { opacity: 1; transform: none; }
        .s1 { transition-delay: 0.06s; }
        .s2 { transition-delay: 0.14s; }
        .s3 { transition-delay: 0.22s; }
        .s4 { transition-delay: 0.32s; }

        /* === NAV === */
        /* Same structure: centered horizontal links, uppercase, letter-spaced */
        .header {
          width: 100%;
          padding: 28px 24px;
          display: flex;
          justify-content: center;
          background: #fff;
          position: sticky; top: 0; z-index: 50;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          backdrop-filter: blur(12px);
          background: rgba(255,255,255,0.92);
          opacity: 0;
          transform: translateY(-20px);
          animation: navReveal 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.6s forwards;
        }
        .nav {
          display: flex;
          gap: 40px;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
        }
        .nav-link {
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #000;
          text-decoration: none;
          padding: 6px 12px;
          transition: color 0.2s ease, background 0.2s ease;
        }
        @media (max-width: 1024px) {
          .nav { gap: 12px; }
        }
        .nav-link:hover,
        .nav-link.active {
          color: #fff;
          background: #000;
        }
        /* Pages other than a fresh home landing skip the intro reveal */
        .header.no-intro,
        .page-content.no-intro { opacity: 1; transform: none; animation: none; }

        /* === HERO === */
        /* Same structure: full-width black block, centered name, image behind */
        .intro-section {
          width: 100%;
          height: 520px;
          position: relative;
          background: #000;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }
        .intro-bg {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        /* Subtle structural grid behind the hero name */
        .intro-grid {
          position: absolute; inset: 0; z-index: 1;
          width: 100%; height: 100%;
          opacity: 0.08;
        }
        .intro-grid line {
          stroke: #fff; stroke-width: 0.5;
        }
        .intro-grid circle {
          fill: #fff;
        }
        .intro-content {
          position: relative; z-index: 3;
          text-align: center;
          color: #fff;
          width: 100%;
          padding: 0 24px;
        }
        .intro-name {
          font-size: clamp(32px, 8vw, 72px);
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          line-height: 1.1;
          margin-bottom: 16px;
          opacity: 0;
          transform: translateY(30px);
          animation: heroNameIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1s forwards;
        }
        .intro-tagline {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 15px;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(20px);
          animation: heroTaglineIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.3s forwards;
        }
        .intro-wipe {
          position: absolute;
          inset: 0;
          z-index: 10;
          background: #fff;
          animation: heroWipe 0.9s cubic-bezier(0.7, 0, 0.3, 1) 0.3s forwards;
        }
        @keyframes heroWipe {
          to { transform: translateY(-100%); }
        }
        @keyframes heroNameIn {
          to { opacity: 1; transform: none; }
        }
        @keyframes heroTaglineIn {
          to { opacity: 1; transform: none; }
        }
        @keyframes navReveal {
          to { opacity: 1; transform: none; }
        }
        @keyframes pageReveal {
          to { opacity: 1; }
        }
        .page-content {
          opacity: 0;
          animation: pageReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1.8s forwards;
        }
        /* Thin line at bottom of hero */
        .intro-line {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 1px; background: rgba(255,255,255,0.1);
        }

        /* === EXPERIENCE === */
        .experience-section {
          width: 100%;
          padding: 80px 24px;
          background: #fff;
        }
        .experience-inner {
          max-width: 900px;
          margin: 0 auto;
        }
        .section-heading {
          text-align: center;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 48px;
        }
        .exp-list {
          border-top: 1px solid #e5e5e5;
        }
        .exp-row {
          border-bottom: 1px solid #e5e5e5;
          cursor: pointer;
        }
        .exp-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 0;
          transition: padding 0.3s ease;
        }
        .exp-row:hover:not(.open) .exp-top { padding-left: 8px; }
        .exp-top-left {
          display: flex; gap: 24px; align-items: baseline;
        }
        .exp-role-title {
          font-size: 18px; font-weight: 500;
        }
        .exp-org-name {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px; color: #999;
        }
        .exp-org-link {
          text-decoration: underline;
          text-underline-offset: 2px;
          transition: color 0.2s ease;
        }
        .exp-org-link:hover { color: #000; }
        .exp-period-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: #999;
        }
        .exp-plus {
          font-size: 20px; color: #ccc;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease;
          flex-shrink: 0;
        }
        .exp-plus.open { transform: rotate(45deg); color: #000; }
        .exp-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .exp-body.open { max-height: 300px; }
        .exp-body-inner {
          padding: 0 0 24px 0;
        }
        .exp-location {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: #bbb; margin-bottom: 12px;
        }
        .exp-detail {
          font-size: 15px; line-height: 1.8; color: #666;
          padding: 4px 0; display: flex; gap: 10px;
        }
        .exp-detail::before {
          content: '—'; color: #ddd; flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .exp-row:hover:not(.open) .exp-top { padding-left: 0; }
          .exp-top-left { flex-direction: column; gap: 2px; }
          .exp-row {
            position: relative;
            transition: background 0.3s ease;
          }
          .exp-row::before {
            content: '';
            position: absolute;
            left: -12px;
            top: 0;
            bottom: 0;
            width: 3px;
            background: #000;
            transform: scaleY(0);
            transform-origin: top;
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .exp-row.open {
            background: #fafafa;
          }
          .exp-row.open::before {
            transform: scaleY(1);
          }
        }

        /* === PROJECTS === */
        .projects-section {
          width: 100%;
          padding: 80px 24px;
          background: #fafafa;
        }
        .projects-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* OLD PROJECT CARD DESIGN - kept for potential reuse
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }
        .project-card {
          aspect-ratio: 1 / 1;
          border: 1px solid #e5e5e5;
          border-radius: 24px;
          background: #fff;
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease,
                      background 0.35s ease,
                      color 0.35s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.08);
          background: #000;
          color: #fff;
          border-color: #000;
        }
        .project-card-top {}
        .project-num {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #ccc;
          letter-spacing: 0.06em; margin-bottom: 16px;
          transition: color 0.35s ease;
        }
        .project-card:hover .project-num { color: rgba(255,255,255,0.3); }
        .project-title {
          font-size: 22px; font-weight: 600;
          letter-spacing: -0.01em; margin-bottom: 12px;
        }
        .project-desc {
          font-size: 14px; line-height: 1.7;
          color: #888;
          transition: color 0.35s ease;
        }
        .project-card:hover .project-desc { color: rgba(255,255,255,0.5); }
        .project-card-bottom {}
        .project-stack {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: #bbb;
          letter-spacing: 0.02em;
          transition: color 0.35s ease;
        }
        .project-card:hover .project-stack { color: rgba(255,255,255,0.35); }
        END OLD PROJECT CARD DESIGN */

        /* NEW: Horizontal row layout */
        .project-rows {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .project-row {
          display: grid;
          /* Stack column is a fixed track, not max-content: every row is its own
             grid, so an intrinsic width would size per-card and misalign the
             columns between cards. 240px clears the widest stack string
             (~216px at 12px IBM Plex Mono) so it never wraps. */
          grid-template-columns: 80px 1fr 1fr 240px;
          align-items: center;
          gap: 24px;
          background: #fff;
          border: 1px solid #e5e5e5;
          border-radius: 20px;
          padding: 36px 40px;
          position: relative;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease,
                      background 0.35s ease,
                      color 0.35s ease;
        }
        .project-row.clickable { cursor: pointer; }
        .project-row:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.08);
          background: #000;
          color: #fff;
          border-color: #000;
        }
        .project-row-num {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          color: #ccc;
          letter-spacing: 0.06em;
          font-weight: 500;
          transition: color 0.35s ease;
        }
        .project-row:hover .project-row-num { color: rgba(255,255,255,0.3); }
        .project-row-title {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .project-row-desc {
          font-size: 14px;
          line-height: 1.7;
          color: #888;
          transition: color 0.35s ease;
        }
        .project-row:hover .project-row-desc { color: rgba(255,255,255,0.5); }
        .project-row-stack {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #bbb;
          letter-spacing: 0.02em;
          text-align: right;
          white-space: nowrap;
          transition: color 0.35s ease;
        }
        .project-row:hover .project-row-stack { color: rgba(255,255,255,0.35); }
        /* Node dot — top right corner */
        .project-row-node {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #e5e5e5;
          transition: background 0.35s ease;
        }
        .project-row:hover .project-row-node { background: rgba(255,255,255,0.25); }

        @media (max-width: 768px) {
          .project-row {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 28px 24px;
          }
          /* Single column here, so the stack has only the card's width to work
             with — release nowrap rather than let it run off-screen. It breaks
             at the separators only; the non-breaking space in "Claude API"
             keeps that name intact. */
          .project-row-stack { text-align: left; white-space: normal; }
        }

        /* === ABOUT === */
        /* Same structure: full-width black section, image left, text right */
        .about-section {
          width: 100%;
          padding: 80px 0;
          background: #000;
          color: #fff;
        }
        .about-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          align-items: center;
          gap: 56px;
        }
        .about-image-wrap {
          flex-shrink: 0;
          width: min(330px, 30vw);
          background: #1a1a1a;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
        }
        .about-image-wrap img {
          width: 100%;
          height: auto;
          display: block;
        }
        .about-image-placeholder {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: rgba(255,255,255,0.2);
          letter-spacing: 0.06em;
        }
        .about-content {
          max-width: 560px;
        }
        .about-content h2 {
          font-size: 14px; font-weight: 500;
          letter-spacing: 0.18em; text-transform: uppercase;
          margin-bottom: 24px; color: #fff;
        }
        .about-content p {
          font-size: 16px; line-height: 1.85;
          color: rgba(255,255,255,0.6);
          margin-bottom: 20px;
        }
        /* Independent project: one quiet linked panel under the bio */
        .about-side {
          display: block;
          margin-top: 28px;
          padding: 20px 22px 22px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: #fff;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }
        /* Hover inverts the panel to white (the software project cards go
           white to black); the logo keeps its brand colours. */
        .about-side:hover, .about-side:focus-visible {
          background: #fff;
          border-color: #fff;
          color: #000;
        }
        .about-side:hover .about-side-label, .about-side:focus-visible .about-side-label { color: rgba(0,0,0,0.55); }
        .about-side:hover .about-side-desc, .about-side:focus-visible .about-side-desc { color: rgba(0,0,0,0.72); }
        .about-side:focus-visible { outline: 1px solid #fff; outline-offset: 4px; }
        .about-side-label {
          display: block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          margin-bottom: 14px;
          transition: color 0.3s ease;
        }
        .about-side-row {
          display: flex; align-items: center; gap: 12px;
        }
        .about-side-mark { width: 28px; height: 28px; flex-shrink: 0; }
        .about-side-name { font-size: 18px; font-weight: 500; letter-spacing: -0.005em; }
        .about-side-arrow {
          width: 18px; height: 18px; margin-left: auto; flex-shrink: 0;
          color: rgba(255,255,255,0.7);
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .about-side:hover .about-side-arrow, .about-side:focus-visible .about-side-arrow {
          color: #000; transform: translate(2px, -2px);
        }
        .about-side-desc {
          display: block;
          margin-top: 10px;
          font-size: 14px; line-height: 1.7;
          color: rgba(255,255,255,0.72);
          transition: color 0.3s ease;
        }

        @media (max-width: 768px) {
          .about-inner {
            flex-direction: column; padding: 0 24px;
            align-items: flex-start;
            gap: 40px;
          }
          .about-image-wrap { width: 100%; }
        }

        /* === CONTACT === */
        .contact-section {
          width: 100%;
          padding: 80px 24px;
          background: #fff;
        }
        .contact-inner {
          max-width: 560px;
          margin: 0 auto;
          text-align: center;
        }
        .contact-text {
          font-size: 16px; line-height: 1.7;
          color: #888; margin-bottom: 40px;
        }
        .contact-links {
          display: flex; flex-direction: column; gap: 0;
          text-align: left;
          border-top: 1px solid #e5e5e5;
        }
        .contact-link {
          display: flex; justify-content: space-between; align-items: center;
          padding: 18px 0;
          border-bottom: 1px solid #e5e5e5;
          text-decoration: none; color: #000;
          transition: padding-left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .contact-link:hover { padding-left: 10px; }
        .contact-link-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #bbb;
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .contact-link-value {
          font-size: 15px; margin-top: 2px;
        }
        .contact-link-arrow {
          font-size: 14px; color: #ccc;
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .contact-link:hover .contact-link-arrow {
          transform: translateX(4px); color: #000;
        }
        .contact-link-phone {
          pointer-events: auto; cursor: default;
        }
        .contact-link-phone .contact-link-arrow { display: none; }

        /* === FOOTER === */
        .footer {
          width: 100%;
          padding: 24px;
          text-align: center;
          border-top: 1px solid #e5e5e5;
        }
        .footer-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: #ccc;
        }

        /* === HAMBURGER MENU === */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 28px;
          height: 28px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          z-index: 101;
        }
        .hamburger span {
          display: block;
          width: 100%;
          height: 2px;
          background: #000;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .hamburger.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
          background: #fff;
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
          background: #fff;
        }

        .menu-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: #000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.35s;
        }
        .menu-overlay.open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }
        .menu-overlay-link {
          font-size: 28px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff;
          text-decoration: none;
          padding: 20px 0;
          transition: color 0.2s ease;
        }
        .menu-overlay-link:hover { color: rgba(255,255,255,0.5); }
        .menu-close {
          position: absolute;
          top: 28px;
          right: 24px;
          width: 28px;
          height: 28px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .menu-close span {
          position: absolute;
          width: 100%;
          height: 2px;
          background: #fff;
        }
        .menu-close span:first-child { transform: rotate(45deg); }
        .menu-close span:last-child { transform: rotate(-45deg); }

        @media (max-width: 768px) {
          .hamburger { display: flex; }
          .header { justify-content: flex-end; opacity: 1; transform: none; animation: none; }
          .nav { display: none; }
          .intro-wipe { display: none; }
          .intro-name { opacity: 1; transform: none; animation: none; }
          .intro-tagline { opacity: 1; transform: none; animation: none; }
          .page-content { opacity: 1; animation: none; }
          .contact-link:hover { padding-left: 0; }
          .contact-link:hover .contact-link-arrow { transform: none; color: #ccc; }
          .contact-link-phone { pointer-events: auto; cursor: pointer; }
          .contact-link-phone .contact-link-arrow { display: inline; }
        }

        /* Tagline: two lines once a single line no longer fits */
        @media (max-width: 720px) {
          .intro-tagline { line-height: 1.8; }
          .intro-tagline-a { display: block; }
          .intro-tagline-sep { display: none; }
        }

        /* === MOBILE (iPhone 12 Pro: 390×844) === */
        @media (max-width: 480px) {

          /* HERO — reduce height so it doesn't dominate the viewport */
          .intro-section { height: 360px; }
          .intro-tagline { font-size: 12px; letter-spacing: 0.06em; }

          /* EXPERIENCE — tighten padding, allow taller expanded bodies */
          .experience-section { padding: 56px 16px; }
          .section-heading { margin-bottom: 32px; font-size: 13px; }
          .exp-role-title { font-size: 16px; }
          .exp-org-name { font-size: 12px; }
          .exp-period-text { font-size: 11px; }
          .exp-body.open { max-height: 600px; }
          .exp-detail { font-size: 14px; line-height: 1.7; }

          /* PROJECTS — tighten padding on mobile */
          .projects-section { padding: 56px 16px; }
          .project-row { padding: 24px 20px; border-radius: 16px; }
          .project-row-title { font-size: 18px; }
          .project-row-desc { font-size: 13px; }

          /* ABOUT — tighten inner padding */
          .about-section { padding: 56px 0; }
          .about-inner { padding: 0 16px; gap: 32px; }
          .about-image-wrap { border-radius: 12px; }
          .about-content p { font-size: 15px; line-height: 1.75; }

          /* CONTACT — tighten padding */
          .contact-section { padding: 56px 16px; }
          .contact-text { font-size: 15px; margin-bottom: 28px; }
          .contact-link-value { font-size: 14px; }

          /* BEYOND — mobile */
          .btb-section { padding: 56px 16px; }
          .btb-visual { transform: scale(0.85); }
          .btb-text { font-size: 14px; padding: 0 8px; }
          .btb-arrows button { width: 36px; height: 36px; }
        }

        /* === BEYOND THE BLUEPRINTS === */
        .btb-section {
          width: 100%;
          padding: 140px 24px 140px;
          background: #fff;
          border-top: 1px solid #e5e5e5;
          border-bottom: 1px solid #e5e5e5;
        }
        .btb-inner {
          max-width: 700px;
          margin: 0 auto;
          text-align: center;
        }
        .btb-carousel {
          position: relative;
          overflow: hidden;
        }
        .btb-slide {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.6s ease;
          pointer-events: none;
        }
        .btb-slide.active {
          position: relative;
          opacity: 1;
          pointer-events: auto;
        }
        .btb-tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #bbb;
          margin-bottom: 28px;
        }
        .btb-visual {
          height: 130px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 28px;
        }
        .btb-text {
          font-size: 15px;
          line-height: 1.8;
          color: #888;
          max-width: 540px;
        }
        .btb-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin-top: 36px;
        }
        .btb-dots {
          display: flex;
          gap: 8px;
        }
        .btb-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #e5e5e5;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        .btb-dot.active {
          background: #000;
        }
        .btb-arrows button {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid #e5e5e5;
          background: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #999;
          transition: all 0.25s ease;
        }
        .btb-arrows button:hover {
          border-color: #000;
          color: #000;
        }
      `}</style>

      {/* NAV */}
      <header className={`header ${skipIntro ? "no-intro" : ""}`}>
        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={navHref(item)}
              className={`nav-link ${isActive(item) ? "active" : ""}`}
              aria-current={isActive(item) ? "page" : undefined}
              onClick={(e) => { e.preventDefault(); goTo(item); }}
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Mobile menu overlay */}
      <div className={`menu-overlay ${menuOpen ? "open" : ""}`}>
        <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <span />
          <span />
        </button>
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={navHref(item)}
            className="menu-overlay-link"
            aria-current={isActive(item) ? "page" : undefined}
            onClick={(e) => { e.preventDefault(); goTo(item); }}
          >
            {item}
          </a>
        ))}
      </div>

      {isHome ? (
      <>
      {/* HERO — same full-width black block with centered name */}
      <section id="home" className="intro-section">
        <div className="intro-wipe" />
        {/* Structural grid — subtle engineering nod */}
        <svg className="intro-grid" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice">
          {/* Vertical lines */}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={520} />
          ))}
          {/* Horizontal lines */}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 104} x2={1200} y2={i * 104} />
          ))}
          {/* Node points at intersections */}
          {Array.from({ length: 13 }, (_, i) =>
            Array.from({ length: 6 }, (_, j) => (
              <circle key={`n${i}-${j}`} cx={i * 100} cy={j * 104} r={1.5} />
            ))
          )}
        </svg>

        <div className="intro-content">
          <h1 className="intro-name">Gursewak Singh</h1>
          <div className="intro-tagline">
            <span className="intro-tagline-a">Licensed Civil Engineer</span>
            <span className="intro-tagline-sep"> · </span>
            <span>AI Development · Creative Programmer</span>
          </div>
        </div>
        <div className="intro-line" />
      </section>

      <div className={`page-content ${skipIntro ? "no-intro" : ""}`}>
      {/* EXPERIENCE */}
      <section
        id="experience"
        className="experience-section"
        data-section
      >
        <div className="experience-inner">
          <h2 className={`section-heading fade-in ${v("experience") ? "show" : ""}`}>
            Experience
          </h2>
          <div className={`exp-list fade-in s1 ${v("experience") ? "show" : ""}`}>
            {experiences.map((e, i) => (
              <div
                key={i}
                className={`exp-row ${activeExp === i ? "open" : ""}`}
                onClick={() => setActiveExp(activeExp === i ? null : i)}
              >
                <div className="exp-top">
                  <div className="exp-top-left">
                    <span className="exp-role-title">{e.role}</span>
                    {e.url ? (
                      <a
                        className="exp-org-name exp-org-link"
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(ev) => ev.stopPropagation()}
                      >
                        {e.org}
                      </a>
                    ) : (
                      <span className="exp-org-name">{e.org}</span>
                    )}
                    <span className="exp-period-text">{e.period}</span>
                  </div>
                  <span className={`exp-plus ${activeExp === i ? "open" : ""}`}>+</span>
                </div>
                <div className={`exp-body ${activeExp === i ? "open" : ""}`}>
                  <div className="exp-body-inner">
                    <div className="exp-location">{e.location}</div>
                    {e.work.map((w, j) => (
                      <div key={j} className="exp-detail">{w}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OLD PROJECT CARD DESIGN - kept for potential reuse
      <section id="projects" className="projects-section" data-section>
        <div className="projects-inner">
          <h2 className={`section-heading fade-in ${v("projects") ? "show" : ""}`}>Projects</h2>
          <div className="project-grid">
            {projects.map((p, i) => (
              <div key={p.id} className={`project-card fade-in s${i + 1} ${v("projects") ? "show" : ""}`} onClick={() => setActiveModal(p.id)}>
                <div className="project-card-top">
                  <div className="project-num">0{p.id}</div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.description}</p>
                </div>
                <div className="project-card-bottom">
                  <div className="project-stack">{p.stack}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* PROJECTS — horizontal row layout */}
      <section
        id="tools"
        className="projects-section"
        data-section
      >
        <div className="projects-inner">
          <h2 className={`section-heading fade-in ${v("tools") ? "show" : ""}`}>
            Tools
          </h2>
          <div className="project-rows">{renderRows(projects, "tools")}</div>
        </div>
      </section>

      {/* ABOUT — same full-width black section, image left + text right */}
      <section
        id="about"
        className="about-section"
        data-section
      >
        <div className={`about-inner fade-in ${v("about") ? "show" : ""}`}>
          <div className="about-image-wrap">
            <img src={profileImg} alt="Gursewak Singh" />
          </div>
          <div className="about-content">
            <h2>About Me</h2>
            <p>
              I am Gursewak Singh, a passionate professional with a strong focus on Civil Engineering and Programming. I enjoy combining technical expertise with problem-solving skills to design efficient, innovative solutions. I thrive on tackling challenging projects, continuously learning, and delivering high-quality results. Outside of work, I am curious, detail-oriented, and enjoy exploring new technologies and methods to expand my knowledge and capabilities, which led me to build CivilQuant.ai in my own time.
            </p>
            <a
              className="about-side"
              href="https://civilquant.ai/"
              rel="noopener"
              onClick={fallToCivilQuant}
              onPointerEnter={() => prefetchCivilQuant()}
              onFocus={() => prefetchCivilQuant()}
            >
              <span className="about-side-label">Founder · Early-stage AI venture</span>
              <span className="about-side-row">
                <svg className="about-side-mark" viewBox="0 0 32 32" aria-hidden="true">
                  <rect width="32" height="32" rx="7" fill="#0e7490" />
                  <path d="M7 22h18M7 16h18M10 10v14M22 10v14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                <span className="about-side-name">CivilQuant.ai</span>
                <svg className="about-side-arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="about-side-desc">
                AI-assisted quantity takeoff for civil engineering. It reads entire plan sets, finds the quantities and traces every number to its source sheet, so engineers verify results instead of searching drawings.
              </span>
            </a>
          </div>
        </div>

      </section>

      {/* BEYOND THE BLUEPRINTS */}
      <section
        id="beyond"
        className="btb-section"
        data-section
      >
        <div className={`btb-inner fade-in ${v("beyond") ? "show" : ""}`}>
          <div className="btb-carousel">
            {/* Slide 1 — Currently Reading */}
            <div className={`btb-slide ${activeSlide === 0 ? "active" : ""}`}>
              <div className="btb-tag">Currently Reading</div>
              <div className="btb-visual">
                <svg width="180" height="130" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Book stack — 5 rectangles */}
                  <rect x="30" y="6" width="24" height="124" rx="2" stroke="#000" strokeWidth="1" />
                  <rect x="58" y="26" width="20" height="104" rx="2" stroke="#000" strokeWidth="1" />
                  <rect x="82" y="16" width="22" height="114" rx="2" stroke="#000" strokeWidth="1" />
                  {/* Center book with spine */}
                  <rect x="108" y="10" width="24" height="120" rx="2" stroke="#000" strokeWidth="1" />
                  <line x1="120" y1="14" x2="120" y2="126" stroke="#000" strokeWidth="0.5" strokeDasharray="2 3" />
                  <rect x="136" y="30" width="20" height="100" rx="2" stroke="#000" strokeWidth="1" />
                </svg>
              </div>
              <p className="btb-text">
                Reading books that shift my perspective is something I greatly enjoy. My current read is{" "}
                <em>The Great Mental Models</em> by Shane Parrish.
              </p>
            </div>

            {/* Slide 2 — After Hours */}
            <div className={`btb-slide ${activeSlide === 1 ? "active" : ""}`}>
              <div className="btb-tag">After Hours</div>
              <div className="btb-visual">
                <svg width="130" height="130" viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="65" cy="65" r="58" stroke="#000" strokeWidth="1" />
                  {/* Crosshair lines */}
                  <line x1="65" y1="12" x2="65" y2="118" stroke="#000" strokeWidth="0.5" />
                  <line x1="12" y1="65" x2="118" y2="65" stroke="#000" strokeWidth="0.5" />
                  {/* Bitcoin symbol */}
                  <text x="65" y="78" textAnchor="middle" fontSize="42" fill="#000" fontWeight="500">&#x20BF;</text>
                </svg>
              </div>
              <p className="btb-text">
                Bitcoin has been a genuine curiosity of mine and <em>The Bitcoin Standard</em> by Saifedean Ammous was an eye-opening read.
              </p>
            </div>

            {/* Slide 3 — Off the Grid */}
            <div className={`btb-slide ${activeSlide === 2 ? "active" : ""}`}>
              <div className="btb-tag">Off the Grid</div>
              <div className="btb-visual">
                <svg width="220" height="130" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Dashed arc flight path */}
                  <path d="M 30,100 Q 110,10 190,100" stroke="#000" strokeWidth="1" strokeDasharray="5 4" fill="none" />
                  {/* Departure dot */}
                  <circle cx="30" cy="100" r="5" fill="#000" />
                  {/* Arrival dot */}
                  <circle cx="190" cy="100" r="5" fill="#000" />
                  {/* Midpoint dots */}
                  <circle cx="80" cy="45" r="3" fill="#000" />
                  <circle cx="140" cy="45" r="3" fill="#000" />
                  {/* Plane silhouette */}
                  <g transform="translate(100, 14) rotate(45, 11.5, 12) scale(1.3)">
                    <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="rgba(0,0,0,0.12)" />
                  </g>
                </svg>
              </div>
              <p className="btb-text">
                There's nothing like landing somewhere new — the food, the architecture, the energy. Europe and Mexico have been highlights so far.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="btb-nav">
            <div className="btb-dots">
              {[0, 1, 2].map((i) => (
                <button key={i} className={`btb-dot ${activeSlide === i ? "active" : ""}`} onClick={() => setActiveSlide(i)} aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT — centered, clean */}
      <section
        id="contact"
        className="contact-section"
        data-section
      >
        <div className="contact-inner">
          <h2 className={`section-heading fade-in ${v("contact") ? "show" : ""}`}>
            Contact
          </h2>
          <p className={`contact-text fade-in s1 ${v("contact") ? "show" : ""}`}>
            Interested in working together or want to connect — reach out.
          </p>
          <div className={`contact-links fade-in s2 ${v("contact") ? "show" : ""}`}>
            {[
              { label: "Email", value: "gursewakgssaini@gmail.com", href: "mailto:gursewakgssaini@gmail.com" },
              // { label: "LinkedIn", value: "linkedin.com/in/gursewak-singh-", href: "https://www.linkedin.com/in/gursewak-singh-/" },
              { label: "GitHub", value: "github.com/gursewas", href: "https://github.com/gursewas" },
              { label: "Phone", value: "(916) 837-6535", href: "tel:+19168376535" },
            ].map((c, i) => (
              <a key={i} href={c.href} className={`contact-link${c.label === "Phone" ? " contact-link-phone" : ""}`} target="_blank" rel="noopener noreferrer" onClick={c.label === "Phone" ? (e) => { if (!window.matchMedia("(max-width: 768px)").matches) e.preventDefault(); } : undefined}>
                <div>
                  <div className="contact-link-label">{c.label}</div>
                  <div className="contact-link-value">{c.value}</div>
                </div>
                <span className="contact-link-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-text">© 2026 Gursewak Singh</div>
      </footer>
      </div>
      </>
      ) : (
      <div className="page-content no-intro">
        {/* PROJECTS PAGE — gallery and detail view live in src/pages/projects */}
        <Suspense fallback={<div style={{ minHeight: "100vh", background: "#000" }} />}>
          <ProjectsGallery />
        </Suspense>

        <footer className="footer">
          <div className="footer-text">© 2026 Gursewak Singh</div>
        </footer>
      </div>
      )}
    </>
  );
}

export default App;
