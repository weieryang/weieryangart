export const fabricationPhotoRequest = Object.freeze({
  href: "/downloads/sculpture-fabrication-photo-request.pdf",
  fileName: "sculpture-fabrication-photo-request.pdf",
  language: "en",
});

const recordLinks = [
  "/process/#workshop-records",
  "/process/#workshop-records",
  "/projects/#project-evidence-title",
];
const relatedLinks = [
  "/insights/large-stainless-steel-sculpture-fabrication-checklist/",
  "/insights/large-sculpture-export-packing-checklist/",
];

export const fabricationEvidenceCopy = {
  en: {
    eyebrow: "OEM / FABRICATION RECORDS",
    title: "What fabrication evidence should an OEM sculpture buyer request?",
    intro: "Start with the artwork or component reference, current drawing revision and the question to be checked. Then agree the required views, the project-specific criterion and any supporting documents. Keep the received-file reference, reviewer and unresolved items with that request.",
    recordsTitle: "Which views will help your team approve the work?",
    visibleLabel: "What is visible",
    limitLabel: "What to confirm for your project",
    requestLabel: "For your own project",
    viewRecord: "View the record",
    records: [
      { title: "Overall form and surface", visible: "Whale and painted-portrait photographs show overall form, reflections and colour areas during fabrication.", limit: "Material grade, exact dimensions or an agreed finish sample.", request: "Identify the work or component and the drawing or finish-reference revision being reviewed." },
      { title: "Components and junctions", visible: "Hand-shaped components and their visible assembly junctions.", limit: "Concealed connections, verified loads or completion of a trial fit.", request: "Identify the junctions, required measurement views and the document defining the review criterion." },
      { title: "Public-site construction", visible: "A crane lifts a flying-bird section into position at a public site in the Middle East.", limit: "Installation sequence, site access and the local team responsible for alignment.", request: "Link the site or drawing revision to the requested views, scope and responsible reviewer." },
    ],
    boundary: "Ask for a view of the frame before cladding, a close-up beside the approved finish sample and a final view before the crate is closed.",
    downloadTitle: "Ask for the right photographs.",
    downloadBody: "Use the blank shot list to define the object and revision, required views, your project team's criterion, received-file references, reviewer/date and open questions. Select only the applicable fabrication, sample, measurement, packing or arrival views.",
    downloadLabel: "Download the editable photo request (English PDF)",
    handoff: "Save the completed PDF and attach it to your inquiry.",
    downloadNote: "Fill in the views your team needs.",
    relatedLabel: "Continue the project review",
    related: ["Review fabrication checks", "Clarify export packing scope"],
  },
  zh: {
    eyebrow: "OEM / 制作记录",
    title: "雕塑 OEM 采购应该索取哪些制作资料？",
    intro: "先明确作品或构件编号、当前图纸版本，以及需要核对的问题，再约定所需视角、项目专属判据和配套文件。收到的文件编号、核对人及未决事项，应与这份请求一起记录。",
    recordsTitle: "先看清公开记录，再定义自己的资料需求。",
    visibleLabel: "照片中能看清什么",
    limitLabel: "新项目需要核对什么",
    requestLabel: "用于新项目时需关联什么",
    viewRecord: "查看记录",
    records: [
      { title: "整体造型与表面", visible: "鲸鱼和彩绘人物制作照片中的整体造型、反射效果及色彩区域。", limit: "材料牌号、准确尺寸或项目已确认的饰面样板。", request: "关联作品或构件编号，以及正在核对的图纸或饰面参考版本。" },
      { title: "构件与接合部位", visible: "双手造型构件及可见的组装接合部位。", limit: "隐蔽连接、经核实的荷载或试装完成状态。", request: "明确接合部位编号、所需测量视图及规定核对判据的文件。" },
      { title: "公共场地施工", visible: "已核实的中东公共场地记录中的吊装与现场对位。", limit: "安装顺序、现场通道以及负责对位的当地团队。", request: "将场地或图纸版本与所需视角、记录范围和负责核对的人对应。" },
    ],
    boundary: "公开照片只呈现可见的制作或施工阶段。新项目的材料文件、隐蔽结构、检验结论及包装，需要另行约定相应资料和核对方式。",
    downloadTitle: "把需要的照片说清楚。",
    downloadBody: "用空白拍摄需求单明确对象与版本、所需视角、项目方待填判据、收到的文件编号、核对人和日期、未决问题。只选适用的制作、样板、测量、包装或到货视图。",
    downloadLabel: "下载可填写的制作照片需求单（英文 PDF）",
    handoff: "填写后保存 PDF，随询盘上传即可。",
    downloadNote: "选择本项目需要的视角。",
    relatedLabel: "继续核对项目要求",
    related: ["查看制作检查事项", "明确出口包装范围"],
  },
  ar: {
    eyebrow: "OEM / سجلات التصنيع",
    title: "ما أدلة التصنيع التي ينبغي لمشتري منحوتة OEM طلبها؟",
    intro: "ابدأ بمرجع العمل أو المكوّن وإصدار الرسم الحالي والسؤال المطلوب التحقق منه. ثم اتفق على الزوايا المطلوبة ومعيار المشروع والمستندات المساندة. سجّل مرجع الملف المستلَم والمراجع والنقاط المفتوحة مع هذا الطلب.",
    recordsTitle: "افهم السجل المنشور، ثم حدّد طلب مشروعك.",
    visibleLabel: "ما يظهر في الصورة",
    limitLabel: "ما الذي يُحدّد لمشروعك",
    requestLabel: "لمشروعك الخاص",
    viewRecord: "عرض السجل",
    records: [
      { title: "الشكل العام والسطح", visible: "تُظهر صور الحوت والشخصيات المطلية الشكل العام والانعكاسات ومناطق اللون أثناء التصنيع.", limit: "درجة المادة أو الأبعاد الدقيقة أو عينة التشطيب المتفق عليها.", request: "حدّد مرجع العمل أو المكوّن وإصدار الرسم أو مرجع التشطيب قيد المراجعة." },
      { title: "المكوّنات والوصلات", visible: "مكوّنات على شكل أيدٍ ووصلات التجميع الظاهرة.", limit: "الوصلات المخفية أو الأحمال المتحقَّق منها أو اكتمال التجميع التجريبي.", request: "حدّد الوصلات ومناظر القياس المطلوبة والمستند الذي يعرّف معيار المراجعة." },
      { title: "أعمال موقع عام", visible: "الرفع بالرافعة والمحاذاة في سجل موثّق لمرحلة الإنشاء بموقع عام في الشرق الأوسط.", limit: "تسلسل التركيب والوصول إلى الموقع والفريق المحلي المسؤول عن المحاذاة.", request: "اربط إصدار الموقع أو الرسم بالمناظر المطلوبة والنطاق والشخص المسؤول عن المراجعة." },
    ],
    boundary: "تُظهر الصور المنشورة مراحل التصنيع أو الإنشاء المرئية فقط. تحتاج مستندات المواد والهيكل المخفي ونتائج الفحص وتغليف الطلب الجديد إلى مستندات ومراجعة متفق عليها بشكل منفصل.",
    downloadTitle: "اطلب الصور المناسبة.",
    downloadBody: "استخدم قائمة اللقطات الفارغة لتحديد العنصر والإصدار والمناظر المطلوبة ومعيار فريق مشروعك ومراجع الملفات المستلَمة والمراجع والتاريخ والأسئلة المفتوحة. اختر فقط ما ينطبق من مناظر التصنيع أو العينة أو القياس أو التغليف أو حالة الوصول.",
    downloadLabel: "تنزيل طلب صور قابل للتعبئة (PDF باللغة الإنجليزية)",
    handoff: "احفظ ملف PDF بعد تعبئته وأرفقه باستفسارك.",
    downloadNote: "اختر المشاهد التي يحتاجها فريقك.",
    relatedLabel: "تابع مراجعة المشروع",
    related: ["مراجعة نقاط فحص التصنيع", "توضيح نطاق تغليف التصدير"],
  },
  fr: {
    eyebrow: "OEM / DOCUMENTS DE FABRICATION",
    title: "Quels justificatifs de fabrication demander pour une sculpture OEM ?",
    intro: "Commencez par la référence de l’œuvre ou du composant, la révision du plan et le point à vérifier. Convenez ensuite des vues, du critère propre au projet et des documents associés. Reliez à cette demande les références reçues, la personne chargée de la vérification et les questions ouvertes.",
    recordsTitle: "Lire le document public, puis définir votre demande.",
    visibleLabel: "Ce qui est visible",
    limitLabel: "À préciser pour votre projet",
    requestLabel: "Pour votre propre projet",
    viewRecord: "Voir le document",
    records: [
      { title: "Forme générale et surface", visible: "Les photographies de la baleine et des portraits peints montrent la forme, les reflets et les zones de couleur pendant la fabrication.", limit: "La nuance du matériau, les dimensions exactes ou un échantillon de finition convenu.", request: "Indiquer la référence de l’œuvre ou du composant et la révision du plan ou de la référence de finition à vérifier." },
      { title: "Composants et jonctions", visible: "Les composants en forme de mains et leurs jonctions d’assemblage visibles.", limit: "Les liaisons cachées, les charges vérifiées ou l’achèvement d’un montage à blanc.", request: "Identifier les jonctions, les vues de mesure demandées et le document définissant le critère de vérification." },
      { title: "Chantier sur un site public", visible: "Le levage à la grue et l’alignement sur site dans le reportage de chantier vérifié au Moyen-Orient.", limit: "Ordre de montage, accès au site et équipe locale chargée de l’alignement.", request: "Relier la révision du site ou du plan aux vues demandées, au périmètre et à la personne chargée de la vérification." },
    ],
    boundary: "Les photographies publiques montrent des étapes visibles de fabrication ou de chantier. Les documents matière, la structure cachée, les résultats d’inspection et l’emballage d’une nouvelle commande nécessitent des documents et une vérification convenus séparément.",
    downloadTitle: "Demander les bonnes photographies.",
    downloadBody: "Utilisez la liste de prises de vue vierge pour préciser l’objet et sa révision, les vues, le critère de votre équipe, les références des fichiers reçus, la personne chargée du contrôle, la date et les questions ouvertes. Sélectionnez uniquement les vues de fabrication, d’échantillon, de mesure, d’emballage ou d’arrivée applicables.",
    downloadLabel: "Télécharger la demande de photos (PDF à remplir en anglais)",
    handoff: "Enregistrez le PDF rempli et joignez-le à votre demande.",
    downloadNote: "Choisissez les vues utiles à votre équipe.",
    relatedLabel: "Poursuivre la revue du projet",
    related: ["Examiner les contrôles de fabrication", "Préciser le périmètre de l’emballage export"],
  },
  es: {
    eyebrow: "OEM / REGISTROS DE FABRICACIÓN",
    title: "¿Qué evidencias de fabricación debe solicitar un comprador de esculturas OEM?",
    intro: "Empiece por la referencia de la obra o componente, la revisión del plano y la cuestión que debe comprobarse. Acuerde después las vistas, el criterio específico del proyecto y los documentos de apoyo. Vincule a la solicitud los archivos recibidos, la persona que los revisa y las cuestiones pendientes.",
    recordsTitle: "Revise el registro público y defina su solicitud.",
    visibleLabel: "Qué se puede ver",
    limitLabel: "Qué concretar para su proyecto",
    requestLabel: "Para su propio proyecto",
    viewRecord: "Ver el registro",
    records: [
      { title: "Forma general y superficie", visible: "Las fotografías de la ballena y de los retratos pintados muestran la forma, los reflejos y las zonas de color durante la fabricación.", limit: "El grado del material, las dimensiones exactas o una muestra de acabado acordada.", request: "Identifique la obra o componente y la revisión del plano o de la referencia de acabado que se revisa." },
      { title: "Componentes y uniones", visible: "Los componentes con forma de manos y sus uniones de montaje visibles.", limit: "Las conexiones ocultas, las cargas verificadas o la finalización de un montaje de prueba.", request: "Identifique las uniones, las vistas de medición solicitadas y el documento que define el criterio de revisión." },
      { title: "Construcción en espacio público", visible: "El izado con grúa y la alineación en el registro verificado de construcción de un espacio público de Oriente Medio.", limit: "Secuencia de montaje, acceso y equipo local responsable de la alineación.", request: "Relacione la revisión del emplazamiento o plano con las vistas, el alcance y la persona responsable de revisarlas." },
    ],
    boundary: "Las fotografías públicas muestran etapas visibles de fabricación o construcción. Los registros del material, la estructura oculta, los resultados de inspección y el embalaje de un encargo nuevo requieren documentos y revisiones acordados por separado.",
    downloadTitle: "Solicite las fotografías adecuadas.",
    downloadBody: "Use la lista de tomas en blanco para definir objeto y revisión, vistas, criterio de su equipo, referencias de archivos recibidos, revisor/fecha y cuestiones pendientes. Seleccione solo las vistas de fabricación, muestra, medición, embalaje o llegada que correspondan.",
    downloadLabel: "Descargar la solicitud de fotos (PDF editable en inglés)",
    handoff: "Guarde el PDF cumplimentado y adjúntelo a su consulta.",
    downloadNote: "Elija las vistas que necesita su equipo.",
    relatedLabel: "Continuar la revisión del proyecto",
    related: ["Revisar comprobaciones de fabricación", "Aclarar el alcance del embalaje de exportación"],
  },
  de: {
    eyebrow: "OEM / FERTIGUNGSNACHWEISE",
    title: "Welche Fertigungsnachweise sollte ein Käufer einer OEM-Skulptur anfordern?",
    intro: "Beginnen Sie mit der Werk- oder Bauteilreferenz, dem aktuellen Zeichnungsstand und der zu prüfenden Frage. Vereinbaren Sie dann die Ansichten, das projektspezifische Kriterium und ergänzende Unterlagen. Ordnen Sie empfangene Dateien, prüfende Person und offene Punkte dieser Anfrage zu.",
    recordsTitle: "Öffentliche Dokumentation prüfen, eigene Anfrage festlegen.",
    visibleLabel: "Was sichtbar ist",
    limitLabel: "Was für Ihr Projekt zu klären ist",
    requestLabel: "Für Ihr eigenes Projekt",
    viewRecord: "Dokumentation ansehen",
    records: [
      { title: "Gesamtform und Oberfläche", visible: "Wal- und bemalte Porträtaufnahmen zeigen Gesamtform, Reflexionen und Farbbereiche während der Fertigung.", limit: "Die Werkstoffgüte, genaue Maße oder ein vereinbartes Oberflächenmuster.", request: "Werk oder Bauteil sowie den geprüften Zeichnungs- oder Oberflächenreferenzstand benennen." },
      { title: "Bauteile und Verbindungen", visible: "Handförmige Bauteile und ihre sichtbaren Montagestellen.", limit: "Verdeckte Verbindungen, verifizierte Lasten oder einen abgeschlossenen Probeaufbau.", request: "Verbindungsstellen, gewünschte Messansichten und das Dokument mit dem Prüfkriterium benennen." },
      { title: "Bauarbeiten an einem öffentlichen Standort", visible: "Kranhub und Ausrichtung in der verifizierten Baustellendokumentation eines öffentlichen Standorts im Nahen Osten.", limit: "Montagereihenfolge, Baustellenzugang und örtliches Montageteam.", request: "Standort- oder Zeichnungsstand mit Ansichten, Umfang und zuständiger prüfender Person verknüpfen." },
    ],
    boundary: "Öffentliche Fotos zeigen sichtbare Fertigungs- oder Bauphasen. Werkstoffunterlagen, verdeckte Tragstruktur, Prüfergebnisse und Verpackung eines neuen Auftrags erfordern eigene vereinbarte Unterlagen und Prüfungen.",
    downloadTitle: "Die passenden Fotos anfordern.",
    downloadBody: "Definieren Sie mit der leeren Aufnahmeliste das Objekt und seinen Stand, Ansichten, das Kriterium Ihres Projektteams, empfangene Dateireferenzen, prüfende Person/Datum und offene Fragen. Wählen Sie nur die zutreffenden Fertigungs-, Muster-, Mess-, Verpackungs- oder Ankunftsansichten.",
    downloadLabel: "Fotoanfrage herunterladen (ausfüllbares PDF auf Englisch)",
    handoff: "Speichern Sie das ausgefüllte PDF und hängen Sie es an Ihre Anfrage an.",
    downloadNote: "Wählen Sie die Ansichten für Ihr Team.",
    relatedLabel: "Projektprüfung fortsetzen",
    related: ["Fertigungsprüfpunkte ansehen", "Umfang der Exportverpackung klären"],
  },
};

