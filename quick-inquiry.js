import {
  appendToFormData, attributionStorageKey, inquirySource, pushInquirySubmitSuccess,
  readAttribution, syncFormHiddenFields,
} from "./attribution.js";
import {
  attachmentAccept, attachmentError, inquiryEndpoint, sendConfirmedInquiry,
  turnstileScriptId, turnstileScriptUrl, turnstileSiteKey,
} from "./inquiry-client.js";

const settings = {
  "ru-interior-sculpture": {
    path: "/ru/interior-sculpture/", scope: "hotel-lobby-atrium",
    greeting: "Здравствуйте! Хотим обсудить изготовление интерьерной скульптуры.",
  },
  "resort-sculpture": {
    path: "/resort-sculpture/", scope: "hotel-lobby-atrium",
    greeting: "Hello WEIERYANG, I would like to discuss a hotel / resort sculpture project.",
  },
  "custom-sculpture": {
    path: "/custom-outdoor-sculpture-supplier/", scope: "custom-outdoor-sculpture",
    greeting: "Hello WEIERYANG, I would like to discuss an OEM / ODM custom outdoor sculpture project.",
  },
  "stainless-steel-sculpture": {
    path: "/stainless-steel-sculpture/", scope: "custom-outdoor-sculpture",
    greeting: "Hello WEIERYANG, I would like to review a grade and finish for a stainless steel sculpture.",
  },
  "bronze-sculpture": {
    path: "/bronze-sculpture/", scope: "custom-outdoor-sculpture",
    greeting: "Hello WEIERYANG, I would like to discuss a bronze sculpture and patina for our site.",
  },
  "stone-sculpture": {
    path: "/stone-sculpture/", scope: "custom-outdoor-sculpture",
    greeting: "Hello WEIERYANG, I would like to discuss a carved stone sculpture and its plinth.",
  },
  "public-art": {
    path: "/public-art/", scope: "public-art",
    greeting: "Hello WEIERYANG, I would like to review a public artwork for our plaza or park.",
  },
  "garden-sculpture": {
    path: "/garden-sculpture/", scope: "resort-landscape-poolside",
    greeting: "Hello WEIERYANG, I would like to plan a sculpture for a garden landscape.",
  },
  "water-feature-sculpture": {
    path: "/water-feature-sculpture/", scope: "water-feature",
    greeting: "Hello WEIERYANG, I would like to review a sculpture for a pool or fountain.",
  },
  "mirror-lobby-sculpture": {
    path: "/sculptures/mirror-lobby-sculpture/", scope: "hotel-lobby-atrium",
    greeting: "Hello WEIERYANG, I would like to review a mirror-finish sculpture for our lobby.",
  },
  "vertical-atrium-sculpture": {
    path: "/sculptures/vertical-atrium-sculpture/", scope: "hotel-lobby-atrium",
    greeting: "Hello WEIERYANG, I would like to plan a vertical sculpture for our atrium.",
  },
  "tree-canopy-sculpture": {
    path: "/sculptures/tree-canopy-sculpture/", scope: "hotel-resort-entrance",
    greeting: "Hello WEIERYANG, I would like to discuss a tree canopy sculpture for our entrance.",
  },
  "bird-landmark-sculpture": {
    path: "/sculptures/bird-landmark-sculpture/", scope: "public-art",
    greeting: "Hello WEIERYANG, I would like to discuss a bird landmark sculpture for a public space.",
  },
};
const scopes = [
  ["hotel-lobby-atrium", "Hotel lobby / atrium", "Интерьерная скульптура для лобби / атриума"],
  ["hotel-resort-entrance", "Hotel or resort entrance", "Входная группа отеля или курорта"],
  ["resort-landscape-poolside", "Resort landscape / poolside", "Территория курорта или зона у бассейна"],
  ["custom-outdoor-sculpture", "Custom architectural / outdoor sculpture", "Архитектурная или уличная скульптура"],
  ["public-art", "Public art / plaza landmark", "Арт-объект для площади или общественного пространства"],
  ["water-feature", "Water feature sculpture", "Скульптура для фонтана или водоёма"],
  ["other-custom", "Other custom sculpture", "Другой проект"],
];

