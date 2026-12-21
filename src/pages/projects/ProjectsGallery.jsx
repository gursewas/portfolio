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

/* Card photos are never of the project itself, so each one says what it shows. */
const photoLabel = (img) => (img.kind === "location" ? `Location photo · ${img.place}` : "Representative photo");

function CardPhoto({ img }) {
  const src = (w) => `/projects/${img.file}-${w}.webp`;
  return (
    <>
      <img
        className="pg-photo"
        src={src(1200)}
        srcSet={`${src(640)} 640w, ${src(1200)} 1200w`}
        sizes="(max-width: 700px) 100vw, 600px"
        width="1200"
        height="750"
        alt={img.alt}
        loading="lazy"
        decoding="async"
      />
      <span className="pg-photo-label">{photoLabel(img)}</span>
    </>
  );
}

function Card({ p, onOpen }) {
  return (
    <a href={`/projects/${p.slug}`} className="pg-card" onClick={openHandler(onOpen, p)}>
      <div className="pg-card-media">
        {p.cardImage ? <CardPhoto img={p.cardImage} /> : <ProjectMedia project={p} />}
      </div>
      <div className="pg-card-body">
        <h2 className="pg-card-title">{p.title}</h2>
        <p className="pg-card-disc">{p.discipline}</p>
        <p className="pg-card-desc">{p.summary}</p>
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
            Selected public works projects in Roseville, California, spanning transportation, stormwater, water
            resources and site civil design, from design and consultant coordination through construction management.
          </p>
        </header>

        <div className="pg-grid">
          {PROJECTS.map((p) => (
            <Card key={p.slug} p={p} onOpen={open} />
          ))}
        </div>

        <section className="pg-credits" aria-labelledby="pg-credits-title">
          <h2 id="pg-credits-title">Photo credits</h2>
          <p>
            Card photos show the project location or comparable infrastructure, not the completed projects. Images are
            cropped and resized from Wikimedia Commons.
          </p>
          <ul>
            {PROJECTS.filter((p) => p.cardImage).map(({ slug, title, cardImage: { credit: c } }) => (
              <li key={slug}>
                {title}:{" "}
                <a href={c.source} target="_blank" rel="noopener noreferrer">
                  “{c.title}”
                </a>{" "}
                by {c.author},{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {c.license}
                  </a>
                ) : (
                  c.license.toLowerCase()
                )}
              </li>
            ))}
          </ul>
        </section>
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