export function getFabricationEvidenceCopy(language = "en") {
  const selected = Object.hasOwn(fabricationEvidenceCopy, language) ? language : "en";
  const copy = fabricationEvidenceCopy[selected];
  return {
    ...copy,
    language: selected,
    records: copy.records.map((record, index) => ({ ...record, id: `fabrication-record-${index + 1}`, href: recordLinks[index] })),
    related: copy.related.map((label, index) => ({ label, href: relatedLinks[index] })),
  };
}

function escapeDefault(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
}

/** English fallback, fed by the same copy as the React language views. */
export function fabricationEvidenceHtml(escapeHtml = escapeDefault) {
  const c = getFabricationEvidenceCopy("en");
  const esc = escapeHtml;
  const fields = record => [[c.visibleLabel, record.visible], [c.limitLabel, record.limit], [c.requestLabel, record.request]];
  return `<section class="fabrication-evidence section-shell" id="oem-fabrication-records" aria-labelledby="oem-fabrication-records-title">
    <header class="fabrication-evidence-heading"><p class="fabrication-evidence-eyebrow">${esc(c.eyebrow)}</p><h2 id="oem-fabrication-records-title">${esc(c.title)}</h2><p>${esc(c.intro)}</p></header>
    <div class="fabrication-evidence-records" aria-labelledby="fabrication-evidence-public-title"><h3 id="fabrication-evidence-public-title">${esc(c.recordsTitle)}</h3>${c.records.map(record => `<article class="fabrication-evidence-record" aria-labelledby="${esc(record.id)}"><header><h4 id="${esc(record.id)}">${esc(record.title)}</h4><a class="fabrication-evidence-record-link" href="${esc(record.href)}">${esc(c.viewRecord)}<span aria-hidden="true"> ↗</span></a></header><dl>${fields(record).map(([label, text]) => `<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl></article>`).join("")}</div>
    <p class="fabrication-evidence-boundary">${esc(c.boundary)}</p>
    <div class="fabrication-evidence-download"><div><h3>${esc(c.downloadTitle)}</h3><p>${esc(c.downloadBody)}</p><p class="fabrication-evidence-handoff">${esc(c.handoff)}</p></div><div><a class="fabrication-evidence-download-link" href="${fabricationPhotoRequest.href}" download="${fabricationPhotoRequest.fileName}" hreflang="en" type="application/pdf">${esc(c.downloadLabel)}<span aria-hidden="true"> ↓</span></a><p class="fabrication-evidence-download-note">${esc(c.downloadNote)}</p></div></div>
    <nav class="fabrication-evidence-related" aria-label="${esc(c.relatedLabel)}">${c.related.map(link => `<a href="${esc(link.href)}">${esc(link.label)}<span aria-hidden="true"> ↗</span></a>`).join("")}</nav>
  </section>`;
}
