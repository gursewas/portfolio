import { useEffect, useRef, useState } from "react";
import ArrowIcon from "./ArrowIcon";
import { detailCss } from "./detailStyles";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A section of the main column: a quiet heading above editorial text. */
const Section = ({ label, children, id }) => (
  <section className="pd-section" aria-labelledby={id}>
    <h3 className="pd-h" id={id}>
      {label}
    </h3>
    {children}
  </section>
);

/* Facts for the information row. Each project shows only what its source states. */
function projectFacts(p) {
  const list = (v) => (v?.length ? v.join(", ") : null);
  return [
    ["Agency", p.agency],
    ["Firm", p.firm],
    [p.roles.length > 1 ? "Roles" : "Role", list(p.roles)],
    ["Duration", p.duration],
    ["Status", p.status],
    ["Phase", p.phase],
    ["Value", p.value],
    [p.consultants?.length > 1 ? "Consultants" : "Consultant", list(p.consultants)],
    ["Software", list(p.software)],
  ].filter(([, v]) => v);
}

/* An authentic drawing, map or photo, with its image credit. Click to enlarge. */
function Figure({ fig, onOpen }) {
  return (
    <figure className="pd-fig">
      <button type="button" className="pd-fig-btn" onClick={(e) => onOpen(fig, e.currentTarget)} aria-label={`Enlarge: ${fig.alt}`}>
        <img src={fig.src} width={fig.width} height={fig.height} alt={fig.alt} loading="lazy" decoding="async" />
      </button>
      <figcaption>
        {fig.caption}
        <span className="pd-credit"> Image: {fig.credit}</span>
      </figcaption>
    </figure>
  );
}

const Figures = ({ items, onOpen }) =>
  items?.length ? (
    <div className={`pd-figs ${items.length > 1 ? "is-multi" : ""}`}>
      {items.map((f) => (
        <Figure key={f.src} fig={f} onOpen={onOpen} />
      ))}
    </div>
  ) : null;

