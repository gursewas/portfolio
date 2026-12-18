import { useEffect, useRef } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { CATEGORIES, PROJECTS } from "./projectsData";
import { Plate } from "./drawings";
import ProjectDetail from "./ProjectDetail";
import { css } from "./styles";

/* Opens a project unless the user asked for a new tab/window. */
const openHandler = (onOpen, p) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onOpen(p, e.currentTarget);
};

function Card({ p, i, onOpen }) {
  return (
    <a href={`/projects/${p.slug}`} className="pg-card" style={{ "--i": i }} onClick={openHandler(onOpen, p)}>
      <div className="pg-card-media">
        <Plate {...p.hero} label={p.title} mode="card" />
      </div>
      <div className="pg-card-body">
        <h2 className="pg-card-title">{p.title}</h2>
        <p className="pg-card-disc">{p.discipline}</p>
      </div>
    </a>
  );
}

export default function ProjectsGallery() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const trigger = useRef(null);
  const filter = CATEGORIES.some((c) => c.id === params.get("category")) ? params.get("category") : "all";
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const active = slug ? PROJECTS.find((p) => p.slug === slug) : null;
  const query = params.toString() ? `?${params.toString()}` : "";

  // Unknown project link → back to the gallery.
  useEffect(() => {
    if (slug && !active) navigate("/projects", { replace: true });
  }, [slug, active, navigate]);

  useEffect(() => {
    if (active) return undefined;
    const prev = document.title;
    document.title = "Projects — Gursewak Singh";
    return () => {
      document.title = prev;
    };
  }, [active]);

  const open = (p, el) => {
    trigger.current = el;
    navigate(`/projects/${p.slug}${query}`);
  };
  const close = () => {
    navigate(`/projects${query}`);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  };
  const setFilter = (id) => {
    setParams(id === "all" ? {} : { category: id }, { replace: true, preventScrollReset: true });
  };

  return (
    <div className="pg">
      <style>{css}</style>

      <div className="pg-inner">
        <header className="pg-head">
          <h1 className="pg-title">Projects</h1>
          <p className="pg-lead">
            Concept studies in land, water and the public realm, exploring how infrastructure, ecology and design can
            work as one system.
          </p>
          <p className="pg-note">Sample projects for illustration, not completed professional work.</p>
        </header>

        <nav className="pg-filters" aria-label="Filter projects by discipline">
          {[{ id: "all", label: "All" }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pg-filter ${filter === c.id ? "is-active" : ""}`}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </nav>

        <p className="pg-sr" aria-live="polite">{`${list.length} projects shown`}</p>
        <div className="pg-grid" key={filter}>
          {list.map((p, i) => (
            <Card key={p.slug} p={p} i={i} onOpen={open} />
          ))}
        </div>
      </div>

      {active && (
        <ProjectDetail
          project={active}
          list={list.includes(active) ? list : PROJECTS}
          onClose={close}
          onNavigate={(p) => navigate(`/projects/${p.slug}${query}`, { replace: true })}
        />
      )}
    </div>
  );
}
