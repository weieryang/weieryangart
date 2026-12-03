import { studioProjects } from "../src/studioProjects.js";

export function studioProjectLinksHtml(escape, category) {
  const entries = studioProjects.filter(item => category ? item.category === category : item.kind === "case");
  const links = entries.map(item => `<li><a href="${item.path}">${escape(item.title)}</a></li>`).join("\n");
  return `<section><h2>${category ? "Projects and commissioning guides" : "Selected sculpture projects"}</h2><ul>${links}</ul></section>`;
}