export default function ProjectDetail({ project: p, list, onClose, onNavigate }) {
  const overlay = useRef(null);
  const backBtn = useRef(null);
  const lightboxRef = useRef(null);
  const figTrigger = useRef(null);
  const [closing, setClosing] = useState(false);
  const [zoom, setZoom] = useState(null);
  const idx = list.indexOf(p);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const facts = projectFacts(p);

  // Lock page scroll and move focus into the dialog.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlay.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // New project: back to the top, update the tab title.
  useEffect(() => {
    overlay.current?.scrollTo({ top: 0 });
    const prevTitle = document.title;
    document.title = `${p.title} — Gursewak Singh`;
    return () => {
      document.title = prevTitle;
    };
  }, [p]);

  // Focus the enlarged image's close button when it opens.
  useEffect(() => {
    if (zoom) lightboxRef.current?.querySelector("button")?.focus();
  }, [zoom]);

  const close = () => {
    if (reduceMotion()) return onClose();
    setClosing(true);
    setTimeout(onClose, 240);
  };
  const openZoom = (fig, trigger) => {
    figTrigger.current = trigger;
    setZoom(fig);
  };
  const closeZoom = () => {
    setZoom(null);
    figTrigger.current?.focus();
  };
  const go = (target) => {
    setZoom(null);
    onNavigate(target);
  };

  // Listen on the document: switching projects re-renders the content, which can drop focus to <body>.
  const keyHandler = useRef(null);
  const onKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (zoom) closeZoom();
      else close();
    } else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !zoom) {
      go(e.key === "ArrowRight" ? next : prev);
    } else if (e.key === "Tab") {
      const scope = zoom ? lightboxRef.current : overlay.current;
      if (!scope) return;
      const els = [...scope.querySelectorAll("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
      const first = els[0];
      const last = els[els.length - 1];
      if (!scope.contains(document.activeElement)) {
        e.preventDefault();
        first?.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  useEffect(() => {
    keyHandler.current = onKey;
  });
  useEffect(() => {
    const h = (e) => keyHandler.current(e);
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  return (
    <div
      ref={overlay}
      className={`pd ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pd-title"
      tabIndex={-1}
    >
      <style>{detailCss}</style>
      <div className="pd-bar">
        <button type="button" ref={backBtn} className="pd-textbtn" onClick={close}>
          <ArrowIcon dir="left" size={14} />
          <span>Portfolio</span>
        </button>
        <div className="pd-bar-nav">
          <button type="button" className="pd-textbtn" onClick={() => go(prev)} aria-label={`Previous project: ${prev.title}`}>
            Previous
          </button>
          <button type="button" className="pd-textbtn" onClick={() => go(next)} aria-label={`Next project: ${next.title}`}>
            Next
          </button>
        </div>
      </div>

      <article className="pd-content" key={p.slug} aria-hidden={zoom ? true : undefined}>
        {/* Header */}
        <header className="pd-head">
          <p className="pd-kicker">
            {p.discipline}
            <span aria-hidden="true"> · </span>
            {p.location}
          </p>
          <h2 id="pd-title" className="pd-title">
            {p.title}
          </h2>
        </header>
        {p.photo && (
          <div className="pd-hero">
            <img src={p.photo.src} width={p.photo.width} height={p.photo.height} alt={p.photo.alt} />
          </div>
        )}

        <div className="pd-layout">
          {/* Project information: labels and values beside the text */}
          <aside className="pd-aside" aria-label="Project information">
            <dl className="pd-facts">
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="pd-main">
            <section className="pd-overview" aria-label="Overview">
              <p className="pd-lead">{p.overview[0]}</p>
              {p.overview.slice(1).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>

            {/* Sub-projects, when the work spans several */}
            {p.components?.length > 0 && (
              <Section label="Capital projects" id="pd-components">
                <div className="pd-roles">
                  {p.components.map((c) => (
                    <div key={c.title} className="pd-role">
                      <h4>{c.title}</h4>
                      <p>{c.text}</p>
                      {c.figure && <Figures items={[c.figure]} onOpen={openZoom} />}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* The project as a whole */}
            <Section label="Engineering scope" id="pd-scope">
              <ul className={`pd-scope ${p.scope.length > 3 ? "is-cols" : ""}`}>
                {p.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Section>
            <Figures items={p.figures} onOpen={openZoom} />

            {/* My own part in it */}
            <Section label="Roles and responsibilities" id="pd-role">
              <div className="pd-roles">
                {p.contributions.map((c) => (
                  <div key={c.title} className="pd-role">
                    <h4>{c.title}</h4>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </Section>

            {p.notes?.map((n, i) => (
              <div key={n.label}>
                <Section label={n.label} id={`pd-note-${i}`}>
                  <p>{n.text}</p>
                </Section>
                {n.figure && <Figures items={[n.figure]} onOpen={openZoom} />}
              </div>
            ))}

            {p.expertise?.length > 0 && (
              <Section label="Technical expertise" id="pd-expertise">
                <div className="pd-tags-wrap">
                  <ul className="pd-tags">
                    {p.expertise.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </Section>
            )}

            {/* Authentic project photos only */}
            {p.gallery?.length > 0 && (
              <Section label="Gallery" id="pd-gallery">
                <Figures items={p.gallery} onOpen={openZoom} />
              </Section>
            )}
          </div>
        </div>

        {/* Previous / next */}
        <nav className="pd-nav" aria-label="Projects">
          <button type="button" className="pd-nav-link" onClick={() => go(prev)}>
            <span className="pd-nav-dir">Previous project</span>
            <span className="pd-nav-title">{prev.title}</span>
          </button>
          <button type="button" className="pd-nav-link is-next" onClick={() => go(next)}>
            <span className="pd-nav-dir">Next project</span>
            <span className="pd-nav-title">{next.title}</span>
          </button>
        </nav>
        <div className="pd-foot">
          <button type="button" className="pd-textbtn" onClick={close}>
            <ArrowIcon dir="left" size={14} />
            <span>All projects</span>
          </button>
        </div>
      </article>

      {zoom && (
        <div ref={lightboxRef} className="pd-zoom" role="dialog" aria-modal="true" aria-label={zoom.caption} onClick={closeZoom}>
          <button type="button" className="pd-zoom-close" onClick={closeZoom}>
            Close
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={zoom.src} width={zoom.width} height={zoom.height} alt={zoom.alt} />
            <figcaption>
              {zoom.caption} <span className="pd-credit">Image: {zoom.credit}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