const copy = {
  en: {
    heading: "Quick Project Review", name: "Name *", email: "Business Email *", scope: "Project Setting / Scope *",
    brief: "City / Country & Brief *", example: "e.g. Dubai or Zurich — 4.5m mirror stainless lobby piece, target Q4 2026",
    files: "Drawing or Site Photo (Optional)", fileHint: "Up to 5 files · PDF/JPG/PNG/WEBP/DWG · 10 MB/file, 15 MB total",
    chooseFiles: "Choose files", noFiles: "No files chosen", clearFiles: "Remove attachments", submit: "Request project review", website: "Website",
    help: "Contact the studio by", emailLink: "email", or: "or", panel: "Contact the project team",
    promise: "Preliminary fabrication & scope review within 24 hours · NDA available before sharing drawings",
    whatsapp: "Chat on WhatsApp", telegram: "Chat on Telegram", fullBrief: "Need full engineering specs? Open the full project brief",
    invalidName: "Enter your name.", invalidEmail: "Enter a valid business email address.",
    invalidBrief: "Enter your city or country and a short project brief.", invalidScope: "Choose a project setting.",
    unavailable: "The security check is unavailable. Try again or contact the studio.",
    security: "Complete the security check before sending your project.", sending: "Sending your project brief…",
    success: "Your project brief was received. Reference ", failure: "Delivery could not be confirmed. Contact the studio to check before sending again.",
  },
  ru: {
    heading: "Обсудить проект", name: "Ваше имя *", email: "Рабочая почта *", scope: "Тип проекта *",
    brief: "Город, страна и описание проекта *", example: "Например, Дубай — скульптура из полированной стали высотой 4,5 м для лобби. Монтаж в IV квартале 2026 года.",
    files: "Чертёж или фото площадки (по желанию)", fileHint: "До 5 файлов в формате PDF, JPG, PNG, WEBP или DWG. До 10 МБ каждый и до 15 МБ в сумме.",
    chooseFiles: "Выбрать файлы", noFiles: "Файлы не выбраны", clearFiles: "Удалить вложения", submit: "Отправить заявку", website: "Сайт",
    help: "Свяжитесь со студией по", emailLink: "электронной почте", or: "или в", panel: "Связаться с проектной командой",
    promise: "В течение 24 часов обсудим возможность изготовления и состав работ. Перед передачей чертежей можем подписать соглашение о конфиденциальности (NDA).",
    whatsapp: "Написать в WhatsApp", telegram: "Написать в Telegram", fullBrief: "Заполнить подробное техническое задание",
    invalidName: "Укажите ваше имя.", invalidEmail: "Укажите действительный адрес рабочей почты.",
    invalidBrief: "Укажите город или страну и кратко опишите проект.", invalidScope: "Выберите тип проекта.",
    unavailable: "Не удалось загрузить проверку безопасности. Попробуйте ещё раз или свяжитесь со студией.",
    security: "Перед отправкой пройдите проверку безопасности.", sending: "Отправляем заявку…",
    success: "Мы получили вашу заявку. Номер обращения — ", failure: "Подтверждение доставки не получено. Перед повторной отправкой уточните в студии, получена ли заявка.",
  },
};

let challengeScript;
function loadTurnstile() {
  if (window.turnstile?.render) return Promise.resolve(window.turnstile);
  if (challengeScript) return challengeScript;
  const script = document.createElement("script");
  script.id = turnstileScriptId;
  script.src = turnstileScriptUrl;
  script.async = true;
  challengeScript = new Promise((resolve, reject) => {
    const fail = () => reject(new Error("Security check unavailable"));
    const timer = setTimeout(fail, 15000);
    script.onload = () => {
      clearTimeout(timer);
      if (window.turnstile?.render) resolve(window.turnstile);
      else fail();
    };
    script.onerror = () => { clearTimeout(timer); fail(); };
    document.head.append(script);
  }).catch(error => {
    script.remove();
    challengeScript = undefined;
    throw error;
  });
  return challengeScript;
}

