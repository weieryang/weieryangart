import { studioProjects } from "./studioProjects.js";
import "./studioProjectLinks.css";

export function StudioProjectLinks({ category }) {
  const entries = studioProjects.filter(item => category ? item.category === category : item.kind === "case");
  return <section className="studio-work-links section-shell" aria-label="Sculpture projects and guides" lang="en">
    <h2>{category ? "Projects and commissioning guides" : "Selected sculpture projects"}</h2>
    <ul>{entries.map(item => <li key={item.path}>
      <a href={item.path}>
        <span>{item.kind === "case" ? "Studio project" : "Commissioning guide"}</span>
        <strong>{item.title}</strong>
        <span aria-hidden="true">↗</span>
      </a>
    </li>)}</ul>
  </section>;
}
