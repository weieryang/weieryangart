import {
  appendToFormData, attributionStorageKey, inquirySource, pushInquirySubmitSuccess,
  readAttribution, syncFormHiddenFields,
} from "./attribution.js";
import {
  attachmentAccept, attachmentError, inquiryEndpoint, sendConfirmedInquiry,
  turnstileScriptId, turnstileScriptUrl, turnstileSiteKey,
} from "./inquiry-client.js";

const settings = {
  "resort-sculpture": {
    path: "/resort-sculpture/", scope: "hotel-lobby-atrium",
    greeting: "Hello WEIERYANG, I would like to discuss a hotel / resort sculpture project.",
  },
  "custom-sculpture": {
    path: "/custom-outdoor-sculpture-supplier/", scope: "custom-outdoor-sculpture",
    greeting: "Hello WEIERYANG, I would like to discuss an OEM / ODM custom outdoor sculpture project.",
  },
};
const scopes = [
  ["hotel-lobby-atrium", "Hotel lobby / atrium"],
  ["hotel-resort-entrance", "Hotel or resort entrance"],
  ["resort-landscape-poolside", "Resort landscape / poolside"],
  ["custom-outdoor-sculpture", "Custom architectural / outdoor sculpture"],
  ["public-art", "Public art / plaza landmark"],
  ["water-feature", "Water feature sculpture"],
  ["other-custom", "Other custom sculpture"],
];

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

function mountQuickInquiry(host) {
  const route = host.dataset.route;
  const config = settings[route];
  const whatsapp = "https://wa.me/8613317178019?text=" +
    encodeURIComponent(config.greeting + "\nhttps://weieryangart.com" + config.path);
  const fullBrief = "/commission/?route=" + route + "#project-details";
  const options = scopes.map(([slug, label]) =>
    `<option data-slug="${slug}"${slug === config.scope ? " selected" : ""}>${label}</option>`).join("");
  host.innerHTML = `
    <h2 id="quick-review-heading">Quick Project Review</h2>
    <div class="quick-review-layout">
      <form class="quick-review-form" aria-labelledby="quick-review-heading" novalidate>
        <fieldset class="quick-review-fields">
          <label>Name *<input name="name" required maxlength="160" autocomplete="name"></label>
          <label>Business Email *<input type="email" name="email" required maxlength="240" autocomplete="email"></label>
          <label class="quick-wide">Project Setting / Scope *
            <select name="projectType" required>${options}</select>
          </label>
          <label class="quick-wide">City / State &amp; Brief *
            <textarea name="brief" required maxlength="5000" rows="3" placeholder="e.g. Miami, FL — 4.5m mirror stainless lobby piece, target Q4 2026"></textarea>
          </label>
          <label class="quick-wide">Drawing or Site Photo (Optional)
            <input type="file" name="files" accept="${attachmentAccept}" multiple aria-describedby="quick-file-hint">
            <span class="quick-file-hint" id="quick-file-hint">Up to 5 files · PDF/JPG/PNG/WEBP/DWG · 10 MB/file, 15 MB total</span>
          </label>
          <button type="button" class="quick-clear-files" hidden>Remove attachments</button>
        </fieldset>
        <label hidden aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <div class="quick-challenge"></div>
        <button type="submit" class="quick-submit">Request project review</button>
        <p class="quick-message" role="status" aria-live="polite" aria-atomic="true"></p>
        <p class="quick-help" hidden>Contact the studio by <a href="mailto:tangkelian@weieryang.com">email</a> or
          <a href="${whatsapp}" target="_blank" rel="noopener noreferrer" data-cta-location="quick_inquiry_panel">WhatsApp</a>.</p>
      </form>
      <aside class="quick-review-panel" aria-label="Contact the project team">
        <p class="quick-promise">Preliminary fabrication &amp; scope review within 24 hours · NDA available before sharing drawings</p>
        <a class="quick-whatsapp" href="${whatsapp}" target="_blank" rel="noopener noreferrer" data-cta-location="quick_inquiry_panel">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
        <a class="quick-full-brief" href="${fullBrief}">Need full engineering specs? Open the full project brief</a>
      </aside>
    </div>
    <div class="quick-utilities"></div>`;

  const form = host.querySelector("form");
  const { name, email, projectType, brief, files, website } = form.elements;
  const fields = form.querySelector("fieldset");
  const button = form.querySelector("button[type=submit]");
  const clearFiles = form.querySelector(".quick-clear-files");
  const message = form.querySelector(".quick-message");
  const help = form.querySelector(".quick-help");
  const challenge = form.querySelector(".quick-challenge");
  const listeners = new AbortController();
  const { signal } = listeners;
  placeProjectControls(host, signal);
  let widget;
  let rendering = false;
  let token = "";
  let submitting = false;

  function status(text, kind = "") {
    message.textContent = text;
    message.dataset.kind = kind;
    help.hidden = kind !== "delivery" && kind !== "security";
  }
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
          status("The security check is unavailable. Try again or contact the studio.", "security");
        },
      });
    } catch {
      if (!signal.aborted) status("The security check is unavailable. Try again or contact the studio.", "security");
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
    const error = attachmentError(files.files);
    files.setCustomValidity(error);
    clearFiles.hidden = files.files.length === 0;
    status(error, error ? "invalid" : "");
  }, { signal });
  clearFiles.addEventListener("click", () => {
    files.value = "";
    files.setCustomValidity("");
    clearFiles.hidden = true;
    status("");
    files.focus();
  }, { signal });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submitting) return;
    const attr = refreshAttribution();
    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Enter a valid business email address.");
    brief.setCustomValidity(brief.value.trim() ? "" : "Enter your city or state and a short project brief.");
    files.setCustomValidity(attachmentError(files.files));
    if (!form.reportValidity()) {
      status(form.querySelector(":invalid:not(fieldset)").validationMessage, "invalid");
      return;
    }
    if (!token) {
      ensureChallenge();
      status("Complete the security check before sending your project.", "security");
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
    status("Sending your project brief…");
    try {
      const confirmed = await sendConfirmedInquiry(inquiryEndpoint, data);
      pushInquirySubmitSuccess({
        formType: "landing_quick", pagePath: window.location.pathname,
        route: new URLSearchParams(window.location.search).get("route") || route,
        projectType: selected.dataset.slug, email: emailValue,
      });
      form.reset();
      clearFiles.hidden = true;
      refreshAttribution();
      status("Your project brief was received. Reference " + confirmed.reference + ".", "success");
    } catch {
      status("Delivery could not be confirmed. Contact the studio to check before sending again.", "delivery");
    } finally {
      submitting = fields.disabled = button.disabled = false;
      form.removeAttribute("aria-busy");
      token = "";
      if (!signal.aborted && widget != null) window.turnstile.reset(widget);
    }
  }, { signal });

  return () => {
    listeners.abort();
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