// Keep the existing privacy controls and compact contact rail reachable without
// floating them over fields. Moving the original nodes preserves their settings and handlers.
function placeProjectControls(host, signal) {
  const slot = host.querySelector(".quick-utilities");
  const compact = matchMedia("(max-width: 860px), (max-height: 540px)");
  const origins = new Map();
  let visible = false;
  function place() {
    const controls = document.querySelectorAll("#wy-ads-consent-panel, .wy-ads-settings, #wy-contact-rail");
    for (const node of controls) {
      const dock = visible && (node.id !== "wy-contact-rail" || compact.matches);
      if (dock && !origins.has(node)) {
        const origin = document.createComment("project control");
        node.before(origin);
        origins.set(node, origin);
        slot.append(node);
      } else if (!dock && origins.has(node)) {
        origins.get(node).replaceWith(node);
        origins.delete(node);
      }
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    place();
  });
  observer.observe(host);
  compact.addEventListener("change", place, { signal });
  document.addEventListener("DOMContentLoaded", place, { once: true, signal });
  signal.addEventListener("abort", () => {
    observer.disconnect();
    for (const [node, origin] of origins) origin.replaceWith(node);
  }, { once: true });
}

// A confirmed receipt can be seen more than once. GTM also uses this reference
// as the Ads transaction ID, so a replay cannot become a second conversion.
const reportedInquiries = new Set();
function reportConfirmedInquiry(reference, projectType, language, route, email) {
  if (reportedInquiries.has(reference)) return;
  reportedInquiries.add(reference);
  try {
    if (window.location.origin === "https://weieryangart.com" &&
        window.wyAdsConsent?.getState?.().allowed === true) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "generate_lead",
        event_id: reference,
        form_name: "landing_quick",
        project_type: projectType,
        language,
        user_data: null, // Clear contact details left by an earlier data-layer event.
      });
    }
  } catch {
    // A blocked analytics script must not change the delivery result.
  }
  try {
    pushInquirySubmitSuccess({
      formType: "landing_quick", pagePath: window.location.pathname,
      route: new URLSearchParams(window.location.search).get("route") || route,
      projectType, email,
    });
  } catch {
    // Keep the confirmed reference visible even if another listener throws.
  }
}

