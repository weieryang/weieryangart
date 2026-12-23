// These static routes share the studio navigation and its per-tab language preference.
// Keep the English editorial sections in the document even when the interface changes.
const storageKey = "weieryang-session-language-v3";
const languages = ["ar", "zh", "fr", "es", "de"];
const labels = {
  "Projects": ["المشاريع", "项目", "Projets", "Proyectos", "Projekte"],
  "Applications": ["مجالات الاستخدام", "应用场景", "Applications", "Aplicaciones", "Einsatzbereiche"],
  "All applications": ["جميع مجالات الاستخدام", "全部应用场景", "Toutes les applications", "Todas las aplicaciones", "Alle Einsatzbereiche"],
  "Hotels & Commercial Spaces": ["الفنادق والمساحات التجارية", "酒店与商业空间", "Hôtels et espaces commerciaux", "Hoteles y espacios comerciales", "Hotels und Gewerberäume"],
  "Retail & Dining Spaces": ["المتاجر والمطاعم", "门店与餐饮空间", "Boutiques et restaurants", "Tiendas y restaurantes", "Einzelhandel und Gastronomie"],
  "Tourism & Themed Art Installations": ["الوجهات والمنشآت الفنية الموضوعية", "文旅与IP艺术装置", "Destinations et installations thématiques", "Destinos e instalaciones temáticas", "Erlebnisorte und Themeninstallationen"],
  "Landscape & Public Art": ["المناظر الطبيعية والفن العام", "城市景观与公共艺术", "Paysage et art public", "Paisajismo y arte público", "Landschaft und Kunst im öffentlichen Raum"],
  "Materials": ["الخامات", "材料", "Matériaux", "Materiales", "Materialien"],
  "Process": ["المنهج", "流程", "Méthode", "Proceso", "Prozess"],
  "Studio": ["الاستوديو", "工作室", "Studio", "Estudio", "Studio"],
  "Insights": ["الأدلة", "专业指南", "Guides", "Guías", "Ratgeber"],
  "Contact Us": ["تواصل معنا", "联系我们", "Contact", "Contacto", "Kontakt"],
  "Project Review": ["مراجعة المشروع", "项目评估", "Étude de projet", "Revisión de proyecto", "Projektprüfung"],
  "Review": ["مراجعة", "评估", "Étude", "Revisión", "Prüfung"],
  "Menu": ["القائمة", "菜单", "Menu", "Menú", "Menü"],
  "Art-led sculpture with engineering delivery.": ["نحت تقوده الرؤية الفنية وتدعمه الهندسة.", "以艺术判断为先，以工程交付为证。", "Sculpture artistique, livraison maîtrisée.", "Escultura artística con entrega técnica.", "Künstlerische Skulptur mit technischer Lieferung."],
  "Custom sculpture for hotels, developments, landscapes and permanent public sites.": ["منحوتات مخصصة للفنادق والمشاريع والمناظر والمواقع العامة.", "为酒店、地产、景观与永久公共场地提供定制雕塑。", "Sculpture sur mesure pour hôtels, développements, paysages et sites publics.", "Escultura a medida para hoteles, desarrollos, paisajes y sitios públicos.", "Sonderskulptur für Hotels, Entwicklungen, Landschaften und öffentliche Orte."],
  "Custom Sculpture": ["منحوتات مخصصة", "定制雕塑", "Sculpture sur mesure", "Escultura a medida", "Sonderskulptur"],
  "Material routes": ["مسارات الخامات", "材料路线", "Routes matière", "Rutas de material", "Materialrouten"],
  "Bronze Sculpture": ["منحوتات برونزية", "青铜雕塑", "Sculpture en bronze", "Escultura en bronce", "Bronzeskulptur"],
  "Stainless Steel Sculpture": ["منحوتات ستانلس", "不锈钢雕塑", "Sculpture en inox", "Escultura inoxidable", "Edelstahlskulptur"],
  "Stone Sculpture": ["منحوتات حجرية", "石雕", "Sculpture en pierre", "Escultura en piedra", "Steinskulptur"],
  "Studio proof": ["دليل الاستوديو", "工作室能力", "Preuves studio", "Prueba de estudio", "Studionachweis"],
  "Questions Before Commissioning": ["أسئلة قبل التكليف", "委托前常见问题", "Questions avant commande", "Preguntas antes del encargo", "Fragen vor der Beauftragung"],
  "Contact": ["التواصل", "联系", "Contact", "Contacto", "Kontakt"],
  "Private commission brief": ["موجز خاص", "私人项目简报", "Brief privé", "Brief privado", "Privates Briefing"],
  "© 2026 WEIERYANG Sculpture Studio": ["© 2026 استوديو WEIERYANG للنحت", "© 2026 WEIERYANG 雕塑工作室", "© 2026 Studio de sculpture WEIERYANG", "© 2026 Estudio de escultura WEIERYANG", "© 2026 WEIERYANG Skulpturenstudio"],
  "Close": ["إغلاق", "关闭", "Fermer", "Cerrar", "Schließen"],
  "← Back to the collection": ["→ العودة إلى المجموعة", "← 返回作品集", "← Retour à la collection", "← Volver a la colección", "← Zurück zur Kollektion"],
  "Home": ["الرئيسية", "首页", "Accueil", "Inicio", "Startseite"],
  "Quick project review": ["مراجعة سريعة للمشروع", "快速项目评估", "Étude rapide du projet", "Evaluación rápida del proyecto", "Kurze Projektprüfung"],
  "Production study": ["دراسة إنتاج", "制作研究", "Étude de fabrication", "Estudio de producción", "Fertigungsstudie"],
  "Garden scene view": ["مشهد الحديقة", "花园场景", "Vue du jardin", "Vista del jardín", "Gartenansicht"],
  "Plaza scene view": ["مشهد الساحة", "广场场景", "Vue de la place", "Vista de la plaza", "Platzansicht"]
};

