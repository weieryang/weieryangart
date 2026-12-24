(() => {
  "use strict";

  // Public settings can also be supplied by an earlier script on the page.
  window.wySiteConfig = {
    telegramUrl: "",
    telegramHandle: "",
    yandexMetricaId: null,
    ...window.wySiteConfig,
  };

  function meta(name) {
    return document.querySelector('meta[name="' + name + '"]')?.content;
  }

  function telegramUrl(value) {
    if (typeof value !== "string") return "";
    const match = /^https:\/\/(?:t\.me|telegram\.me|telegram\.dog)\/([a-z][a-z0-9_]{4,31})\/?([?#][^\s]*)?$/i.exec(value.trim());
    return match ? "https://t.me/" + match[1] + (match[2] || "") : "";
  }

  function telegramHandle(value) {
    if (typeof value !== "string") return "";
    const match = /^@?([a-z][a-z0-9_]{4,31})$/i.exec(value.trim());
    return match ? "https://t.me/" + match[1] : "";
  }

  function counterId(value) {
    if (typeof value !== "string" && typeof value !== "number") return null;
    return /^[1-9]\d{4,12}$/.test(value) ? Number(value) : null;
  }

  // Resolve on read so meta tags later in the head are available to consumers.
  window.wyGetSiteConfig = () => {
    const config = window.wySiteConfig || {};
    return Object.freeze({
      telegramUrl: telegramUrl(config.telegramUrl) || telegramHandle(config.telegramHandle) || telegramUrl(meta("wy-telegram-url")),
      yandexMetricaId: counterId(config.yandexMetricaId) ?? counterId(meta("wy-yandex-metrica-id")),
    });
  };

  // Reuse the static social channel links when the app replaces the initial footer.
  document.addEventListener("readystatechange", () => {
    const root = document.getElementById("root");
    const channels = Array.from(root?.querySelectorAll(
      'footer.wy-footer a[href="https://www.youtube.com/@weieryang"], ' +
      'footer.wy-footer a[href="https://www.youtube.com/@Jennifer-weieryang"], ' +
      'footer.wy-footer a[href="https://www.facebook.com/profile.php?id=61595938306017"]'
    ) || []);
    if (!channels.length) return;
    function syncChannels() {
      const contact = root.querySelector('footer.site-footer .footer-links a[href^="mailto:"]');
      if (!contact) return;
      let anchor = contact;
      for (const link of channels) {
        if (!contact.parentElement.contains(link)) anchor.after(link);
        anchor = link;
      }
    }
    new MutationObserver(syncChannels).observe(root, { childList: true });
    syncChannels();
  }, { once: true });

  // These routes supply their English copy in HTML. Read it before the
  // application module replaces the static view, then reuse the existing UI.
  if (!document.currentScript?.hasAttribute("data-project-copy")) return;
  document.addEventListener("readystatechange", () => {
    const root = document.getElementById("root");
    const source = root?.querySelector(".seo-fallback");
    if (!source) return;
    const heading = source.querySelector("h1").textContent.trim();
    const lead = source.querySelector("h1 + p").textContent.trim();
    const alt = source.querySelector("img")?.alt;
    const note = source.querySelector("[data-project-brief]");
    const answers = Array.from(source.querySelectorAll("[data-project-faq] article"), article =>
      [article.querySelector("h3").textContent, article.querySelector("p").textContent]);
    const original = new WeakMap();

    function applyCopy() {
      const main = root.querySelector(":scope > main.site-shell");
      const title = main?.querySelector("h1");
      if (!title) return;
      const english = /^en(?:-|$)/i.test(document.documentElement.lang);
      function set(node, value, key = "textContent") {
        if (!node || !value) return;
        if (english) {
          if (!original.has(node)) original.set(node, node[key]);
          if (node[key] !== value) node[key] = value;
        } else if (original.has(node) && node[key] === value) {
          node[key] = original.get(node);
        }
      }
      set(title, heading);
      set(title.nextElementSibling, lead);
      const hero = title.closest("section");
      set(hero?.querySelector("img"), alt, "alt");
      if (note) {
        if (!english) note.remove();
        else if (!main.contains(note)) hero?.after(note);
      }
      const rows = main.querySelectorAll(".seo-faq-visible dl > div, .application-faq details");
      if (rows.length === answers.length) {
        rows.forEach((row, i) => {
          set(row.querySelector("dt, summary"), answers[i][0]);
          set(row.querySelector("dd, p"), answers[i][1]);
        });
      }
    }
    // Only the root mount and language switches need a refresh. Form input
    // and the content of open disclosures are left alone.
    const observer = new MutationObserver(applyCopy);
    observer.observe(root, { childList: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    applyCopy();
  }, { once: true });
})();
