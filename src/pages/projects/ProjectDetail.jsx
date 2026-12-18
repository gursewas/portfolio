import { useEffect, useRef, useState } from "react";
import { Plate } from "./drawings";
import ArrowIcon from "./ArrowIcon";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A drawing set into the narrative, with a one-line caption. */
function Figure({ fig }) {
  return (
    <figure className="pd-fig">
      <div className="pd-fig-plate">
        <Plate kind={fig.kind} seed={fig.seed} variant={fig.variant} code={fig.code} label={fig.title} mode="full" />
      </div>
      <figcaption>
        <span>{fig.title}</span> {fig.caption}
      </figcaption>
    </figure>
  );
}

/* Small label on the left, prose on the right: one alignment for every block. */
const Block = ({ label, children }) => (
  <section className="pd-block">
    <h3 className="pd-label">{label}</h3>
    <div className="pd-prose">{children}</div>
  </section>
);

export default function ProjectDetail({ project: p, list, onClose, onNavigate }) {
  const overlay = useRef(null);
  const backBtn = useRef(null);
  const [closing, setClosing] = useState(false);
  const idx = list.indexOf(p);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const [lead, gallery] = [p.figures[0], p.figures.slice(1)];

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

  const close = () => {
    if (reduceMotion()) return onClose();
    setClosing(true);
    setTimeout(onClose, 240);
  };

  // Listen on the document: switching projects re-renders the content, which can drop focus to <body>.
  const keyHandler = useRef(null);
  const onKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      onNavigate(e.key === "ArrowRight" ? next : prev);
    } else if (e.key === "Tab") {
      if (!overlay.current.contains(document.activeElement)) {
        e.preventDefault();
        backBtn.current?.focus();
        return;
      }
      const els = [...overlay.current.querySelectorAll("a[href], button:not([disabled])")].filter(
        (el) => el.offsetParent !== null
      );
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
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
      <div className="pd-bar">
        <button type="button" ref={backBtn} className="pd-back" onClick={close}>
          <ArrowIcon dir="left" />
          <span>All projects</span>
        </button>
        <div className="pd-bar-actions">
          <button type="button" className="pd-icon" onClick={() => onNavigate(prev)} aria-label={`Previous project: ${prev.title}`}>
            <ArrowIcon dir="left" />
          </button>
          <button type="button" className="pd-icon" onClick={() => onNavigate(next)} aria-label={`Next project: ${next.title}`}>
            <ArrowIcon />
          </button>
        </div>
      </div>

      <article className="pd-content" key={p.slug}>
        {/* Introduction */}
        <header className="pd-intro">
          <h2 id="pd-title" className="pd-title">{p.title}</h2>
          <p className="pd-tagline">{p.tagline}</p>
          <p className="pd-meta">{[p.location, p.discipline, p.area, p.year].join("  ·  ")}</p>
        </header>
        <div className="pd-hero">
          <Plate {...p.hero} label={p.title} mode="card" />
        </div>

        <div className="pd-wrap">
          {/* Overview */}
          <Block label="Overview">
            <p className="pd-lead">{p.overview[0]}</p>
            {p.overview.slice(1).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Block>

          {lead && <Figure fig={lead} />}

          {/* Engineering approach */}
          <Block label="Challenge">
            <ul className="pd-list">
              {p.challenges.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}.</strong> {c.text}
                </li>
              ))}
            </ul>
          </Block>

          <Block label="Approach">
            <ul className="pd-list">
              {p.approach.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}.</strong> {s.text}
                </li>
              ))}
            </ul>
            <p>{p.sustainability.text}</p>
          </Block>

          <Block label="Scope">
            <dl className="pd-scope">
              <div>
                <dt>Role</dt>
                <dd>{p.services.join(", ")}</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>{p.tools.join(", ")}</dd>
              </div>
              <div>
                <dt>Deliverables</dt>
                <dd>{p.deliverables.map(([, name]) => name).join(", ")}</dd>
              </div>
            </dl>
          </Block>

          <Block label="Outcome">
            <ul className="pd-list pd-list-plain">
              {p.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </Block>

          {/* Gallery */}
          {gallery.map((fig) => (
            <Figure key={fig.code + fig.title} fig={fig} />
          ))}

          <p className="pd-disclaimer">
            Sample concept study, created to illustrate approach and presentation. It is not completed professional work;
            locations, quantities and results are illustrative.
          </p>

          <button type="button" className="pd-next" onClick={() => onNavigate(next)}>
            <span className="pd-next-label">Next project</span>
            <span className="pd-next-title">
              {next.title} <ArrowIcon size={22} />
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}