const header = document.querySelector(".site-header");
const menu = header.querySelector(".mobile-menu");
const toggle = header.querySelector(".menu-button");
const close = menu.querySelector(".mobile-menu-top button");
const brief = header.querySelector(".mobile-header-brief");
const selectors = header.querySelectorAll(".language-select select");
const hero = document.querySelector("[data-hero]");
const copy = JSON.parse(document.getElementById("hero-translations").textContent);
const fields = hero.querySelectorAll("h1, .direct-answer, .hero-cta span");
const english = Array.from(fields, node => node.textContent);
const strings = new Map();
for (const region of [header, hero, document.querySelector(".site-footer")]) {
  const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (Object.hasOwn(labels, node.data)) strings.set(node, node.data);
  }
}

function language(code) {
  const index = languages.indexOf(code);
  if (index < 0) code = "en";
  const translate = key => index < 0 ? key : labels[key][index];
  document.documentElement.lang = code === "zh" ? "zh-CN" : code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  document.body.dataset.language = code;
  for (const select of selectors) select.value = code;
  for (const [node, key] of strings) node.data = translate(key);
  close.setAttribute("aria-label", translate("Close"));
  menu.setAttribute("aria-label", translate("Menu"));
  brief.title = translate("Project Review");
  brief.setAttribute("aria-label", brief.title);
  fields.forEach((node, i) => { node.textContent = (copy[index] || english)[i]; });
}

let preferred;
try { preferred = sessionStorage.getItem(storageKey); } catch {}
language(preferred);
for (const select of selectors) {
  select.addEventListener("change", () => {
    language(select.value);
    try { sessionStorage.setItem(storageKey, select.value); } catch {}
  });
}

const applications = header.querySelector(".application-navigation");
document.addEventListener("pointerdown", event => {
  if (!applications.contains(event.target)) applications.open = false;
});
applications.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    applications.open = false;
    applications.querySelector("summary").focus();
  }
});

const background = [...header.children, ...header.parentElement.children]
  .filter(node => node !== header && node !== menu);
function setMenu(open, keyboard) {
  menu.inert = !open;
  menu.classList.toggle("is-open", open);
  menu.classList.toggle("is-keyboard", keyboard);
  menu.setAttribute("aria-hidden", String(!open));
  if (open) menu.setAttribute("aria-modal", "true");
  else menu.removeAttribute("aria-modal");
  for (const node of background) node.inert = open;
  toggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  if (open) requestAnimationFrame(() => close.focus());
  else toggle.focus();
}
toggle.addEventListener("click", event => setMenu(true, event.detail === 0));
menu.addEventListener("click", event => {
  if (event.target.closest("a,button")) setMenu(false, event.detail === 0);
});
menu.addEventListener("transitionend", () => {
  if (!menu.inert && !menu.contains(document.activeElement)) close.focus();
});
window.addEventListener("keydown", event => {
  if (menu.inert) return;
  if (event.key === "Escape") {
    setMenu(false, true);
    return;
  }
  if (event.key !== "Tab") return;
  const links = menu.querySelectorAll("a[href],button,select");
  const start = links[0], end = links[links.length - 1];
  if (!menu.contains(event.target) || event.target === (event.shiftKey ? start : end)) {
    event.preventDefault();
    (event.shiftKey ? end : start).focus();
  }
});
matchMedia("(min-width: 1081px)").addEventListener("change", event => {
  if (event.matches && !menu.inert) setMenu(false, false);
});