function mountQuickInquiry(host) {
  const route = host.dataset.route;
  const config = settings[route] || settings["custom-sculpture"];
  let language;
  let t;
  const whatsapp = "https://wa.me/8613317178019?text=" +
    encodeURIComponent(config.greeting + "\nhttps://weieryangart.com" + config.path);
  const fullBrief = "/commission/?route=" + route + "#project-details";
  const options = scopes.map(([slug]) =>
    `<option data-slug="${slug}"${slug === config.scope ? " selected" : ""}></option>`).join("");
  host.innerHTML = `
    <h2 id="quick-review-heading" data-quick-text="heading"></h2>
    <div class="quick-review-layout">
      <form class="quick-review-form" aria-labelledby="quick-review-heading" novalidate>
        <fieldset class="quick-review-fields">
          <label><span data-quick-text="name"></span><input name="name" required maxlength="160" autocomplete="name"></label>
          <label><span data-quick-text="email"></span><input type="email" name="email" required maxlength="240" autocomplete="email"></label>
          <label class="quick-wide"><span data-quick-text="scope"></span>
            <span class="quick-scope-control">
              <select name="projectType" required>${options}</select>
              <span class="quick-scope-selection" aria-hidden="true"></span>
            </span>
          </label>
          <label class="quick-wide"><span data-quick-text="brief"></span>
            <textarea name="brief" required maxlength="5000" rows="3"></textarea>
          </label>
          <label class="quick-wide"><span data-quick-text="files"></span>
            <span class="quick-upload">
              <input type="file" name="files" accept="${attachmentAccept}" multiple aria-describedby="quick-file-hint">
              <span aria-hidden="true" data-quick-text="chooseFiles"></span><span class="quick-file-names" aria-hidden="true"></span>
            </span>
            <span class="quick-file-hint" id="quick-file-hint" data-quick-text="fileHint"></span>
          </label>
          <button type="button" class="quick-clear-files" data-quick-text="clearFiles" hidden></button>
        </fieldset>
        <label hidden aria-hidden="true"><span data-quick-text="website"></span><input name="website" tabindex="-1" autocomplete="off"></label>
        <div class="quick-challenge"></div>
        <button type="submit" class="quick-submit" data-quick-text="submit"></button>
        <p class="quick-message" role="status" aria-live="polite" aria-atomic="true"></p>
        <p class="quick-help" hidden><span data-quick-text="help"></span> <a href="mailto:tangkelian@weieryang.com" data-quick-text="emailLink"></a> <span data-quick-text="or"></span>
          <a href="${whatsapp}" target="_blank" rel="noopener noreferrer" data-cta-location="quick_inquiry_panel">WhatsApp</a>.</p>
      </form>
      <aside class="quick-review-panel">
        <p class="quick-promise" data-quick-text="promise"></p>
        <a class="quick-whatsapp" href="${whatsapp}" target="_blank" rel="noopener noreferrer" data-cta-location="quick_inquiry_panel"><span data-quick-text="whatsapp"></span> <span aria-hidden="true">↗</span></a>
        <a class="quick-full-brief" href="${fullBrief}" data-quick-text="fullBrief"></a>
      </aside>
    </div>
    <div class="quick-utilities"></div>`;

  const telegramUrl = window.wyGetSiteConfig?.().telegramUrl;
  if (telegramUrl) {
    const link = document.createElement("a");
    link.href = telegramUrl;
    link.className = "quick-telegram";
    link.dataset.channel = "telegram";
    link.dataset.ctaLocation = "quick_inquiry_panel";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.quickText = "telegram";
    host.querySelector(".quick-whatsapp").after(link);
  }
  const form = host.querySelector("form");
  const { name, email, projectType, brief, files, website } = form.elements;
  const fields = form.querySelector("fieldset");
  const button = form.querySelector("button[type=submit]");
  const clearFiles = form.querySelector(".quick-clear-files");
  const fileNames = form.querySelector(".quick-file-names");
  const scopeSelection = form.querySelector(".quick-scope-selection");
  const message = form.querySelector(".quick-message");
  const help = form.querySelector(".quick-help");
  const challenge = form.querySelector(".quick-challenge");
  const listeners = new AbortController();
  const { signal } = listeners;
  function showScope() { scopeSelection.textContent = projectType.selectedOptions[0]?.textContent || ""; }
  function showFiles() { fileNames.textContent = Array.from(files.files, file => file.name).join(", ") || t.noFiles; }
  projectType.addEventListener("change", showScope, { signal });
  placeProjectControls(host, signal);
  let widget;
  let rendering = false;
  let token = "";
  let submitting = false;

  let statusText = () => "";
  function status(key, kind = "") {
    statusText = typeof key === "function" ? key : () => t[key] || "";
    message.textContent = statusText();
    message.dataset.kind = kind;
    help.hidden = kind !== "delivery" && kind !== "security";
  }
  function validateFields() {
    name.setCustomValidity(name.value.trim() ? "" : t.invalidName);
    email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) && !email.validity.typeMismatch ? "" : t.invalidEmail);
    projectType.setCustomValidity(projectType.value ? "" : t.invalidScope);
    brief.setCustomValidity(brief.value.trim() ? "" : t.invalidBrief);
    files.setCustomValidity(attachmentError(files.files, language));
  }
  function localize() {
    const next = document.documentElement.lang.toLowerCase().split("-")[0] === "ru" ? "ru" : "en";
    if (next === language) return;
    language = host.lang = next;
    t = copy[next];
    for (const node of host.querySelectorAll("[data-quick-text]")) node.textContent = t[node.dataset.quickText];
    scopes.forEach(([, en, ru], index) => { projectType.options[index].textContent = next === "ru" ? ru : en; });
    brief.placeholder = t.example;
    host.querySelector(".quick-review-panel").setAttribute("aria-label", t.panel);
    showScope();
    showFiles();
    if (message.dataset.kind === "invalid") validateFields();
    message.textContent = statusText();
  }
  localize();
  const languageObserver = new MutationObserver(localize);
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  function refreshAttribution() {
    const attr = readAttribution();
    syncFormHiddenFields(form, attr);
    return attr;
  }
  refreshAttribution();
  window.addEventListener("storage", event => {
    if (event.key === attributionStorageKey || event.key === null) refreshAttribution();
  }, { signal });

  async function ensureChallenge() {
    if (widget != null || rendering) return;
    rendering = true;
    try {
      const api = await loadTurnstile();
      if (signal.aborted) return;
      widget = api.render(challenge, {
        sitekey: turnstileSiteKey, theme: "dark", action: "commission",
        size: challenge.clientWidth < 300 ? "compact" : "flexible",
        language: document.documentElement.lang || "en",
        callback(value) {
          token = value;
          if (message.dataset.kind === "security") status("");
        },
        "expired-callback"() { token = ""; },
        "timeout-callback"() { token = ""; },
        "error-callback"() {
          token = "";
          status("unavailable", "security");
        },
      });
    } catch {
      if (!signal.aborted) status("unavailable", "security");
    } finally {
      rendering = false;
    }
  }
  // Only request the challenge as the buyer approaches or interacts with the form.
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      ensureChallenge();
    }
  }, { rootMargin: "300px" });
  observer.observe(form);
  form.addEventListener("focusin", ensureChallenge, { signal });
  form.addEventListener("input", event => {
    event.target.setCustomValidity?.("");
    if (message.dataset.kind !== "security") status("");
  }, { signal });
  files.addEventListener("change", () => {
    const error = attachmentError(files.files, language);
    files.setCustomValidity(error);
    showFiles();
    clearFiles.hidden = files.files.length === 0;
    status(() => attachmentError(files.files, language), error ? "invalid" : "");
  }, { signal });
  clearFiles.addEventListener("click", () => {
    files.value = "";
    showFiles();
    files.setCustomValidity("");
    clearFiles.hidden = true;
    status("");
    files.focus();
  }, { signal });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submitting) return;
    const attr = refreshAttribution();
    validateFields();
    if (!form.reportValidity()) {
      status(() => form.querySelector(":invalid:not(fieldset)")?.validationMessage || "", "invalid");
      return;
    }
    if (!token) {
      ensureChallenge();
      status("security", "security");
      return;
    }

    const selected = projectType.selectedOptions[0];
    const emailValue = email.value.trim();
    const body = brief.value.trim();
    const data = new FormData();
    const payload = {
      name: name.value.trim(), email: emailValue, projectType: selected.value,
      message: body, location: body.split(/\r?\n/, 1)[0].slice(0, 240),
      formVariant: "product-role-v2", customerRole: "developer-procurement",
      company: "", phone: "", budget: "", timeline: "", website: website.value,
      language: document.documentElement.lang || "en",
      source: inquirySource(window.location.href, config.path), interestRoute: route,
      "cf-turnstile-response": token,
    };
    for (const [key, value] of Object.entries(payload)) data.set(key, value);
    for (const file of files.files) data.append("files", file, file.name);
    appendToFormData(data, attr);

    submitting = fields.disabled = button.disabled = true;
    form.setAttribute("aria-busy", "true");
    status("sending");
    try {
      const confirmed = await sendConfirmedInquiry(inquiryEndpoint, data);
      reportConfirmedInquiry(confirmed.reference, selected.dataset.slug, language, route, emailValue);
      form.reset();
      showScope();
      showFiles();
      clearFiles.hidden = true;
      refreshAttribution();
      status(() => t.success + confirmed.reference + ".", "success");
    } catch {
      status("failure", "delivery");
    } finally {
      submitting = fields.disabled = button.disabled = false;
      form.removeAttribute("aria-busy");
      token = "";
      if (!signal.aborted && widget != null) window.turnstile.reset(widget);
    }
  }, { signal });

  return () => {
    listeners.abort();
    languageObserver.disconnect();
    observer.disconnect();
    if (widget != null) window.turnstile?.remove(widget);
  };
}

customElements.define("wy-quick-inquiry", class extends HTMLElement {
  connectedCallback() { this.cleanup = mountQuickInquiry(this); }
  disconnectedCallback() { this.cleanup?.(); }
});

document.addEventListener("click", event => {
  const link = event.target.closest?.('a[href="#quick-project-review"]');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById("quick-project-review");
  const name = section?.querySelector('input[name="name"]');
  if (!name) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const previousFocus = document.activeElement;
  let timer;
  function afterScroll() {
    clearTimeout(timer);
    timer = setTimeout(focusName, 160);
  }
  function focusName() {
    document.removeEventListener("scroll", afterScroll);
    clearTimeout(timer);
    // Leave a later keyboard or pointer choice in place during the scroll.
    const bounds = name.getBoundingClientRect();
    if (document.activeElement === previousFocus && bounds.top >= 0 && bounds.bottom <= innerHeight) {
      name.focus({ preventScroll: true });
    }
  }
  section.scrollIntoView({ block: "start", behavior: instant ? "instant" : "smooth" });
  if (instant) focusName();
  else {
    document.addEventListener("scroll", afterScroll, { passive: true });
    afterScroll();
  }
});
