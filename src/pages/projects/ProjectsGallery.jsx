import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { CATEGORIES, PROJECTS, pad2 } from "./projectsData";
import { Plate } from "./drawings";
import ProjectDetail from "./ProjectDetail";
import ArrowIcon from "./ArrowIcon";
import { css } from "./styles";

const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
const number = (p) => pad2(PROJECTS.indexOf(p) + 1);

/* Opens a project unless the user asked for a new tab/window. */
const openHandler = (onOpen, p) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onOpen(p, e.currentTarget);
};

function Card({ p, i, feature, onOpen }) {
  return (
    <a
      href={`/projects/${p.slug}`}
      className={`pg-card ${feature ? "is-feature" : ""}`}
      style={{ "--i": i }}
      onClick={openHandler(onOpen, p)}
    >
      <div className="pg-card-media">
        <Plate {...p.hero} code={p.figures[0]?.code} label={p.title} mode="card" />
        <span className="pg-chip">Concept study</span>
        <span className="pg-card-cta">
          View project <ArrowIcon />
        </span>
      </div>
      <div className="pg-card-body">
        <div className="pg-card-meta">
          <span>{number(p)}</span>
          <span className="pg-rule" />
          <span>{p.discipline}</span>
        </div>
        <h3 className="pg-card-title">{p.title}</h3>
        <p className="pg-card-tag">{p.tagline}</p>
        <div className="pg-card-foot">
          <span>{p.location}</span>
          <span>{p.area}</span>
        </div>
      </div>
    </a>
  );
}

function IndexList({ list, onOpen }) {
  const [hover, setHover] = useState(null);
  const preview = useRef(null);
  const move = (e) => {
    if (preview.current) preview.current.style.transform = `translate(${e.clientX + 28}px, ${e.clientY - 110}px)`;
  };
  return (
    <div className="pg-index" onMouseMove={move} onMouseLeave={() => setHover(null)}>
      <div className="pg-index-head" aria-hidden="true">
        <span>No.</span>
        <span>Project</span>
        <span>Discipline</span>
        <span>Location</span>
        <span>Year</span>
      </div>
      {list.map((p, i) => (
        <a
          key={p.slug}
          href={`/projects/${p.slug}`}
          className={`pg-row ${hover && hover !== p.slug ? "is-dim" : ""}`}
          style={{ "--i": i }}
          onMouseEnter={() => setHover(p.slug)}
          onFocus={() => setHover(null)}
          onClick={openHandler(onOpen, p)}
        >
          <span className="pg-row-num">{number(p)}</span>
          <span className="pg-row-title">{p.title}</span>
          <span className="pg-row-cat">{p.discipline}</span>
          <span className="pg-row-loc">{p.location}</span>
          <span className="pg-row-year">{p.year}</span>
          <span className="pg-row-go">
            <ArrowIcon />
          </span>
        </a>
      ))}
      <div ref={preview} className={`pg-preview ${hover ? "is-on" : ""}`} aria-hidden="true">
        {list.map((p) => (
          <div key={p.slug} className={`pg-preview-item ${hover === p.slug ? "is-on" : ""}`}>
            <Plate {...p.hero} code={p.figures[0]?.code} label={p.title} mode="card" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsGallery() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState("grid");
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

  // The site header's height varies by breakpoint; the filter bar sticks just below it.
  const root = useRef(null);
  useEffect(() => {
    const header = document.querySelector(".header");
    if (!header || !root.current) return undefined;
    const set = () => root.current?.style.setProperty("--hdr", `${header.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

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

  const count = (id) => (id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length);
  const filters = [{ id: "all", label: "All" }, ...CATEGORIES];
  const figureCount = PROJECTS.reduce((n, p) => n + p.figures.length, 0);

  return (
    <div className="pg" ref={root}>
      <style>{css}</style>

      <section className="pg-hero" aria-labelledby="pg-title">
        <div className="pg-hero-grid" aria-hidden="true" />
        <div className="pg-hero-inner">
          <p className="pg-eyebrow">Selected work · Concept studies</p>
          <h1 id="pg-title" className="pg-title">Projects</h1>
          <p className="pg-lead">
            Studies in land, water and the public realm, exploring how infrastructure, ecology and design can work as one system.
          </p>
          <dl className="pg-stats">
            <div>
              <dt>Projects</dt>
              <dd>{pad2(PROJECTS.length)}</dd>
            </div>
            <div>
              <dt>Disciplines</dt>
              <dd>{pad2(CATEGORIES.length)}</dd>
            </div>
            <div>
              <dt>Drawings</dt>
              <dd>{pad2(figureCount)}</dd>
            </div>
          </dl>
          <p className="pg-note">
            <span className="pg-note-mark" aria-hidden="true">i</span>
            Sample projects. These concept studies illustrate design approach and presentation. They are not completed
            professional work, and all drawings and figures are schematic.
          </p>
        </div>
      </section>

      <div className="pg-bar">
        <div className="pg-bar-inner">
          <div className="pg-filters" role="group" aria-label="Filter projects by discipline">
            {filters.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`pg-filter ${filter === c.id ? "is-active" : ""}`}
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
                <sup>{count(c.id)}</sup>
              </button>
            ))}
          </div>
          <div className="pg-views" role="group" aria-label="Layout">
            <button type="button" className={`pg-view ${view === "grid" ? "is-active" : ""}`} aria-pressed={view === "grid"} onClick={() => setView("grid")}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <rect x="0.5" y="0.5" width="5" height="5" />
                <rect x="8.5" y="0.5" width="5" height="5" />
                <rect x="0.5" y="8.5" width="5" height="5" />
                <rect x="8.5" y="8.5" width="5" height="5" />
              </svg>
              <span>Grid</span>
            </button>
            <button type="button" className={`pg-view ${view === "index" ? "is-active" : ""}`} aria-pressed={view === "index"} onClick={() => setView("index")}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M0 2.5h14M0 7h14M0 11.5h14" />
              </svg>
              <span>Index</span>
            </button>
          </div>
        </div>
      </div>

      <section className="pg-body" aria-label={`${filter === "all" ? "All" : catLabel(filter)} projects`}>
        <p className="pg-sr" aria-live="polite">{`${list.length} projects shown`}</p>
        {view === "grid" ? (
          <div className="pg-grid" key={filter}>
            {list.map((p, i) => (
              <Card key={p.slug} p={p} i={i} feature={i === 0 && list.length > 2} onOpen={open} />
            ))}
          </div>
        ) : (
          <IndexList key={filter} list={list} onOpen={open} />
        )}
      </section>

      {active && (
        <ProjectDetail
          key="detail"
          project={active}
          list={list.includes(active) ? list : PROJECTS}
          onClose={close}
          onNavigate={(p) => navigate(`/projects/${p.slug}${query}`, { replace: true })}
        />
      )}
    </div>
  );
}
