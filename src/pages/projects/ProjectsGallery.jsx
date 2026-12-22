import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PROJECTS } from "./projectsData";
import ProjectMedia from "./ProjectMedia";
import ProjectDetail from "./ProjectDetail";
import { css } from "./styles";

/* Opens a project unless the user asked for a new tab/window. */
const openHandler = (onOpen, p) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onOpen(p, e.currentTarget);
};

function CardPhoto({ img }) {
  const src = (w) => `/projects/${img.file}-${w}.webp`;
  return (
    <img
      className="pg-photo"
      src={src(1200)}
      srcSet={`${src(640)} 640w, ${src(1200)} 1200w`}
      sizes="(max-width: 700px) 100vw, 600px"
      width="1200"
      height="900"
      alt={img.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

function Card({ p, onOpen }) {
  return (
    <a href={`/projects/${p.slug}`} className="pg-card" onClick={openHandler(onOpen, p)}>
      <div className="pg-card-media">
        {p.cardImage ? <CardPhoto img={p.cardImage} /> : <ProjectMedia project={p} />}
        <span className="pg-card-go" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16">
            <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="pg-card-body">
        <h2 className="pg-card-title">
          <span className="pg-card-title-text">{p.title}</span>
        </h2>
        <span className="pg-card-arrow" aria-hidden="true">→</span>
      </div>
    </a>
  );
}

export default function ProjectsGallery() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const trigger = useRef(null);
  const active = slug ? PROJECTS.find((p) => p.slug === slug) : null;

  // Unknown project link → back to the gallery.
  useEffect(() => {
    if (slug && !active) navigate("/projects", { replace: true });
  }, [slug, active, navigate]);

  useEffect(() => {
    if (active) return undefined;
    const prev = document.title;
    document.title = "Portfolio — Gursewak Singh";
    return () => {
      document.title = prev;
    };
  }, [active]);

  const open = (p, el) => {
    trigger.current = el;
    navigate(`/projects/${p.slug}`);
  };
  const close = () => {
    navigate("/projects");
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="pg">
      <style>{css}</style>

      <div className="pg-inner">
        <header className="pg-head">
          <h1 className="pg-title">Portfolio</h1>
        </header>

        <div className="pg-grid">
          {PROJECTS.map((p) => (
            <Card key={p.slug} p={p} onOpen={open} />
          ))}
        </div>
      </div>

      {active && (
        <ProjectDetail
          project={active}
          list={PROJECTS}
          onClose={close}
          onNavigate={(p) => navigate(`/projects/${p.slug}`, { replace: true })}
        />
      )}
    </div>
  );
}
