import { Plate } from "./drawings";

/* A project photo when one is provided; otherwise the illustrative linework plate. */
export default function ProjectMedia({ project: p }) {
  if (p.image) return <img className="pg-photo" src={p.image.src} alt={p.image.alt} loading="lazy" />;
  return <Plate {...p.hero} label={p.title} mode="card" />;
}
