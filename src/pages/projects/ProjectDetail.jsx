import { useEffect, useRef, useState } from "react";
import { Plate } from "./drawings";
import ArrowIcon from "./ArrowIcon";

const SECTIONS = [
  ["overview", "Overview"],
  ["challenges", "Challenges"],
  ["approach", "Approach"],
  ["drawings", "Drawings"],
  ["deliverables", "Deliverables"],
  ["sustainability", "Sustainability"],
  ["outcomes", "Outcomes"],
];

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SectionHead = ({ children }) => <h3 className="pd-sec-head">{children}</h3>;

function Drawings({ figures, slug }) {
  const [tab, setTab] = useState(0);
  const tabs = useRef([]);
  const fig = figures[tab];
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const next = (tab + d + figures.length) % figures.length;
    setTab(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="pd-drawings">
      <div className="pd-tabs" role="tablist" aria-label="Project drawings" onKeyDown={onKey}>
        {figures.map((f, i) => (
          <button
            key={f.code + i}
            ref={(el) => (tabs.current[i] = el)}
            role="tab"
            id={`pd-tab-${slug}-${i}`}
            aria-selected={tab === i}
            aria-controls={`pd-panel-${slug}`}
            tabIndex={tab === i ? 0 : -1}
            className={`pd-tab ${tab === i ? "is-active" : ""}`}
            onClick={() => setTab(i)}
          >
            {f.title}
          </button>
        ))}
      </div>
      <figure className="pd-figure" role="tabpanel" id={`pd-panel-${slug}`} aria-labelledby={`pd-tab-${slug}-${tab}`}>
        <div className="pd-figure-plate" key={tab}>
          <Plate kind={fig.kind} seed={fig.seed} variant={fig.variant} code={fig.code} label={fig.title} mode="full" />
        </div>
        <figcaption>{fig.caption}</figcaption>
      </figure>
    </div>
  );
}

export default function ProjectDetail({ project: p, list, onClose, onNavigate }) {
  const overlay = useRef(null);
  const closeBtn = useRef(null);
  const [closing, setClosing] = useState(false);
  const [current, setCurrent] = useState("overview");
  const idx = list.indexOf(p);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];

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

  // Highlight the section in view.
  useEffect(() => {
    const root = overlay.current;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.dataset.sec)),
      { root, rootMargin: "-35% 0px -60% 0px" }
    );
    root.querySelectorAll("[data-sec]").forEach((el) => io.observe(el));
    return () => io.disconnect();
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
    } else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("[role=tablist]")) {
      onNavigate(e.key === "ArrowRight" ? next : prev);
    } else if (e.key === "Tab") {
      if (!overlay.current.contains(document.activeElement)) {
        e.preventDefault();
        closeBtn.current?.focus();
        return;
      }
      const els = [...overlay.current.querySelectorAll("a[href], button:not([disabled]), [tabindex='0']")].filter(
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

  const jump = (id) => {
    const el = overlay.current.querySelector(`[data-sec="${id}"]`);
    const bar = overlay.current.querySelector(".pd-bar").offsetHeight;
    overlay.current.scrollTo({ top: el.offsetTop - bar - 24, behavior: reduceMotion() ? "auto" : "smooth" });
  };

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
        <button type="button" ref={closeBtn} className="pd-back" onClick={close}>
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
        <header className="pd-hero">
          <div className="pd-hero-plate">
            <Plate {...p.hero} code={p.figures[0]?.code} label={p.title} mode="card" />
          </div>
          <div className="pd-hero-text">
            <h2 id="pd-title" className="pd-title">{p.title}</h2>
            <p className="pd-tagline">{p.tagline}</p>
          </div>
        </header>

        <dl className="pd-facts">
          {[
            ["Discipline", p.discipline],
            ["Location", p.location],
            ["Scale", p.area],
            ["Year", p.year],
            ["Status", "Sample concept study"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="pd-body">
          <nav className="pd-toc" aria-label="Project sections">
            {SECTIONS.map(([id, label]) => (
              <button key={id} type="button" className={`pd-toc-link ${current === id ? "is-active" : ""}`} onClick={() => jump(id)} aria-current={current === id ? "true" : undefined}>
                {label}
              </button>
            ))}
          </nav>

          <div className="pd-main">
            <section data-sec="overview" className="pd-sec">
              <SectionHead>Overview</SectionHead>
              <p className="pd-lead">{p.overview[0]}</p>
              {p.overview.slice(1).map((t) => (
                <p key={t} className="pd-text">{t}</p>
              ))}
            </section>

            <section data-sec="challenges" className="pd-sec">
              <SectionHead>Engineering challenges</SectionHead>
              <ol className="pd-challenges">
                {p.challenges.map((c) => (
                  <li key={c.title}>
                    <h4>{c.title}</h4>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section data-sec="approach" className="pd-sec">
              <SectionHead>Design approach</SectionHead>
              <ol className="pd-steps">
                {p.approach.map((s) => (
                  <li key={s.title}>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section data-sec="drawings" className="pd-sec pd-sec-wide">
              <SectionHead>Technical drawings</SectionHead>
              <Drawings figures={p.figures} slug={p.slug} />
            </section>

            <section data-sec="deliverables" className="pd-sec">
              <SectionHead>Engineering deliverables</SectionHead>
              <ul className="pd-deliv">
                {p.deliverables.map(([code, name]) => (
                  <li key={code + name}>
                    <span className="pd-mono">{code}</span>
                    {name}
                  </li>
                ))}
              </ul>
              <dl className="pd-meta">
                <div>
                  <dt>Services</dt>
                  <dd>{p.services.join(", ")}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{p.tools.join(", ")}</dd>
                </div>
              </dl>
            </section>

            <section data-sec="sustainability" className="pd-sec">
              <SectionHead>Sustainability</SectionHead>
              <div className="pd-metrics">
                {p.sustainability.metrics.map((m) => (
                  <div key={m.label} className="pd-metric">
                    <span className="pd-metric-v">{m.value}</span>
                    <span className="pd-metric-l">{m.label}</span>
                  </div>
                ))}
              </div>
              <p className="pd-text">{p.sustainability.text}</p>
            </section>

            <section data-sec="outcomes" className="pd-sec">
              <SectionHead>Project outcomes</SectionHead>
              <ol className="pd-outcomes">
                {p.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ol>
              <p className="pd-disclaimer">
                Sample concept project, created to demonstrate presentation and approach. It does not represent completed
                professional work; locations, quantities and results are illustrative.
              </p>
            </section>
          </div>
        </div>

        <button type="button" className="pd-next" onClick={() => onNavigate(next)}>
          <span className="pd-next-text">
            <span className="pd-mono">Next project</span>
            <span className="pd-next-title">
              {next.title} <ArrowIcon size={28} />
            </span>
            <span className="pd-next-disc">{next.discipline}</span>
          </span>
          <span className="pd-next-plate" aria-hidden="true">
            <Plate {...next.hero} code={next.figures[0]?.code} label={next.title} mode="card" />
          </span>
        </button>
      </article>
    </div>
  );
}
