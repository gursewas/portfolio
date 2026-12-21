import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PROJECTS } from "./projectsData";
import { Plate } from "./drawings";
import ProjectDetail from "./ProjectDetail";
import { css } from "./styles";

/* Opens a project unless the user asked for a new tab/window. */
const openHandler = (onOpen, p) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onOpen(p, e.currentTarget);
};

function Card({ p, onOpen }) {
  return (
    <a href={`/projects/${p.slug}`} className="pg-card" onClick={openHandler(onOpen, p)}>
      <div className="pg-card-media">
        <Plate {...p.hero} label={p.title} mode="card" />
      </div>
      <div className="pg-card-body">
        <h2 className="pg-card-title">{p.title}</h2>
        <p className="pg-card-disc">{p.discipline}</p>
        <p className="pg-card-desc">{p.tagline}</p>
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
          <p className="pg-lead">
            Concept studies in land development, stormwater, water resources and resilient public space. These are
            sample projects created to illustrate approach, not completed professional work.
          </p>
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
