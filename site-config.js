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
})();
